"use client";

import { useEffect, useState } from "react";
import {
  Calendar,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Save,
  Search,
  Trash2,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface SubmissionItem {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  user_agent: string | null;
  status: "New" | "Replied" | "Archived";
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

interface BookingRecord {
  id: string;
  title: string;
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
  status: "Confirmed" | "Cancelled";
  created_at: string;
}

export default function AdminSubmissionsPage() {
  const [viewMode, setViewMode] = useState<"inquiries" | "bookings">("inquiries");
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [items, setItems] = useState<SubmissionItem[]>([]);
  const [counts, setCounts] = useState({
    total: 0,
    newCount: 0,
    repliedCount: 0,
    archivedCount: 0,
  });
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<
    "All" | "New" | "Replied" | "Archived"
  >("All");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [saving, setSaving] = useState(false);

  const [refreshTick, setRefreshTick] = useState(0);

  const reloadSubmissions = () => {
    setRefreshTick((t) => t + 1);
  };

  useEffect(() => {
    let active = true;
    const qs = new URLSearchParams();
    if (statusFilter !== "All") qs.set("status", statusFilter);
    if (query.trim()) qs.set("q", query.trim());
    fetch(`/api/admin/submissions/?${qs.toString()}`, {
      credentials: "include",
    })
      .then((res) =>
        res.json() as Promise<{
          submissions?: SubmissionItem[];
          counts?: {
            total: number;
            newCount: number;
            repliedCount: number;
            archivedCount: number;
          };
        }>
      )
      .then((data) => {
        if (!active) return;
        const list = data.submissions || [];
        setItems(list);
        if (data.counts) setCounts(data.counts);
        setSelectedId((prevSelected) => {
          if (list.length === 0) return null;
          if (prevSelected && list.some((x) => x.id === prevSelected)) {
            return prevSelected;
          }
          setNotesDraft(list[0].admin_notes || "");
          return list[0].id;
        });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [statusFilter, query, refreshTick]);

  useEffect(() => {
    if (viewMode !== "bookings") return;
    let active = true;
    fetch("/api/admin/bookings/", { credentials: "include" })
      .then((res) => res.json() as Promise<{ bookings?: BookingRecord[] }>)
      .then((data) => {
        if (active) setBookings(data.bookings || []);
      })
      .finally(() => {
        if (active) setBookingsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [viewMode, refreshTick]);

  const handleToggleBookingStatus = async (b: BookingRecord) => {
    const nextStatus = b.status === "Confirmed" ? "Cancelled" : "Confirmed";
    const res = await fetch("/api/admin/bookings/", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: b.id, status: nextStatus }),
      credentials: "include",
    });
    if (res.ok) {
      setBookings((prev) =>
        prev.map((row) => (row.id === b.id ? { ...row, status: nextStatus } : row))
      );
    }
  };

  const handleDeleteBooking = async (id: string) => {
    if (!window.confirm("Delete this scheduled booking record?")) return;
    const res = await fetch(`/api/admin/bookings/?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (res.ok) {
      setBookings((prev) => prev.filter((row) => row.id !== id));
    }
  };

  const selected = items.find((i) => i.id === selectedId) || null;

  const handleSelect = (item: SubmissionItem) => {
    setSelectedId(item.id);
    setNotesDraft(item.admin_notes || "");
  };

  const handleUpdate = async (
    id: string,
    patch: { status?: "New" | "Replied" | "Archived"; admin_notes?: string }
  ) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/submissions/${id}/`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
        credentials: "include",
      });
      if (res.ok) {
        setItems((prev) =>
          prev.map((row) => (row.id === id ? { ...row, ...patch } : row))
        );
        reloadSubmissions();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this contact submission permanently?")) return;
    const res = await fetch(`/api/admin/submissions/${id}/`, {
      method: "DELETE",
      credentials: "include",
    });
    if (res.ok) {
      setSelectedId(null);
      reloadSubmissions();
    }
  };

  const formatIst = (iso: string) => {
    try {
      return new Date(iso).toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "short",
      });
    } catch {
      return iso;
    }
  };

  return (
    <AdminShell
      title="Inbox & Bookings"
      subtitle="Contact inquiries and 1:1 scheduled meetings saved in D1 and delivered via Gmail SMTP."
    >
      <div className="flex flex-col gap-5">
        {/* Top Mode Switcher */}
        <div className="flex items-center gap-2 border-b border-light-outline dark:border-dark-outline pb-3">
          <button
            type="button"
            onClick={() => setViewMode("inquiries")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-label-md font-semibold transition-colors cursor-pointer ${
              viewMode === "inquiries"
                ? "bg-light-primary text-white dark:bg-dark-primary dark:text-dark-on-primary"
                : "border border-light-outline bg-light-surface text-light-on-surface-muted dark:border-dark-outline dark:bg-dark-surface-secondary"
            }`}
          >
            <Mail className="w-4 h-4" />
            <span>Contact Forms ({counts.total})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setBookingsLoading(true);
              setViewMode("bookings");
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-label-md font-semibold transition-colors cursor-pointer ${
              viewMode === "bookings"
                ? "bg-warm-amber text-white"
                : "border border-light-outline bg-light-surface text-light-on-surface-muted dark:border-dark-outline dark:bg-dark-surface-secondary"
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Scheduled Calls</span>
          </button>
        </div>

        {viewMode === "bookings" ? (
          bookingsLoading ? (
            <div className="py-16 flex justify-center">
              <Loader2 className="w-6 h-6 animate-spin text-light-primary dark:text-dark-primary" />
            </div>
          ) : bookings.length === 0 ? (
            <div className="soft-card rounded-2xl p-12 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline text-center">
              <p className="font-headline text-lg font-semibold">No scheduled calls yet</p>
              <p className="text-body-sm text-light-on-surface-muted mt-1">
                Bookings submitted via /book-meeting/ will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bookings.map((b) => (
                <div
                  key={b.id}
                  className="soft-card rounded-2xl p-5 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-headline text-base font-semibold">{b.title}</p>
                        <p className="text-xs text-light-on-surface-muted mt-0.5">
                          {formatIst(b.start_time)} ({b.duration_minutes} min)
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleToggleBookingStatus(b)}
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold cursor-pointer ${
                          b.status === "Confirmed"
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                            : "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-300"
                        }`}
                      >
                        {b.status}
                      </button>
                    </div>
                    <p className="text-xs text-light-on-surface-muted mt-3">
                      {b.attendee_name} - {b.attendee_email}
                      {b.attendee_phone ? ` - ${b.attendee_phone}` : ""}
                    </p>
                    {b.notes && (
                      <p className="mt-2 p-3 rounded-xl bg-light-surface-secondary dark:bg-dark-surface text-xs">
                        {b.notes}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-light-outline dark:border-dark-outline">
                    <a
                      href={`mailto:${encodeURIComponent(b.attendee_email)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-primary hover:underline dark:text-dark-primary"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email Guest</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => void handleDeleteBooking(b.id)}
                      className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900/40 dark:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
        <>
        {/* Status Tabs + Search */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { key: "All", label: `All (${counts.total})` },
              { key: "New", label: `New (${counts.newCount})` },
              { key: "Replied", label: `Replied (${counts.repliedCount})` },
              { key: "Archived", label: `Archived (${counts.archivedCount})` },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() =>
                  setStatusFilter(tab.key as "All" | "New" | "Replied" | "Archived")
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
              placeholder="Search name, email, phone..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-light-outline bg-light-surface text-body-sm focus:outline-none focus:border-light-primary dark:border-dark-outline dark:bg-dark-surface-secondary"
            />
          </div>
        </div>

        {loading && items.length === 0 ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-light-primary dark:text-dark-primary" />
          </div>
        ) : items.length === 0 ? (
          <div className="soft-card rounded-2xl p-12 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline text-center">
            <p className="font-headline text-lg font-semibold">No submissions found</p>
            <p className="text-body-sm text-light-on-surface-muted mt-1">
              Incoming messages from your portfolio contact form will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* List */}
            <div className="lg:col-span-5 soft-card rounded-2xl bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline divide-y divide-light-outline dark:divide-dark-outline overflow-hidden">
              {items.map((item) => {
                const isSelected = selected?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className={`w-full text-left p-4 transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-accent-soft/70 dark:bg-dark-surface-elevated"
                        : "hover:bg-light-surface-secondary/50 dark:hover:bg-dark-surface/50"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-headline font-semibold text-body-md text-light-on-surface dark:text-dark-on-surface truncate">
                        {item.name}
                      </p>
                      <span
                        className={`shrink-0 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          item.status === "New"
                            ? "bg-warm-amber-soft text-warm-amber"
                            : item.status === "Replied"
                            ? "bg-accent-soft text-light-primary dark:bg-dark-surface dark:text-dark-primary"
                            : "bg-light-surface-secondary text-light-on-surface-muted dark:bg-dark-surface"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted truncate mt-0.5">
                      {item.email}
                      {item.phone ? ` - ${item.phone}` : ""}
                    </p>
                    <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted line-clamp-2 mt-1.5">
                      {item.message}
                    </p>
                    <p className="text-[11px] text-light-on-surface-muted/80 mt-2">
                      {formatIst(item.created_at)}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Detail Panel */}
            {selected && (
              <div className="lg:col-span-7 soft-card rounded-2xl p-6 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline flex flex-col gap-5">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-light-outline dark:border-dark-outline pb-4">
                  <div>
                    <h2 className="font-headline text-xl font-semibold">
                      {selected.name}
                    </h2>
                    <p className="text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {selected.email}
                    </p>
                    {selected.phone && (
                      <p className="text-xs text-light-on-surface-muted mt-0.5">
                        Phone: {selected.phone}
                      </p>
                    )}
                    <p className="text-xs text-light-on-surface-muted mt-1">
                      Submitted: {formatIst(selected.created_at)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={selected.status}
                      disabled={saving}
                      onChange={(e) =>
                        void handleUpdate(selected.id, {
                          status: e.target.value as "New" | "Replied" | "Archived",
                        })
                      }
                      className="px-3 py-1.5 rounded-xl border border-light-outline bg-light-surface-secondary text-xs font-semibold dark:border-dark-outline dark:bg-dark-surface"
                    >
                      <option value="New">New</option>
                      <option value="Replied">Replied</option>
                      <option value="Archived">Archived</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => void handleDelete(selected.id)}
                      title="Delete inquiry"
                      className="p-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900/40 dark:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-light-surface-secondary/70 border border-light-outline dark:bg-dark-surface dark:border-dark-outline">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-warm-amber mb-2">
                    Message
                  </p>
                  <p className="text-body-md whitespace-pre-wrap leading-relaxed">
                    {selected.message}
                  </p>
                </div>

                {/* Quick Reply Buttons */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${encodeURIComponent(selected.email)}?subject=${encodeURIComponent(
                      `Re: Your message on shubhadipbhowmik.in`
                    )}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-light-primary text-white text-xs font-semibold hover:bg-light-primary-hover dark:bg-dark-primary dark:text-dark-on-primary"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Reply via Email</span>
                  </a>
                  {selected.phone && (
                    <>
                      <a
                        href={`https://wa.me/${selected.phone.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-warm-amber-soft text-warm-amber text-xs font-semibold hover:opacity-90"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={`tel:${selected.phone}`}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-light-outline bg-light-surface text-xs font-semibold hover:border-light-primary dark:border-dark-outline dark:bg-dark-surface"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call</span>
                      </a>
                    </>
                  )}
                </div>

                {/* Internal Admin Notes */}
                <div className="flex flex-col gap-2 pt-2 border-t border-light-outline dark:border-dark-outline">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-light-on-surface-muted">
                    Internal Admin Notes
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Add follow-up notes, call summary, or project scope..."
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm focus:outline-none focus:border-light-primary dark:border-dark-outline dark:bg-dark-surface"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] text-light-on-surface-muted truncate max-w-sm">
                      {selected.user_agent ? `Client: ${selected.user_agent}` : ""}
                    </span>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() =>
                        void handleUpdate(selected.id, { admin_notes: notesDraft })
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-light-outline bg-light-surface text-xs font-semibold hover:border-light-primary dark:border-dark-outline dark:bg-dark-surface cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>{saving ? "Saving..." : "Save Note"}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        </>
        )}
      </div>
    </AdminShell>
  );
}
