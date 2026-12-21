"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Clock,
  Globe,
  Loader2,
  MapPin,
  Video,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import {
  buildIstIsoRange,
  DAILY_SLOTS_IST,
  formatSlotLabel12h,
  MEETING_TYPES,
} from "@/lib/bookings/booking-config";

interface DateChoice {
  key: string;
  weekday: string;
  dayNum: string;
  month: string;
  fullLabel: string;
}

function generateUpcomingDates(days = 14): DateChoice[] {
  const list: DateChoice[] = [];
  const now = new Date();
  for (let offset = 0; offset < days; offset++) {
    const d = new Date(now.getTime() + offset * 24 * 60 * 60 * 1000);
    // Format date in Asia/Kolkata YYYY-MM-DD cleanly
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(d);
    const weekday = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
    }).format(d);
    const dayNum = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      day: "numeric",
    }).format(d);
    const month = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      month: "short",
    }).format(d);
    const fullLabel = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(d);
    list.push({ key: parts, weekday, dayNum, month, fullLabel });
  }
  return list;
}

const noopSubscribe = () => () => {};

function getClientTimeZone(): string {
  try {
    const raw = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (!raw || raw === "Asia/Calcutta") return "Asia/Kolkata";
    return raw;
  } catch {
    return "Asia/Kolkata";
  }
}

