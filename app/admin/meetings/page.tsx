"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Globe,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Search,
  Trash2,
  Video,
  XCircle,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface MeetingRecord {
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
  attendee_phone: string | null;
  notes: string;
  location: string;
  google_event_id: string | null;
  google_meet_link: string | null;
  status: "Confirmed" | "Cancelled";
  created_at: string;
}

function formatIstRange(startIso: string, endIso: string): string {
  try {
    const start = new Date(startIso);
    const end = new Date(endIso);
    const dateStr = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(start);
    const startTime = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(start);
    const endTime = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(end);
    return `${dateStr}, ${startTime} - ${endTime} IST`;
  } catch {
    return `${startIso} - ${endIso}`;
  }
}

export default function AdminMeetingsPage() {
  const [meetings, setMeetings] = useState<MeetingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<"All" | "Confirmed" | "Cancelled">("All");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState(0);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/bookings/", { credentials: "include" })
      .then((res) => res.json() as Promise<{ bookings?: MeetingRecord[] }>)
      .then((data) => {
        if (active) {
          setNowMs(Date.now());
          setMeetings(data.bookings || []);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const counts = useMemo(() => {
    const total = meetings.length;
    const confirmed = meetings.filter((m) => m.status === "Confirmed").length;
    const cancelled = meetings.filter((m) => m.status === "Cancelled").length;
    return { total, confirmed, cancelled };
  }, [meetings]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return meetings.filter((m) => {
      if (statusFilter !== "All" && m.status !== statusFilter) return false;
      if (!q) return true;
      return (
        m.attendee_name.toLowerCase().includes(q) ||
        m.attendee_email.toLowerCase().includes(q) ||
        m.title.toLowerCase().includes(q) ||
        m.notes.toLowerCase().includes(q) ||
        m.date_key.includes(q)
      );
    });
  }, [meetings, statusFilter, query]);

  const handleToggleStatus = async (item: MeetingRecord) => {
    const nextStatus = item.status === "Confirmed" ? "Cancelled" : "Confirmed";
    setBusyId(item.id);
    try {
      const res = await fetch("/api/admin/bookings/", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, status: nextStatus }),
        credentials: "include",
      });
      if (res.ok) {
        setMeetings((prev) =>
          prev.map((m) => (m.id === item.id ? { ...m, status: nextStatus } : m))
        );
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (item: MeetingRecord) => {
    if (!window.confirm(`Delete meeting "${item.title}" permanently?`)) return;
    setBusyId(item.id);
    try {
      const res = await fetch(`/api/admin/bookings/?id=${encodeURIComponent(item.id)}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.ok) {
        setMeetings((prev) => prev.filter((m) => m.id !== item.id));
      }
    } finally {
      setBusyId(null);
    }
  };

  return (
    <AdminShell
      title="Meetings"
      subtitle="All 1:1 calls scheduled via /book-meeting/ stored in D1 with guest details and agenda notes."
    >
      <div className="flex flex-col gap-5">
        {/* Status Filter + Search */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { key: "All", label: `All (${counts.total})` },
              { key: "Confirmed", label: `Confirmed (${counts.confirmed})` },
              { key: "Cancelled", label: `Cancelled (${counts.cancelled})` },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() =>
                  setStatusFilter(tab.key as "All" | "Confirmed" | "Cancelled")
                }
                className={`px-3.5 py-1.5 rounded-xl text-label-md transition-colors cursor-pointer ${
                  statusFilter === tab.key
                    ? "bg-light-primary text-white dark:bg-dark-primary dark:text-dark-on-primary"
                    : "border border-light-outline bg-light-surface text-light-on-surface-muted hover:text-light-on-surface dark:border-dark-outline dark:bg-dark-surface-secondary dark:text-dark-on-surface-muted"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-light-on-surface-muted" />
            <input
              type="text"
              placeholder="Search guest, email, date..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-light-outline bg-light-surface text-body-sm focus:outline-none focus:border-light-primary dark:border-dark-outline dark:bg-dark-surface-secondary"
            />
          </div>
        </div>

        {/* Meetings Grid */}
        {loading ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-light-primary dark:text-dark-primary" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="soft-card rounded-2xl p-12 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline text-center">
            <Calendar className="w-8 h-8 mx-auto text-light-on-surface-muted mb-3" />
            <p className="font-headline text-lg font-semibold">No meetings found</p>
            <p className="text-body-sm text-light-on-surface-muted mt-1">
              Scheduled 1:1 sessions booked on /book-meeting/ will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filtered.map((item) => {
              const isConfirmed = item.status === "Confirmed";
              const isUpcoming = nowMs > 0 && Date.parse(item.start_time) > nowMs;
              return (
                <article
                  key={item.id}
                  className="soft-card rounded-2xl p-5 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                              isConfirmed
                                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                                : "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-300"
                            }`}
                          >
                            {isConfirmed ? (
                              <CheckCircle2 className="w-3 h-3" />
                            ) : (
                              <XCircle className="w-3 h-3" />
                            )}
                            {item.status}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent-soft text-light-primary text-[11px] font-semibold dark:bg-dark-surface-elevated dark:text-dark-primary">
                            <Clock className="w-3 h-3" />
                            {item.duration_minutes} min
                          </span>
                          {isConfirmed && isUpcoming && (
                            <span className="px-2 py-0.5 rounded-full bg-warm-amber-soft text-warm-amber text-[11px] font-semibold">
                              Upcoming
                            </span>
                          )}
                        </div>
                        <h2 className="font-headline text-lg font-semibold mt-2 truncate">
                          {item.title}
                        </h2>
                        <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted mt-0.5">
                          {formatIstRange(item.start_time, item.end_time)}
                        </p>
                      </div>

                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => void handleToggleStatus(item)}
                        className="shrink-0 px-3 py-1.5 rounded-xl border border-light-outline bg-light-surface-secondary text-xs font-medium hover:border-light-primary dark:border-dark-outline dark:bg-dark-surface cursor-pointer"
                      >
                        {isConfirmed ? "Cancel" : "Restore"}
                      </button>
                    </div>

                    <div className="p-3.5 rounded-xl bg-light-surface-secondary/70 border border-light-outline dark:bg-dark-surface dark:border-dark-outline text-xs flex flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                          {item.attendee_name}
                        </span>
                        <span className="inline-flex items-center gap-1 text-light-on-surface-muted">
                          <Globe className="w-3 h-3 text-warm-amber" />
                          {item.timezone}
                        </span>
                      </div>
                      <p className="text-light-on-surface-muted truncate">
                        {item.attendee_email}
                        {item.attendee_phone ? ` · ${item.attendee_phone}` : ""}
                      </p>
                      <p className="inline-flex items-center gap-1 text-light-on-surface-muted">
                        <Video className="w-3 h-3 text-light-primary dark:text-dark-primary" />
                        <span>{item.google_meet_link || item.location}</span>
                      </p>
                    </div>

                    {item.notes && (
                      <div className="p-3 rounded-xl bg-[#FFFDF8] border border-[#FDE68A] dark:bg-dark-surface dark:border-dark-outline">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-warm-amber mb-1">
                          Agenda / Notes
                        </p>
                        <p className="text-xs leading-relaxed text-light-on-surface dark:text-dark-on-surface whitespace-pre-wrap">
                          {item.notes}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-light-outline dark:border-dark-outline">
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${encodeURIComponent(item.attendee_email)}?subject=${encodeURIComponent(
                          `Re: ${item.title}`
                        )}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-light-primary text-white text-xs font-semibold hover:bg-light-primary-hover dark:bg-dark-primary dark:text-dark-on-primary"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Email</span>
                      </a>
                      {item.attendee_phone && (
                        <>
                          <a
                            href={`https://wa.me/${item.attendee_phone.replace(/[^0-9]/g, "")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-warm-amber-soft text-warm-amber text-xs font-semibold"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WhatsApp</span>
                          </a>
                          <a
                            href={`tel:${item.attendee_phone}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-light-outline bg-light-surface text-xs font-semibold dark:border-dark-outline dark:bg-dark-surface"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span>Call</span>
                          </a>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => void handleDelete(item)}
                      title="Delete meeting"
                      className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900/40 dark:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
