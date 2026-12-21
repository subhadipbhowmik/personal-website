"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Calendar,
  ExternalLink,
  FileText,
  FolderOpen,
  Inbox,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

interface AdminUser {
  id: string;
  name: string;
  email: string;
}

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/blogs", label: "Blogs", icon: FileText, exact: false },
  { href: "/admin/submissions", label: "Submissions", icon: Inbox, exact: false },
  { href: "/admin/meetings", label: "Meetings", icon: Calendar, exact: false },
  { href: "/admin/media", label: "R2 Files", icon: FolderOpen, exact: false },
];

export function AdminShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pwModalOpen, setPwModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwMessage, setPwMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [pwSaving, setPwSaving] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/auth/me/", { credentials: "include" })
      .then(async (res) => {
        if (!active) return;
        if (res.status === 401) {
          router.replace("/admin/login");
          return;
        }
        const data = (await res.json()) as { user?: AdminUser };
        if (data.user) {
          setUser(data.user);
        }
        setAuthChecked(true);
      })
      .catch(() => {
        if (active) setAuthChecked(true);
      });
    return () => {
      active = false;
    };
  }, [router]);

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout/", { method: "POST" });
    router.replace("/admin/login");
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwSaving(true);
    setPwMessage(null);
    try {
      const res = await fetch("/api/admin/auth/password/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setPwMessage({ type: "err", text: data.error || "Could not update password." });
      } else {
        setPwMessage({ type: "ok", text: "Password updated cleanly across sessions." });
        setCurrentPassword("");
        setNewPassword("");
      }
    } catch {
      setPwMessage({ type: "err", text: "Network error while updating password." });
    } finally {
      setPwSaving(false);
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light-surface-secondary dark:bg-dark-surface">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-light-primary border-t-transparent animate-spin dark:border-dark-primary dark:border-t-transparent" />
          <p className="text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
            Loading Admin Studio...
          </p>
        </div>
      </div>
    );
  }

  const sidebarBody = (
    <div className="flex flex-col h-full justify-between p-5">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <Link
            href="/admin"
            className="flex items-center gap-2.5 group"
            onClick={() => setMobileOpen(false)}
          >
            <span className="w-8 h-8 rounded-lg bg-light-primary text-white flex items-center justify-center font-headline text-sm font-bold shadow-xs dark:bg-dark-primary dark:text-dark-on-primary">
              S
            </span>
            <div>
              <span className="block font-headline text-sm font-semibold text-light-on-surface dark:text-dark-on-surface leading-tight">
                SHUBHADIP.
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-wider text-warm-amber">
                Admin Studio
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-light-on-surface-muted hover:text-light-on-surface dark:text-dark-on-surface-muted"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <Link
          href="/admin/blogs/new"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-light-primary text-white hover:bg-light-primary-hover text-label-md font-medium transition-colors dark:bg-dark-primary dark:text-dark-on-primary dark:hover:bg-dark-primary-hover"
        >
          <Plus className="w-4 h-4" />
          <span>New Article</span>
        </Link>

        <nav className="flex flex-col gap-1" aria-label="Admin Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = item.exact
              ? pathname === item.href
              : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-label-md transition-colors ${
                  active
                    ? "bg-accent-soft text-light-primary font-semibold dark:bg-dark-surface-elevated dark:text-dark-primary"
                    : "text-light-on-surface-muted hover:bg-light-surface-secondary hover:text-light-on-surface dark:text-dark-on-surface-muted dark:hover:bg-dark-surface-elevated dark:hover:text-dark-on-surface"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-3 pt-5 border-t border-light-outline dark:border-dark-outline">
        {user && (
          <div className="px-2 py-1">
            <p className="text-label-md font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
              {user.name}
            </p>
            <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted truncate">
              {user.email}
            </p>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPwModalOpen(true)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-light-outline bg-light-surface text-xs font-medium text-light-on-surface-muted hover:text-light-on-surface dark:border-dark-outline dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted dark:hover:text-dark-on-surface"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>Password</span>
          </button>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            target="_blank"
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-light-outline bg-light-surface text-xs font-medium text-light-on-surface hover:border-light-primary dark:border-dark-outline dark:bg-dark-surface-elevated dark:text-dark-on-surface"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Site</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-red-200 bg-red-50/70 text-xs font-medium text-red-700 hover:bg-red-100 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-300"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-light-surface-secondary text-light-on-surface dark:bg-dark-surface dark:text-dark-on-surface">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-light-outline bg-light-surface dark:border-dark-outline dark:bg-dark-surface-secondary sticky top-0 h-screen">
        {sidebarBody}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-light-surface dark:bg-dark-surface-secondary border-r border-light-outline dark:border-dark-outline h-full">
            {sidebarBody}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 border-b border-light-outline bg-light-surface/90 backdrop-blur-md dark:border-dark-outline dark:bg-dark-surface-secondary/90">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 rounded-lg border border-light-outline bg-light-surface dark:border-dark-outline dark:bg-dark-surface-elevated"
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="font-headline text-xl sm:text-2xl font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted truncate">
                    {subtitle}
                  </p>
                )}
              </div>
            </div>
            {actions && <div className="flex items-center gap-2.5 flex-wrap">{actions}</div>}
          </div>
        </header>

        <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>

      {/* Password Rotation Modal */}
      {pwModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-md soft-card rounded-2xl p-6 bg-light-surface dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-headline text-lg font-semibold">Change Admin Password</h2>
              <button
                type="button"
                onClick={() => {
                  setPwModalOpen(false);
                  setPwMessage(null);
                }}
                className="p-1.5 rounded-lg text-light-on-surface-muted hover:text-light-on-surface"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-label-sm uppercase text-light-on-surface-muted mb-1.5">
                  Current Password
                </label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm dark:border-dark-outline dark:bg-dark-surface focus:outline-none focus:border-light-primary"
                />
              </div>
              <div>
                <label className="block text-label-sm uppercase text-light-on-surface-muted mb-1.5">
                  New Password (min 10 characters)
                </label>
                <input
                  type="password"
                  required
                  minLength={10}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm dark:border-dark-outline dark:bg-dark-surface focus:outline-none focus:border-light-primary"
                />
              </div>
              {pwMessage && (
                <p
                  className={`text-xs px-3 py-2 rounded-lg ${
                    pwMessage.type === "ok"
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                      : "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300"
                  }`}
                >
                  {pwMessage.text}
                </p>
              )}
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPwModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-light-outline text-label-md dark:border-dark-outline"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={pwSaving}
                  className="px-5 py-2 rounded-xl bg-light-primary text-white text-label-md font-medium hover:bg-light-primary-hover disabled:opacity-60 dark:bg-dark-primary dark:text-dark-on-primary"
                >
                  {pwSaving ? "Saving..." : "Update Password"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