export function BookMeetingClient() {
  const router = useRouter();
  const dateChoices = useMemo(() => generateUpcomingDates(14), []);
  const guestTimezone = useSyncExternalStore(
    noopSubscribe,
    getClientTimeZone,
    () => "Asia/Kolkata"
  );

  const [meetingTypeId, setMeetingTypeId] = useState<string>(MEETING_TYPES[1].id);
  const [selectedDate, setSelectedDate] = useState<string>(dateChoices[1]?.key || dateChoices[0].key);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string>("11:00");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [company, setCompany] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedDate) return;
    let active = true;
    fetch(`/api/bookings/?date=${encodeURIComponent(selectedDate)}`)
      .then((r) => r.json() as Promise<{ bookedSlots?: string[] }>)
      .then((data) => {
        if (!active) return;
        const taken = data.bookedSlots || [];
        setBookedSlots(taken);
        // Auto-select first open valid slot if current becomes unavailable
        setSelectedSlot((curr) => {
          const isTaken = taken.includes(curr);
          const isPast = isSlotPast(selectedDate, curr);
          if (!isTaken && !isPast) return curr;
          const firstOpen = DAILY_SLOTS_IST.find(
            (s) => !taken.includes(s) && !isSlotPast(selectedDate, s)
          );
          return firstOpen || "";
        });
      })
      .finally(() => {
        if (active) setLoadingSlots(false);
      });
    return () => {
      active = false;
    };
  }, [selectedDate]);

  const activeMeeting =
    MEETING_TYPES.find((m) => m.id === meetingTypeId) || MEETING_TYPES[1];
  const activeDateObj =
    dateChoices.find((d) => d.key === selectedDate) || dateChoices[0];

  function isSlotPast(dateKey: string, slot: string): boolean {
    const range = buildIstIsoRange(dateKey, slot, 30);
    if (!range) return true;
    return Date.parse(range.startTimeIso) <= Date.now() + 15 * 60 * 1000;
  }

  function formatGuestTime(dateKey: string, slot: string): string {
    const range = buildIstIsoRange(dateKey, slot, activeMeeting.durationMinutes);
    if (!range) return formatSlotLabel12h(slot);
    try {
      return new Intl.DateTimeFormat("en-US", {
        timeZone: guestTimezone,
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(new Date(range.startTimeIso));
    } catch {
      return formatSlotLabel12h(slot);
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) {
      setError("Please select an open time slot.");
      return;
    }
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/bookings/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          meetingTypeId,
          date: selectedDate,
          timeSlot: selectedSlot,
          timezone: guestTimezone,
          notes,
          company,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        id?: string;
        error?: string;
      };
      if (!res.ok || !data.id) {
        setError(data.error || "Could not confirm booking. Please try again.");
      } else {
        router.push(`/booking-success/?id=${encodeURIComponent(data.id)}`);
      }
    } catch {
      setError("Network error while confirming booking.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
        {/* Left: Host, Meeting Type, Date & Time Selector */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          {/* Host Card + Meeting Duration */}
          <div className="soft-card bg-white p-5 sm:p-7 dark:bg-dark-surface-elevated">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/6 pb-5 dark:border-white/10">
              <div className="flex items-center gap-3.5">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-[#5409DA]/15 dark:ring-[#C4B5FD]/25">
                  <Image
                    src={SITE_CONFIG.avatarUrl}
                    alt={SITE_CONFIG.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h2 className="font-headline text-lg font-semibold text-light-on-surface dark:text-white">
                    {SITE_CONFIG.name}
                  </h2>
                  <p className="inline-flex items-center gap-1.5 text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    <MapPin className="h-3.5 w-3.5 text-[#5409DA] dark:text-[#C4B5FD]" />
                    <span>{SITE_CONFIG.location} · Video Call / Google Meet</span>
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2ECFF] px-3 py-1 font-label text-xs font-medium text-[#5409DA] dark:bg-[#231B3A] dark:text-[#C4B5FD]">
                <Video className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Calendar Invite</span>
              </span>
            </div>

            {/* Meeting Type Selection */}
            <div className="mt-5">
              <p className="mb-3 font-label text-xs font-semibold tracking-wider text-light-on-surface-muted uppercase dark:text-dark-on-surface-muted">
                1. Choose Session Type
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {MEETING_TYPES.map((type) => {
                  const active = type.id === meetingTypeId;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setMeetingTypeId(type.id)}
                      className={`rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                        active
                          ? "border-[#5409DA] bg-[#F7F4FF] ring-2 ring-[#5409DA]/15 dark:border-[#C4B5FD] dark:bg-[#231B3A] dark:ring-[#C4B5FD]/20"
                          : "border-black/8 bg-[#FAF9FE] hover:border-[#5409DA]/35 dark:border-white/10 dark:bg-[#161124]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#5409DA] dark:text-[#C4B5FD]">
                          <Clock className="h-3.5 w-3.5 shrink-0" />
                          {type.durationMinutes} min
                        </span>
                        <span className="shrink-0 whitespace-nowrap rounded-full bg-[#FFF4E6] px-2 py-0.5 text-[10px] font-semibold text-[#D97706] dark:bg-[#2A1D12] dark:text-[#FBBF24]">
                          {type.badge}
                        </span>
                      </div>
                      <p className="mt-2 font-headline text-sm font-semibold text-light-on-surface dark:text-white">
                        {type.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                        {type.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Date & Time Picker */}
          <div className="soft-card bg-white p-5 sm:p-7 dark:bg-dark-surface-elevated">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <p className="font-label text-xs font-semibold tracking-wider text-light-on-surface-muted uppercase dark:text-dark-on-surface-muted">
                2. Select Date &amp; Time
              </p>
              <span
                suppressHydrationWarning
                className="inline-flex items-center gap-1 text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted"
              >
                <Globe className="h-3.5 w-3.5 text-[#D97706]" />
                Times shown in {guestTimezone}
              </span>
            </div>

            {/* Horizontal scrollable / wrap Date Strip */}
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
              {dateChoices.map((d) => {
                const active = d.key === selectedDate;
                return (
                  <button
                    key={d.key}
                    type="button"
                    onClick={() => {
                      setLoadingSlots(true);
                      setSelectedDate(d.key);
                    }}
                    className={`flex flex-col items-center justify-center rounded-xl border py-2.5 px-2 transition-all cursor-pointer ${
                      active
                        ? "border-[#5409DA] bg-[#5409DA] text-white shadow-xs dark:border-[#C4B5FD] dark:bg-[#C4B5FD] dark:text-[#0D0A16]"
                        : "border-black/8 bg-[#FAF9FE] text-light-on-surface hover:border-[#5409DA]/40 dark:border-white/10 dark:bg-[#161124] dark:text-white"
                    }`}
                  >
                    <span
                      className={`text-[10px] font-semibold uppercase ${
                        active ? "opacity-85" : "text-light-on-surface-muted dark:text-dark-on-surface-muted"
                      }`}
                    >
                      {d.weekday}
                    </span>
                    <span className="font-headline text-base font-bold tabular-nums">
                      {d.dayNum}
                    </span>
                    <span
                      className={`text-[10px] ${
                        active ? "opacity-85" : "text-light-on-surface-muted dark:text-dark-on-surface-muted"
                      }`}
                    >
                      {d.month}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Time Slots */}
            <div className="mt-5">
              <div className="mb-2.5 flex items-center justify-between text-xs">
                <span className="font-medium text-light-on-surface dark:text-white">
                  {activeDateObj.fullLabel}
                </span>
                {loadingSlots && (
                  <span className="inline-flex items-center gap-1 text-light-on-surface-muted">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Checking availability...
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {DAILY_SLOTS_IST.map((slot) => {
                  const disabled =
                    bookedSlots.includes(slot) || isSlotPast(selectedDate, slot);
                  const active = selectedSlot === slot && !disabled;
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={disabled}
                      onClick={() => setSelectedSlot(slot)}
                      className={`rounded-xl border px-3 py-2.5 text-center transition-all ${
                        disabled
                          ? "border-black/5 bg-black/[0.03] text-light-on-surface-muted/45 line-through cursor-not-allowed dark:border-white/5 dark:bg-white/[0.03]"
                          : active
                            ? "border-[#5409DA] bg-[#F2ECFF] font-semibold text-[#5409DA] ring-2 ring-[#5409DA]/15 dark:border-[#C4B5FD] dark:bg-[#231B3A] dark:text-[#C4B5FD] cursor-pointer"
                            : "border-black/8 bg-[#FAF9FE] text-light-on-surface hover:border-[#5409DA]/40 dark:border-white/10 dark:bg-[#161124] dark:text-white cursor-pointer"
                      }`}
                    >
                      <span className="block font-headline text-sm tabular-nums">
                        {formatGuestTime(selectedDate, slot)}
                      </span>
                      {guestTimezone !== "Asia/Kolkata" && !disabled && (
                        <span className="block text-[10px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                          {formatSlotLabel12h(slot)} IST
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Booking Details Form */}
        <div className="soft-card bg-white p-5 sm:p-7 lg:col-span-5 dark:bg-dark-surface-elevated">
          <div className="mb-5 rounded-2xl border border-[#5409DA]/15 bg-[#FAF9FE] p-4 dark:border-[#C4B5FD]/15 dark:bg-[#161124]">
            <p className="text-[11px] font-semibold tracking-wider text-[#D97706] uppercase dark:text-[#FBBF24]">
              Selected Slot
            </p>
            <p className="mt-1 font-headline text-base font-semibold text-light-on-surface dark:text-white">
              {activeMeeting.title} ({activeMeeting.durationMinutes} min)
            </p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <Calendar className="h-3.5 w-3.5 text-[#5409DA] dark:text-[#C4B5FD]" />
              {activeDateObj.fullLabel} ·{" "}
              {selectedSlot
                ? `${formatGuestTime(selectedDate, selectedSlot)} (${
                    guestTimezone === "Asia/Kolkata" ? "IST" : guestTimezone
                  })`
                : "No open slots on this date"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Honeypot */}
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div>
              <label
                htmlFor="booking-name"
                className="mb-1.5 block font-label text-xs font-semibold tracking-wider text-light-on-surface-muted uppercase dark:text-dark-on-surface-muted"
              >
                Your Name
              </label>
              <input
                id="booking-name"
                type="text"
                required
                minLength={2}
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-[#FAF9FE] px-4 py-2.5 text-sm text-light-on-surface focus:border-[#5409DA] focus:outline-none dark:border-white/15 dark:bg-[#161124] dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="booking-email"
                className="mb-1.5 block font-label text-xs font-semibold tracking-wider text-light-on-surface-muted uppercase dark:text-dark-on-surface-muted"
              >
                Email Address (Calendar Invite)
              </label>
              <input
                id="booking-email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-[#FAF9FE] px-4 py-2.5 text-sm text-light-on-surface focus:border-[#5409DA] focus:outline-none dark:border-white/15 dark:bg-[#161124] dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="booking-phone"
                className="mb-1.5 block font-label text-xs font-semibold tracking-wider text-light-on-surface-muted uppercase dark:text-dark-on-surface-muted"
              >
                Phone / WhatsApp{" "}
                <span className="font-normal normal-case opacity-65">(Optional)</span>
              </label>
              <input
                id="booking-phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-[#FAF9FE] px-4 py-2.5 text-sm text-light-on-surface focus:border-[#5409DA] focus:outline-none dark:border-white/15 dark:bg-[#161124] dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="mb-1.5 block font-label text-xs font-semibold tracking-wider text-light-on-surface-muted uppercase dark:text-dark-on-surface-muted"
              >
                What would you like to discuss?
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                placeholder="Share a brief summary about your project, goals, or questions..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-[#FAF9FE] px-4 py-2.5 text-sm text-light-on-surface focus:border-[#5409DA] focus:outline-none dark:border-white/15 dark:bg-[#161124] dark:text-white"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-300">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || !selectedSlot}
              className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5409DA] px-6 py-3.5 font-label text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#4607B8] disabled:opacity-55 dark:bg-[#C4B5FD] dark:text-[#0D0A16] dark:hover:bg-[#FBBF24] cursor-pointer"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{submitting ? "Confirming Booking..." : "Confirm 1:1 Booking"}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
