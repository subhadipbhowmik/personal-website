"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  ChevronDown,
  Code2,
  Compass,
  FileText,
  Footprints,
  Images,
  Layers,
  Menu,
  PlayCircle,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  GlobalSearchModal,
  type SearchBlogEntry,
} from "@/components/search/GlobalSearchModal";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { ActionButton } from "@/components/ui/ActionButton";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";

type MegaMenuKey = "work" | "writing" | "connect";

interface MenuItem {
  label: string;
  description: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const WORK_ITEMS: MenuItem[] = [
  {
    label: "All Projects",
    description: "Web apps, Android apps & VS Code extensions",
    href: "/projects",
    icon: Code2,
  },
  {
    label: "Certifications",
    description: "Verified credentials & technical courses",
    href: "/certifications",
    icon: Award,
  },
  {
    label: "Tech Toolkit",
    description: "Frontend, backend, languages & workflow",
    href: "/#toolkit",
    icon: Layers,
  },
  {
    label: "Experience",
    description: "Qurexo, NY Softech India & open source",
    href: "/#experience",
    icon: Briefcase,
  },
];

const WRITING_ITEMS: MenuItem[] = [
  {
    label: "All Blog Posts",
    description: "Engineering deep-dives, guides & reflections",
    href: "/blog",
    icon: BookOpen,
  },
  {
    label: "Interview Notes",
    description: "HTML, JavaScript & developer cheatsheets",
    href: "/notes",
    icon: FileText,
  },
  {
    label: "Video Tutorials",
    description: "YouTube walkthroughs, SQL & C++ courses",
    href: "/tutorials",
    icon: PlayCircle,
  },
];

const CONNECT_ITEMS: MenuItem[] = [
  {
    label: "My Journey",
    description: "Story, philosophy & personal milestones",
    href: "/my-journey",
    icon: Compass,
  },
  {
    label: "Memories Gallery",
    description: "Campus life, tech fests & travel moments",
    href: "/memories",
    icon: Images,
  },
  {
    label: "Running & Marathons",
    description: "10K finish stats, Bib #10783 & race photos",
    href: "/runner",
    icon: Footprints,
  },
  {
    label: "Developer Profiles",
    description: "GitHub, LinkedIn, freeCodeCamp & socials",
    href: "/profiles",
    icon: Users,
  },
];

export function SiteHeader({
  blogSearchItems = [],
}: {
  blogSearchItems?: SearchBlogEntry[];
}) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MegaMenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MegaMenuKey | null>("work");
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      setOpenMenu(null);
      setMobileOpen(false);
      if (!window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        requestAnimationFrame(() => {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        });
      }
    }
  }, [pathname]);

  const cancelClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimerRef.current = setTimeout(() => setOpenMenu(null), 160);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpenMenu(null);
        setMobileOpen(false);
        setSearchOpen((prev) => !prev);
        return;
      }

      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const target = e.target as HTMLElement | null;
        const isTyping =
          target?.tagName === "INPUT" ||
          target?.tagName === "TEXTAREA" ||
          target?.tagName === "SELECT" ||
          target?.isContentEditable;
        if (!isTyping) {
          e.preventDefault();
          setOpenMenu(null);
          setMobileOpen(false);
          setSearchOpen(true);
          return;
        }
      }

      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const isActive = (prefixes: string[]) =>
    prefixes.some((p) => (p === "/" ? pathname === "/" : pathname.startsWith(p)));

  return (
    <>
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-[#5409DA]/10 bg-white/95 backdrop-blur-md dark:border-white/10 dark:bg-[#0D0A16]/95"
    >
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        {/* Left: Brand Pill */}
        <Link
          href="/"
          onClick={closeAll}
          className="group flex items-center gap-3 rounded-full py-1 pr-1 pl-1 sm:pr-3 transition-colors"
        >
          <div className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-[#5409DA]/20 transition-all group-hover:ring-[#5409DA]/50 dark:ring-[#C4B5FD]/30">
            <Image
              src={SITE_CONFIG.avatarUrl}
              alt={SITE_CONFIG.name}
              fill
              sizes="36px"
              className="object-cover"
            />
          </div>
          <div className="hidden flex-col sm:flex">
            <span className="font-headline text-base font-semibold tracking-tight text-light-on-surface dark:text-dark-on-surface">
              {SITE_CONFIG.wordmark}
            </span>
            <span className="flex items-center gap-1.5 text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D97706] dark:bg-[#FBBF24]" />
              {SITE_CONFIG.locationShort}
            </span>
          </div>
        </Link>

        {/* Center: Floating Rounded Mega-Menu Pill */}
        <nav
          aria-label="Primary Navigation"
          onMouseLeave={scheduleClose}
          className="relative hidden items-center gap-1 rounded-full border border-violet-200/60 bg-light-surface-secondary/80 p-1.5 shadow-sm lg:flex dark:border-white/10 dark:bg-dark-surface-secondary/90"
        >
          <Link
            href="/"
            onMouseEnter={() => {
              cancelClose();
              setOpenMenu(null);
            }}
            className={cn(
              "rounded-full px-4 py-1.5 font-label text-sm transition-all duration-150",
              isActive(["/"])
                ? "bg-white font-medium text-light-on-surface shadow-xs dark:bg-dark-surface-elevated dark:text-dark-on-surface"
                : "text-light-on-surface-muted hover:text-light-on-surface dark:text-dark-on-surface-muted dark:hover:text-dark-on-surface"
            )}
          >
            Home
          </Link>

          {/* Work Mega Menu Trigger */}
          <button
            type="button"
            onMouseEnter={() => {
              cancelClose();
              setOpenMenu("work");
            }}
            onClick={() => setOpenMenu(openMenu === "work" ? null : "work")}
            aria-expanded={openMenu === "work"}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1 rounded-full px-4 py-1.5 font-label text-sm transition-all duration-150",
              openMenu === "work" || isActive(["/projects", "/certifications"])
                ? "bg-white font-medium text-light-on-surface shadow-xs dark:bg-dark-surface-elevated dark:text-dark-on-surface"
                : "text-light-on-surface-muted hover:text-light-on-surface dark:text-dark-on-surface-muted dark:hover:text-dark-on-surface"
            )}
          >
            <span>Work</span>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 transition-transform duration-150",
                openMenu === "work" && "rotate-180"
              )}
              aria-hidden="true"
            />
          </button>

          {/* Writing Mega Menu Trigger */}
          <button
            type="button"
            onMouseEnter={() => {
              cancelClose();
              setOpenMenu("writing");
            }}
            onClick={() =>
              setOpenMenu(openMenu === "writing" ? null : "writing")
            }
            aria-expanded={openMenu === "writing"}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1 rounded-full px-4 py-1.5 font-label text-sm transition-all duration-150",
              openMenu === "writing" ||
                isActive(["/blog", "/notes", "/tutorials"])
                ? "bg-white font-medium text-light-on-surface shadow-xs dark:bg-dark-surface-elevated dark:text-dark-on-surface"
                : "text-light-on-surface-muted hover:text-light-on-surface dark:text-dark-on-surface-muted dark:hover:text-dark-on-surface"
            )}
          >
            <span>Writing</span>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 transition-transform duration-150",
                openMenu === "writing" && "rotate-180"
              )}
              aria-hidden="true"
            />
          </button>

          {/* Connect Mega Menu Trigger */}
          <button
            type="button"
            onMouseEnter={() => {
              cancelClose();
              setOpenMenu("connect");
            }}
            onClick={() =>
              setOpenMenu(openMenu === "connect" ? null : "connect")
            }
            aria-expanded={openMenu === "connect"}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1 rounded-full px-4 py-1.5 font-label text-sm transition-all duration-150",
              openMenu === "connect" ||
                isActive(["/my-journey", "/memories", "/profiles"])
                ? "bg-white font-medium text-light-on-surface shadow-xs dark:bg-dark-surface-elevated dark:text-dark-on-surface"
                : "text-light-on-surface-muted hover:text-light-on-surface dark:text-dark-on-surface-muted dark:hover:text-dark-on-surface"
            )}
          >
            <span>Explore</span>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 transition-transform duration-150",
                openMenu === "connect" && "rotate-180"
              )}
              aria-hidden="true"
            />
          </button>

          {/* Desktop Mega Menu Panel */}
          <AnimatePresence>
            {openMenu && (
              <motion.div
                key={openMenu}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
                className="absolute top-[calc(100%+12px)] left-1/2 z-50 w-[640px] -translate-x-1/2 overflow-hidden rounded-xl border border-[#5409DA]/15 bg-white p-5 shadow-[0_24px_60px_-15px_rgba(84,9,218,0.2)] dark:border-white/10 dark:bg-[#171226] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)]"
              >
                {openMenu === "work" && (
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-7 flex flex-col gap-1.5">
                      <span className="px-3 pb-1 font-label text-[11px] font-semibold uppercase tracking-wider text-light-primary dark:text-dark-primary">
                        Engineering &amp; Craft
                      </span>
                      {WORK_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={closeAll}
                            className="group flex items-start gap-3.5 rounded-lg p-3 transition-colors hover:bg-[#F5F1FF] dark:hover:bg-white/5"
                          >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent-soft text-light-primary transition-transform group-hover:scale-105 dark:bg-dark-surface-elevated dark:text-dark-primary">
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <div>
                              <p className="font-headline text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                                {item.label}
                              </p>
                              <p className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                                {item.description}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    <div className="col-span-5 flex flex-col justify-between rounded-lg bg-gradient-to-br from-[#F2ECFF] via-[#FAF7F2] to-[#FFF4E8] p-5 dark:from-[#231B40] dark:via-[#1C1630] dark:to-[#241A16]">
                      <div className="flex flex-col gap-2">
                        <span className="inline-flex w-fit items-center gap-1 rounded-md bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#5409DA] dark:bg-white/10 dark:text-[#FBBF24]">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          Featured Case Study
                        </span>
                        <p className="font-headline text-lg font-semibold text-light-on-surface dark:text-white">
                          OmniTools
                        </p>
                        <p className="text-xs leading-relaxed text-light-on-surface-muted dark:text-white/80">
                          All-in-one toolkit for writing, SEO, and developer
                          productivity.
                        </p>
                      </div>
                      <ActionButton
                        href="/projects/omnitools"
                        variant="violet"
                        className="mt-4 w-fit"
                      >
                        Read Case Study
                      </ActionButton>
                    </div>
                  </div>
                )}

                {openMenu === "writing" && (
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-7 flex flex-col gap-1.5">
                      <span className="px-3 pb-1 font-label text-[11px] font-semibold uppercase tracking-wider text-light-primary dark:text-dark-primary">
                        Articles &amp; Resources
                      </span>
                      {WRITING_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={closeAll}
                            className="group flex items-start gap-3.5 rounded-lg p-3 transition-colors hover:bg-[#F5F1FF] dark:hover:bg-white/5"
                          >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent-soft text-light-primary transition-transform group-hover:scale-105 dark:bg-dark-surface-elevated dark:text-dark-primary">
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <div>
                              <p className="font-headline text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                                {item.label}
                              </p>
                              <p className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                                {item.description}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    <div className="col-span-5 flex flex-col justify-between rounded-lg bg-light-surface-secondary p-4 dark:bg-dark-surface-elevated">
                      <div className="flex flex-col gap-3">
                        <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-light-on-surface-muted dark:text-dark-on-surface-muted">
                          Popular Reads
                        </span>
                        <Link
                          href="/blog/are-we-really-self-made"
                          onClick={closeAll}
                          className="rounded-md bg-white p-3 transition-colors hover:text-[#5409DA] dark:bg-dark-surface dark:hover:text-[#C4B5FD]"
                        >
                          <p className="font-headline text-xs font-semibold">
                            Are We Truly Self-Made?
                          </p>
                          <p className="mt-0.5 text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                            Reflections &amp; Gratitude
                          </p>
                        </Link>
                        <Link
                          href="/blog/does-ai-really-improve-developer-productivity"
                          onClick={closeAll}
                          className="rounded-md bg-white p-3 transition-colors hover:text-[#5409DA] dark:bg-dark-surface dark:hover:text-[#C4B5FD]"
                        >
                          <p className="font-headline text-xs font-semibold">
                            Does AI Improve Dev Productivity?
                          </p>
                          <p className="mt-0.5 text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                            Engineering Research
                          </p>
                        </Link>
                      </div>
                      <a
                        href={SITE_CONFIG.social.freecodecamp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-light-primary hover:underline dark:text-dark-primary"
                      >
                        <span>freeCodeCamp Author Page</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}

                {openMenu === "connect" && (
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-7 flex flex-col gap-1.5">
                      <span className="px-3 pb-1 font-label text-[11px] font-semibold uppercase tracking-wider text-light-primary dark:text-dark-primary">
                        Personal &amp; Community
                      </span>
                      {CONNECT_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={closeAll}
                            className="group flex items-start gap-3.5 rounded-lg p-3 transition-colors hover:bg-[#F5F1FF] dark:hover:bg-white/5"
                          >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent-soft text-light-primary transition-transform group-hover:scale-105 dark:bg-dark-surface-elevated dark:text-dark-primary">
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <div>
                              <p className="font-headline text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                                {item.label}
                              </p>
                              <p className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                                {item.description}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    <div className="col-span-5 flex flex-col justify-between rounded-lg bg-gradient-to-br from-[#F2ECFF] via-[#FAF7F2] to-[#FFF4E8] p-5 dark:from-[#20193A] dark:via-[#1C162E] dark:to-[#241B17]">
                      <div className="flex flex-col gap-2">
                        <span className="inline-flex w-fit items-center gap-1 rounded-md bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#B45309] dark:bg-white/10 dark:text-[#FBBF24]">
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          1:1 Session
                        </span>
                        <p className="font-headline text-lg font-semibold text-light-on-surface dark:text-white">
                          Let&apos;s Collaborate
                        </p>
                        <p className="text-xs leading-relaxed text-light-on-surface-muted dark:text-white/80">
                          Need a website, SaaS product, or want to chat about
                          engineering?
                        </p>
                      </div>
                      <ActionButton
                        href={SITE_CONFIG.calBookingUrl}
                        variant="dark"
                        external
                        className="mt-4 w-full justify-center"
                      >
                        Book a Call
                      </ActionButton>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setSearchOpen(true);
            }}
            aria-label="Search site (Ctrl+K)"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#5409DA]/15 bg-white/90 text-light-on-surface transition-all duration-150 hover:border-[#D97706]/40 hover:bg-[#FFF7ED] hover:text-[#B45309] xl:w-auto xl:px-3.5 dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface dark:hover:border-[#FBBF24]/40"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden font-label text-xs font-medium xl:inline">
              Search
            </span>
            <kbd className="hidden rounded border border-black/10 bg-[#FAF8FC] px-1.5 py-0.5 font-mono text-[10px] text-light-on-surface-muted xl:inline dark:border-white/10 dark:bg-white/5 dark:text-dark-on-surface-muted">
              ⌘K
            </kbd>
          </button>

          <ThemeToggle />

          <a
            href={SITE_CONFIG.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full border border-[#5409DA]/15 bg-white/90 px-4 font-label text-[13px] font-medium text-light-on-surface transition-all duration-150 hover:border-[#D97706]/40 hover:bg-[#FFF7ED] hover:text-[#B45309] dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface dark:hover:border-[#FBBF24]/40"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <ActionButton
            href="/#contact"
            variant="dark"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Let&apos;s Talk
          </ActionButton>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-violet-200/70 bg-white text-light-on-surface lg:hidden dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#5409DA]/15 bg-white px-5 py-5 lg:hidden dark:border-white/10 dark:bg-[#120E1F]"
          >
            <div className="flex flex-col gap-3">
              <Link
                href="/"
                onClick={closeAll}
                className="rounded-md bg-light-surface-secondary px-4 py-2.5 font-headline text-sm font-semibold text-light-on-surface dark:bg-dark-surface-elevated dark:text-dark-on-surface"
              >
                Home
              </Link>

              {[
                { key: "work" as const, title: "Work & Projects", items: WORK_ITEMS },
                { key: "writing" as const, title: "Writing & Resources", items: WRITING_ITEMS },
                { key: "connect" as const, title: "Explore & Connect", items: CONNECT_ITEMS },
              ].map((group) => (
                <div
                  key={group.key}
                  className="overflow-hidden rounded-lg border border-black/[0.08] bg-light-surface dark:border-white/10 dark:bg-dark-surface-secondary"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSection(
                        mobileSection === group.key ? null : group.key
                      )
                    }
                    className="flex w-full cursor-pointer items-center justify-between px-4 py-3 font-headline text-sm font-semibold text-light-on-surface dark:text-dark-on-surface"
                  >
                    <span>{group.title}</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform",
                        mobileSection === group.key && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {mobileSection === group.key && (
                    <div className="flex flex-col gap-1 px-2 pb-3">
                      {group.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeAll}
                          className="rounded-md px-3 py-2 text-sm text-light-on-surface-muted hover:bg-white hover:text-light-on-surface dark:text-dark-on-surface-muted dark:hover:bg-dark-surface-elevated dark:hover:text-dark-on-surface"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <div className="mt-2 flex items-center gap-3 pt-2">
                <a
                  href={SITE_CONFIG.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-violet-200/70 bg-white px-4 py-2.5 text-sm font-medium text-light-on-surface dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <Link
                  href="/#contact"
                  onClick={closeAll}
                  className="inline-flex flex-1 items-center justify-center rounded-full bg-gradient-to-r from-[#5409DA] to-[#D97706] px-4 py-2.5 text-sm font-medium text-white"
                >
                  Let&apos;s Talk
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
    <GlobalSearchModal
      open={searchOpen}
      onClose={() => setSearchOpen(false)}
      blogItems={blogSearchItems}
    />
    </>
  );
}
