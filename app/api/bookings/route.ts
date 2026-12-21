import { env } from "cloudflare:workers";
import {
  buildIstIsoRange,
  DAILY_SLOTS_IST,
  MEETING_TYPES,
} from "@/lib/bookings/booking-config";
import { insertGoogleCalendarEvent } from "@/lib/calendar/google-calendar";
import { dispatchBookingEmails } from "@/lib/email/mailer";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface BookingPublicRow {
  id: string;
  title: string;
  meeting_type: string;
  duration_minutes: number;
  start_time: string;
  end_time: string;
  date_key: string;
  time_slot: string;
  timezone: string;
  attendee_name: string;
  attendee_email: string;
  notes: string;
  location: string;
  google_event_id: string | null;
  google_meet_link: string | null;
  status: string;
}

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const id = url.searchParams.get("id")?.trim();
  const dateKey = url.searchParams.get("date")?.trim();

  if (id) {
    const row = await env.DB.prepare(
      `SELECT id, title, meeting_type, duration_minutes, start_time, end_time,
              date_key, time_slot, timezone, attendee_name, attendee_email, notes,
              location, google_event_id, google_meet_link, status
       FROM bookings
       WHERE id = ?
       LIMIT 1`
    )
      .bind(id)
      .first<BookingPublicRow>();

    if (!row) {
      return Response.json({ ok: false, error: "Booking not found." }, { status: 404 });
    }
    return Response.json({ ok: true, booking: row });
  }

  if (dateKey && /^\d{4}-\d{2}-\d{2}$/.test(dateKey)) {
    const res = await env.DB.prepare(
      `SELECT time_slot FROM bookings WHERE date_key = ? AND status = 'Confirmed'`
    )
      .bind(dateKey)
      .all<{ time_slot: string }>();

    return Response.json({
      ok: true,
      date: dateKey,
      bookedSlots: (res.results || []).map((r) => r.time_slot),
    });
  }

  return Response.json(
    { ok: false, error: "Provide ?date=YYYY-MM-DD or ?id=<bookingId>." },
    { status: 400 }
  );
}

export async function POST(request: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  // Honeypot spam guard
  if (typeof body.company === "string" && body.company.trim().length > 0) {
    return Response.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone =
    typeof body.phone === "string" && body.phone.trim().length > 0
      ? body.phone.trim()
      : null;
  const meetingTypeId =
    typeof body.meetingTypeId === "string" ? body.meetingTypeId.trim() : "";
  const dateKey = typeof body.date === "string" ? body.date.trim() : "";
  const timeSlot = typeof body.timeSlot === "string" ? body.timeSlot.trim() : "";
  const timezone =
    typeof body.timezone === "string" && body.timezone.trim()
      ? body.timezone.trim().slice(0, 80)
      : "Asia/Kolkata";
  const notes =
    typeof body.notes === "string" ? body.notes.trim().slice(0, 2000) : "";

  if (name.length < 2 || name.length > 120) {
    return Response.json(
      { ok: false, error: "Please enter a valid name (2-120 characters)." },
      { status: 400 }
    );
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    return Response.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (phone !== null && phone.length > 40) {
    return Response.json(
      { ok: false, error: "Phone number must be under 40 characters." },
      { status: 400 }
    );
  }

  const meetingOption = MEETING_TYPES.find((m) => m.id === meetingTypeId);
  if (!meetingOption) {
    return Response.json(
      { ok: false, error: "Please choose a valid meeting duration." },
      { status: 400 }
    );
  }

  if (!DAILY_SLOTS_IST.includes(timeSlot as (typeof DAILY_SLOTS_IST)[number])) {
    return Response.json(
      { ok: false, error: "Please choose one of the available time slots." },
      { status: 400 }
    );
  }

  const range = buildIstIsoRange(dateKey, timeSlot, meetingOption.durationMinutes);
  if (!range) {
    return Response.json(
      { ok: false, error: "Invalid booking date or time." },
      { status: 400 }
    );
  }

  if (Date.parse(range.startTimeIso) <= Date.now() + 5 * 60 * 1000) {
    return Response.json(
      { ok: false, error: "Please select a future date and time slot." },
      { status: 400 }
    );
  }

  try {
    // Prevent double-booking the same date & IST slot
    const existing = await env.DB.prepare(
      `SELECT id FROM bookings WHERE date_key = ? AND time_slot = ? AND status = 'Confirmed' LIMIT 1`
    )
      .bind(dateKey, timeSlot)
      .first<{ id: string }>();

    if (existing) {
      return Response.json(
        {
          ok: false,
          error: "This slot was just booked by someone else. Please pick another time.",
        },
        { status: 409 }
      );
    }

    const bookingId = crypto.randomUUID();
    const createdAt = new Date().toISOString();
    const title = `${meetingOption.title} - ${name}`;
    const defaultLocation = "Google Meet / Video Call";

    const workerEnv = env as unknown as Record<string, string | undefined>;
    const ownerEmail = (
      workerEnv.SMTP_USER ||
      process.env.SMTP_USER ||
      "shubhadipbhowmikdev@gmail.com"
    ).trim();

    const gcalResult = await insertGoogleCalendarEvent({
      bookingId,
      title,
      description: `Booked via shubhadipbhowmik.in\nAttendee: ${name} (${email})${
        phone ? `\nPhone: ${phone}` : ""
      }${notes ? `\n\nAgenda:\n${notes}` : ""}`,
      startTimeIso: range.startTimeIso,
      endTimeIso: range.endTimeIso,
      attendeeName: name,
      attendeeEmail: email,
      ownerEmail,
      location: defaultLocation,
    });

    const location = gcalResult.meetLink || defaultLocation;

    await env.DB.prepare(
      `INSERT INTO bookings (
        id, title, meeting_type, duration_minutes, start_time, end_time,
        date_key, time_slot, timezone, attendee_name, attendee_email, attendee_phone,
        notes, location, google_event_id, google_meet_link, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Confirmed', ?)`
    )
      .bind(
        bookingId,
        title,
        meetingOption.id,
        meetingOption.durationMinutes,
        range.startTimeIso,
        range.endTimeIso,
        dateKey,
        timeSlot,
        timezone,
        name,
        email,
        phone,
        notes,
        location,
        gcalResult.eventId || null,
        gcalResult.meetLink || null,
        createdAt
      )
      .run();

    const mailResult = await dispatchBookingEmails({
      bookingId,
      title,
      meetingType: meetingOption.id,
      durationMinutes: meetingOption.durationMinutes,
      startTimeIso: range.startTimeIso,
      endTimeIso: range.endTimeIso,
      timezone,
      attendeeName: name,
      attendeeEmail: email,
      attendeePhone: phone,
      notes,
      location,
      meetLink: gcalResult.meetLink || null,
      calendarEventCreated: gcalResult.created,
    });

    console.log(
      JSON.stringify({
        event: "meeting_booking_created",
        bookingId,
        dateKey,
        timeSlot,
        calendarProvider: gcalResult.provider,
        calendarCreated: gcalResult.created,
        ownerSent: mailResult.ownerSent,
        attendeeSent: mailResult.attendeeSent,
        emailErrors: mailResult.errors,
      })
    );

    return Response.json(
      {
        ok: true,
        id: bookingId,
        booking: {
          id: bookingId,
          title,
          startTime: range.startTimeIso,
          endTime: range.endTimeIso,
          location,
          attendeeName: name,
          email,
          calendarSynced: gcalResult.created,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("BOOKING_CREATE_ERROR:", err);
    return Response.json(
      { ok: false, error: "Unable to complete booking right now." },
      { status: 500 }
    );
  }
}
