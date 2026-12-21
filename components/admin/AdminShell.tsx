"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  FolderOpen,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Settings,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { SITE_CONFIG } from "@/data/site";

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
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage.getItem("shubh_admin_sidebar_collapsed") === "1";
    } catch {
      return false;
    }
  });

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

  const toggleCollapse = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(
          "shubh_admin_sidebar_collapsed",
          next ? "1" : "0"
        );
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout/", { method: "POST" });
    router.replace("/admin/login");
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

  const renderSidebarContent = (isCollapsed: boolean) => (
    <div className={`flex flex-col h-full justify-between ${isCollapsed ? "p-3" : "p-5"}`}>
      <div className="flex flex-col gap-5">
        {/* Top Brand + Photo */}
        <div
          className={`flex items-center ${
            isCollapsed ? "justify-center" : "justify-between"
          }`}
        >
          <Link
            href="/admin"
            title="Admin Overview"
            className="flex items-center gap-2.5 group min-w-0"
            onClick={() => setMobileOpen(false)}
          >
            <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full ring-2 ring-light-primary/20 dark:ring-dark-primary/30">
              <Image
                src={SITE_CONFIG.avatarUrl}
                alt={SITE_CONFIG.name}
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
            {!isCollapsed && (
              <div className="min-w-0">
                <span className="block font-headline text-sm font-semibold text-light-on-surface dark:text-dark-on-surface leading-tight truncate">
                  SHUBHADIP.
                </span>
                <span className="block text-[11px] font-medium uppercase tracking-wider text-warm-amber">
                  Admin Studio
                </span>
              </div>
            )}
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

        {/* New Article CTA */}
        <Link
          href="/admin/blogs/new"
          title="New Article"
          onClick={() => setMobileOpen(false)}
          className={`inline-flex items-center justify-center rounded-xl bg-light-primary text-white hover:bg-light-primary-hover text-label-md font-medium transition-colors dark:bg-dark-primary dark:text-dark-on-primary dark:hover:bg-dark-primary-hover ${
            isCollapsed ? "h-10 w-10 mx-auto" : "gap-2 px-4 py-2.5"
          }`}
        >
          <Plus className="w-4 h-4 shrink-0" />
          {!isCollapsed && <span>New Article</span>}
        </Link>

        {/* Primary Nav */}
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
                title={item.label}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center rounded-xl text-label-md transition-colors ${
                  isCollapsed
                    ? "justify-center h-10 w-10 mx-auto"
                    : "gap-3 px-3.5 py-2.5"
                } ${
                  active
                    ? "bg-accent-soft text-light-primary font-semibold dark:bg-dark-surface-elevated dark:text-dark-primary"
                    : "text-light-on-surface-muted hover:bg-light-surface-secondary hover:text-light-on-surface dark:text-dark-on-surface-muted dark:hover:bg-dark-surface-elevated dark:hover:text-dark-on-surface"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile + Account + Utility Controls */}
      <div className="flex flex-col gap-2.5 pt-4 border-t border-light-outline dark:border-dark-outline">
        <Link
          href="/admin/profile"
          title="Account & Security Settings"
          onClick={() => setMobileOpen(false)}
          className={`flex items-center rounded-xl p-2 transition-colors ${
            pathname?.startsWith("/admin/profile")
              ? "bg-accent-soft text-light-primary dark:bg-dark-surface-elevated dark:text-dark-primary"
              : "hover:bg-light-surface-secondary dark:hover:bg-dark-surface-elevated"
          } ${isCollapsed ? "justify-center" : "gap-2.5"}`}
        >
          <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full ring-1 ring-light-outline dark:ring-dark-outline">
            <Image
              src={SITE_CONFIG.avatarUrl}
              alt={user?.name || "Admin"}
              fill
              sizes="32px"
              className="object-cover"
            />
          </div>
          {!isCollapsed && (
            <>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                  {user?.name || "Shubhadip Bhowmik"}
                </p>
                <p className="text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted truncate">
                  Account &amp; Password
                </p>
              </div>
              <Settings className="w-3.5 h-3.5 shrink-0 text-light-on-surface-muted" />
            </>
          )}
        </Link>

        {isCollapsed ? (
          <div className="flex flex-col items-center gap-2">
            <ThemeToggle />
            <Link
              href="/"
              target="_blank"
              title="View Site"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-light-outline bg-light-surface text-light-on-surface hover:border-light-primary dark:border-dark-outline dark:bg-dark-surface-elevated dark:text-dark-on-surface"
            >
              <ExternalLink className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              title="Sign Out"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-red-200 bg-red-50/70 text-red-700 hover:bg-red-100 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-300 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-light-outline bg-light-surface text-xs font-medium text-light-on-surface hover:border-light-primary dark:border-dark-outline dark:bg-dark-surface-elevated dark:text-dark-on-surface"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Site</span>
            </Link>
            <ThemeToggle />
            <button
              type="button"
              onClick={handleLogout}
              title="Sign Out"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-red-200 bg-red-50/70 text-xs font-medium text-red-700 hover:bg-red-100 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-300 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Out</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-light-surface-secondary text-light-on-surface dark:bg-dark-surface dark:text-dark-on-surface">
      {/* Desktop Sidebar with Collapse / Expand toggle */}
      <aside
        className={`relative hidden lg:block shrink-0 border-r border-light-outline bg-light-surface dark:border-dark-outline dark:bg-dark-surface-secondary sticky top-0 h-screen transition-[width] duration-200 ease-out ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        <button
          type="button"
          onClick={toggleCollapse}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden lg:flex absolute -right-3.5 top-7 z-40 h-7 w-7 items-center justify-center rounded-full border border-light-outline bg-light-surface text-light-on-surface-muted shadow-xs hover:border-light-primary hover:text-light-primary dark:border-dark-outline dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted dark:hover:text-dark-primary cursor-pointer"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>

        {renderSidebarContent(collapsed)}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-light-surface dark:bg-dark-surface-secondary border-r border-light-outline dark:border-dark-outline h-full">
            {renderSidebarContent(false)}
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
    </div>
  );
}
