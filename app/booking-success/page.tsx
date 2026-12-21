"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Calendar, Check, ExternalLink, MapPin, Users } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

interface FetchedBooking {
  id: string;
  title: string;
  meeting_type: string;
  duration_minutes: number;
  start_time: string;
  end_time: string;
  timezone: string;
  attendee_name: string;
  attendee_email: string;
  notes: string;
  location: string;
  google_event_id: string | null;
  google_meet_link: string | null;
}

function formatUtcIcsDate(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function BookingSuccessContent() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get("id");

  const [remoteBooking, setRemoteBooking] = useState<FetchedBooking | null>(null);
  const [loadingRemote, setLoadingRemote] = useState(Boolean(bookingId));

  useEffect(() => {
    if (!bookingId) return;
    let active = true;
    fetch(`/api/bookings/?id=${encodeURIComponent(bookingId)}`)
      .then((res) => (res.ok ? (res.json() as Promise<{ booking?: FetchedBooking }>) : null))
      .then((data) => {
        if (active && data?.booking) {
          setRemoteBooking(data.booking);
        }
      })
      .finally(() => {
        if (active) setLoadingRemote(false);
      });
    return () => {
      active = false;
    };
  }, [bookingId]);

  const email = remoteBooking?.attendee_email || searchParams.get("email");
  const title = remoteBooking?.title || searchParams.get("title") || "1:1 Meeting";
  const description = remoteBooking?.notes || searchParams.get("description");
  const startTime = remoteBooking?.start_time || searchParams.get("startTime");
  const endTime = remoteBooking?.end_time || searchParams.get("endTime");
  const location =
    remoteBooking?.google_meet_link ||
    remoteBooking?.location ||
    searchParams.get("location") ||
    "Google Meet / Video Call";
  const hostName = searchParams.get("hostName") || SITE_CONFIG.name;
  const attendeeName =
    remoteBooking?.attendee_name || searchParams.get("attendeeName");
  const timezone = remoteBooking?.timezone || "Asia/Kolkata";

  const formattedStartTime = startTime ? new Date(startTime) : null;
  const formattedEndTime = endTime ? new Date(endTime) : null;

  const formatDateTime = (date: Date, tz?: string) =>
    new Intl.DateTimeFormat("en-US", {
      ...(tz ? { timeZone: tz } : {}),
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      timeZoneName: "short",
    }).format(date);

  const gcalUrl =
    startTime && endTime
      ? `https://calendar.google.com/calendar/render?${new URLSearchParams({
          action: "TEMPLATE",
          text: title,
          dates: `${formatUtcIcsDate(startTime)}/${formatUtcIcsDate(endTime)}`,
          details: description
            ? `1:1 Call with Shubhadip Bhowmik\n\nAgenda:\n${description}`
            : "1:1 Call booked via shubhadipbhowmik.in",
          location,
        }).toString()}`
      : null;

  if (loadingRemote) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center font-body text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
        Loading booking confirmation...
      </div>
    );
  }

  return (
    <main className="mx-auto flex min-h-[72vh] max-w-[640px] items-center justify-center px-4 py-8 sm:px-6 sm:py-14">
      <div className="soft-card w-full overflow-hidden bg-white dark:bg-dark-surface-elevated">
        <div className="flex flex-col items-center gap-4 bg-gradient-to-br from-[#F2ECFF] via-[#FAF7F2] to-[#FFF4E8] p-6 text-center sm:p-8 dark:from-[#1D1636] dark:via-[#171226] dark:to-[#221916]">
          <div className="flex h-13 w-13 items-center justify-center rounded-full bg-white text-[#5409DA] shadow-sm dark:bg-[#C4B5FD] dark:text-[#0D0A16]">
            <Check className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1.5">
            <h1 className="font-headline text-2xl font-semibold text-light-on-surface dark:text-white">
              Meeting Scheduled
            </h1>
            {email && (
              <p className="font-body text-sm text-light-on-surface-muted dark:text-white/85">
                Confirmation and a calendar invite (invite.ics) have been emailed to{" "}
                <strong className="font-medium text-light-on-surface dark:text-white">
                  {email}
                </strong>
                .
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-5 p-5 sm:p-8">
          <div className="flex items-start gap-3.5">
            <Calendar
              className="mt-0.5 h-5 w-5 shrink-0 text-light-primary dark:text-dark-primary"
              aria-hidden="true"
            />
            <div>
              <p className="font-headline text-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
                {title}
              </p>
              {description && (
                <p className="mt-1 font-body text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {description}
                </p>
              )}
            </div>
          </div>

          {formattedStartTime && (
            <div className="border-t border-violet-100 pt-4 font-body text-sm text-light-on-surface dark:border-white/10 dark:text-dark-on-surface">
              <p className="font-medium">{formatDateTime(formattedStartTime, timezone)}</p>
              {formattedEndTime && (
                <p className="mt-1 text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  to {formatDateTime(formattedEndTime, timezone)}
                </p>
              )}
            </div>
          )}

          <div className="flex items-start gap-3.5 border-t border-violet-100 pt-4 dark:border-white/10">
            <Users
              className="mt-1 h-5 w-5 shrink-0 text-light-primary dark:text-dark-primary"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-violet-100 dark:ring-white/10">
                  <Image
                    src={SITE_CONFIG.avatarUrl}
                    alt={hostName}
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-label text-sm font-medium text-light-on-surface dark:text-dark-on-surface">
                    {hostName}
                  </p>
                  <p className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    Host
                  </p>
                </div>
              </div>

              {attendeeName && (
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-light-surface-secondary font-label text-sm font-semibold text-light-on-surface dark:bg-dark-surface-secondary dark:text-dark-on-surface">
                    {attendeeName[0]}
                  </div>
                  <div>
                    <p className="font-label text-sm font-medium text-light-on-surface dark:text-dark-on-surface">
                      {attendeeName}
                    </p>
                    <p className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      Attendee
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {location && (
            <div className="flex items-center gap-3 border-t border-violet-100 pt-4 font-body text-sm text-light-on-surface dark:border-white/10 dark:text-dark-on-surface">
              <MapPin
                className="h-5 w-5 shrink-0 text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              />
              <span className="break-all">{location}</span>
              {location.startsWith("http") && (
                <a
                  href={location}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open meeting link"
                  className="text-light-primary dark:text-dark-primary"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          <div className="flex flex-col gap-2.5 border-t border-violet-100 pt-5 sm:flex-row dark:border-white/10">
            {gcalUrl && (
              <a
                href={gcalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#5409DA] px-5 py-3 font-label text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#4307B0] dark:bg-[#C4B5FD] dark:text-[#0D0A16] dark:hover:bg-[#FBBF24]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Add to Google Calendar</span>
              </a>
            )}
            <Link
              href="/"
              className="inline-flex flex-1 items-center justify-center rounded-full border border-black/10 bg-[#FAF9FE] px-5 py-3 font-label text-sm font-medium text-light-on-surface transition-colors hover:border-[#5409DA] dark:border-white/15 dark:bg-white/5 dark:text-white"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function BookingSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center font-body text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
          Loading booking details...
        </div>
      }
    >
      <BookingSuccessContent />
    </Suspense>
  );
}
