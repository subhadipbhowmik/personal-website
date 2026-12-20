"use client";

import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Calendar, Check, ExternalLink, MapPin, Users } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

function BookingSuccessContent() {
  const searchParams = useSearchParams();

  const email = searchParams.get("email");
  const title = searchParams.get("title") || "1:1 Meeting";
  const description = searchParams.get("description");
  const startTime = searchParams.get("startTime");
  const endTime = searchParams.get("endTime");
  const location = searchParams.get("location");
  const hostName = searchParams.get("hostName") || SITE_CONFIG.name;
  const attendeeName = searchParams.get("attendeeName");

  const formattedStartTime = startTime ? new Date(startTime) : null;
  const formattedEndTime = endTime ? new Date(endTime) : null;

  const formatDateTime = (date: Date) =>
    new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      timeZoneName: "short",
    }).format(date);

  return (
    <main className="mx-auto flex min-h-[75vh] max-w-[640px] items-center justify-center px-5 py-16">
      <div className="soft-card w-full overflow-hidden bg-white dark:bg-dark-surface-elevated">
        <div className="flex flex-col items-center gap-4 bg-gradient-to-br from-[#F2ECFF] via-[#FAF7F2] to-[#FFF4E8] p-8 text-center dark:from-[#1D1636] dark:via-[#171226] dark:to-[#221916]">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#5409DA] shadow-sm dark:bg-[#C4B5FD] dark:text-[#0D0A16]">
            <Check className="h-7 w-7" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1.5">
            <h1 className="font-headline text-2xl font-semibold text-light-on-surface dark:text-white">
              Meeting Scheduled
            </h1>
            {email && (
              <p className="font-body text-sm text-light-on-surface-muted dark:text-white/85">
                We&apos;ve sent an email with a calendar invitation to all
                participants.
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-6 p-8">
          <div className="flex items-start gap-4">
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
            <div className="border-t border-violet-100 pt-5 font-body text-sm text-light-on-surface dark:border-white/10 dark:text-dark-on-surface">
              <p>{formatDateTime(formattedStartTime)}</p>
              {formattedEndTime && (
                <p className="mt-1 text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  to {formatDateTime(formattedEndTime)}
                </p>
              )}
            </div>
          )}

          <div className="flex items-start gap-4 border-t border-violet-100 pt-5 dark:border-white/10">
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
            <div className="flex items-center gap-3 border-t border-violet-100 pt-5 font-body text-sm text-light-on-surface dark:border-white/10 dark:text-dark-on-surface">
              <MapPin
                className="h-5 w-5 shrink-0 text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              />
              <span>{location}</span>
              {location.includes("Meet") && (
                <ExternalLink
                  className="h-4 w-4 text-light-on-surface-muted"
                  aria-hidden="true"
                />
              )}
            </div>
          )}

          <div className="border-t border-violet-100 pt-6 dark:border-white/10">
            <Link
              href="/"
              className="inline-flex w-full items-center justify-center rounded-full bg-[#5409DA] px-6 py-3 font-label text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#4307B0] dark:bg-[#C4B5FD] dark:text-[#0D0A16] dark:hover:bg-[#FBBF24]"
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
