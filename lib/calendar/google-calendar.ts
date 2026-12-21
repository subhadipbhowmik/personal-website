import { env } from "cloudflare:workers";

export interface CalendarEventInput {
  bookingId: string;
  title: string;
  description: string;
  startTimeIso: string;
  endTimeIso: string;
  attendeeName: string;
  attendeeEmail: string;
  ownerEmail: string;
  location: string;
}

export interface CalendarInsertResult {
  created: boolean;
  provider: "oauth" | "service-account" | "ics-fallback";
  eventId?: string;
  meetLink?: string;
  htmlLink?: string;
  error?: string;
}

function getEnvVar(key: string): string | undefined {
  const workerEnv = env as unknown as Record<string, string | undefined>;
  const val = workerEnv[key] || process.env[key];
  return val?.trim() ? val.trim() : undefined;
}

function toBase64Url(input: Uint8Array | string): string {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : input;
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function pemToArrayBuffer(pem: string): ArrayBuffer {
  const b64 = pem
    .replace(/\\n/g, "\n")
    .replace(/-----BEGIN [A-Z ]+-----/g, "")
    .replace(/-----END [A-Z ]+-----/g, "")
    .replace(/\s+/g, "");
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes.buffer;
}

async function getAccessTokenViaRefreshToken(): Promise<string | null> {
  const clientId = getEnvVar("GOOGLE_CLIENT_ID");
  const clientSecret = getEnvVar("GOOGLE_CLIENT_SECRET");
  const refreshToken = getEnvVar("GOOGLE_REFRESH_TOKEN");
  if (!clientId || !clientSecret || !refreshToken) return null;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: "refresh_token",
    }),
  });

  if (!res.ok) {
    throw new Error(`Google OAuth refresh failed (${res.status}): ${await res.text()}`);
  }
  const data = (await res.json()) as { access_token?: string };
  return data.access_token || null;
}

async function getAccessTokenViaServiceAccount(): Promise<string | null> {
  const saEmail = getEnvVar("GOOGLE_SERVICE_ACCOUNT_EMAIL");
  const privateKeyPem = getEnvVar("GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY");
  if (!saEmail || !privateKeyPem) return null;

  const now = Math.floor(Date.now() / 1000);
  const header = toBase64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = toBase64Url(
    JSON.stringify({
      iss: saEmail,
      scope: "https://www.googleapis.com/auth/calendar.events",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    })
  );
  const signingInput = `${header}.${claim}`;
  const key = await crypto.subtle.importKey(
    "pkcs8",
    pemToArrayBuffer(privateKeyPem),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    key,
    new TextEncoder().encode(signingInput)
  );
  const assertion = `${signingInput}.${toBase64Url(new Uint8Array(sig))}`;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });

  if (!res.ok) {
    throw new Error(`Service account token failed (${res.status}): ${await res.text()}`);
  }
  const data = (await res.json()) as { access_token?: string };
  return data.access_token || null;
}

/**
 * Inserts the booked event straight into Google Calendar via Google Calendar API v3
 * when OAuth or Service Account secrets are configured; otherwise returns ics-fallback
 * cleanly so RFC 5545 .ics calendar invitations still deliver the event into Gmail/Calendar.
 */
export async function insertGoogleCalendarEvent(
  input: CalendarEventInput
): Promise<CalendarInsertResult> {
  const calendarId = encodeURIComponent(getEnvVar("GOOGLE_CALENDAR_ID") || "primary");

  try {
    let token = await getAccessTokenViaRefreshToken();
    let provider: "oauth" | "service-account" = "oauth";

    if (!token) {
      token = await getAccessTokenViaServiceAccount();
      provider = "service-account";
    }

    if (!token) {
      return {
        created: false,
        provider: "ics-fallback",
      };
    }

    const body: Record<string, unknown> = {
      summary: input.title,
      description: input.description,
      location: input.location,
      start: {
        dateTime: input.startTimeIso,
        timeZone: "Asia/Kolkata",
      },
      end: {
        dateTime: input.endTimeIso,
        timeZone: "Asia/Kolkata",
      },
      reminders: {
        useDefault: false,
        overrides: [
          { method: "email", minutes: 60 },
          { method: "popup", minutes: 15 },
        ],
      },
    };

    // OAuth tokens can invite attendees + auto-generate Google Meet links directly
    if (provider === "oauth") {
      body.attendees = [
        { email: input.ownerEmail, displayName: "Shubhadip Bhowmik", responseStatus: "accepted" },
        { email: input.attendeeEmail, displayName: input.attendeeName },
      ];
      body.conferenceData = {
        createRequest: {
          requestId: input.bookingId,
          conferenceSolutionKey: { type: "hangoutsMeet" },
        },
      };
    }

    const url =
      provider === "oauth"
        ? `https://www.googleapis.com/calendar/v3/calendars/${calendarId}/events?conferenceDataVersion=1&sendUpdates=all`
        : `https://www.googleapis.com/calendar/v3/calendars/${calendarId}/events`;

    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      throw new Error(`Calendar insert failed (${res.status}): ${await res.text()}`);
    }

    const created = (await res.json()) as {
      id?: string;
      hangoutLink?: string;
      htmlLink?: string;
    };

    return {
      created: true,
      provider,
      eventId: created.id,
      meetLink: created.hangoutLink,
      htmlLink: created.htmlLink,
    };
  } catch (err) {
    console.error("GOOGLE_CALENDAR_INSERT_ERROR:", err);
    return {
      created: false,
      provider: "ics-fallback",
      error: String(err),
    };
  }
}

function formatUtcIcsDate(iso: string): string {
  const d = new Date(iso);
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function escapeIcsText(val: string): string {
  return val
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function buildIcsInvite(input: CalendarEventInput): string {
  const dtStamp = formatUtcIcsDate(new Date().toISOString());
  const dtStart = formatUtcIcsDate(input.startTimeIso);
  const dtEnd = formatUtcIcsDate(input.endTimeIso);

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Shubhadip Bhowmik//Portfolio Scheduler//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:REQUEST",
    "BEGIN:VEVENT",
    `UID:${input.bookingId}@shubhadipbhowmik.in`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcsText(input.title)}`,
    `DESCRIPTION:${escapeIcsText(input.description)}`,
    `LOCATION:${escapeIcsText(input.location)}`,
    `ORGANIZER;CN=Shubhadip Bhowmik:mailto:${input.ownerEmail}`,
    `ATTENDEE;CN=${escapeIcsText(input.attendeeName)};ROLE=REQ-PARTICIPANT;PARTSTAT=ACCEPTED;RSVP=TRUE:mailto:${input.attendeeEmail}`,
    "STATUS:CONFIRMED",
    "SEQUENCE:0",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return lines.join("\r\n");
}

export function buildGoogleCalendarTemplateUrl(input: CalendarEventInput): string {
  const dates = `${formatUtcIcsDate(input.startTimeIso)}/${formatUtcIcsDate(input.endTimeIso)}`;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: input.title,
    dates,
    details: input.description,
    location: input.location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
