"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Code2,
  Compass,
  FileText,
  PlayCircle,
  Search,
  X,
} from "lucide-react";
import { ALL_COURSES } from "@/data/courses";
import { ALL_NOTES } from "@/data/notes";
import { EXPLORE_ROUTES, PRIMARY_NAV, PROJECTS } from "@/data/site";
import { ALL_VIDEOS } from "@/data/tutorials";
import { cn } from "@/lib/utils";

export interface SearchBlogEntry {
  slug: string;
  title: string;
  summary: string;
  category: string;
  readingTimeMinutes: number;
}

type SearchCategory =
  | "All"
  | "Blog"
  | "Project"
  | "Tutorial"
  | "Resource"
  | "Page";

interface SearchDocument {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<SearchCategory, "All">;
  typeLabel: string;
  href: string;
  external?: boolean;
  keywords: string;
}

const FILTER_TABS: { key: SearchCategory; label: string }[] = [
  { key: "All", label: "All" },
  { key: "Blog", label: "Blogs" },
  { key: "Project", label: "Projects" },
  { key: "Tutorial", label: "Tutorials" },
  { key: "Resource", label: "Notes & Certs" },
  { key: "Page", label: "Pages" },
];

export function GlobalSearchModal({
  open,
  onClose,
  blogItems,
}: {
  open: boolean;
  onClose: () => void;
  blogItems: SearchBlogEntry[];
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<SearchCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const allDocuments = useMemo<SearchDocument[]>(() => {
    const projectDocs: SearchDocument[] = PROJECTS.map((p) => ({
      id: `project-${p.id}`,
      title: p.title,
      subtitle: p.description,
      category: "Project",
      typeLabel: p.projectType,
      href: p.detailHref,
      keywords: `${p.category} ${p.technologies.join(" ")} ${p.dates}`,
    }));

    const blogDocs: SearchDocument[] = blogItems.map((b) => ({
      id: `blog-${b.slug}`,
      title: b.title,
      subtitle: b.summary,
      category: "Blog",
      typeLabel: "Blog",
      href: `/blog/${b.slug}/`,
      keywords: `${b.category} article essay blog`,
    }));

    const tutorialDocs: SearchDocument[] = ALL_VIDEOS.map((v) => ({
      id: `video-${v.vidId}`,
      title: v.vidTitle,
      subtitle: `YouTube tutorial - ${v.vidViews}`,
      category: "Tutorial",
      typeLabel: "Video",
      href: "/tutorials/",
      keywords: `video youtube tutorial ${v.vidCreated}`,
    }));

    const noteDocs: SearchDocument[] = ALL_NOTES.map((n) => ({
      id: `note-${n.id}`,
      title: n.noteTitle,
      subtitle: n.downloadText,
      category: "Resource",
      typeLabel: "Notes",
      href: "/notes/",
      keywords: "cheatsheet notes pdf study",
    }));

    const courseDocs: SearchDocument[] = ALL_COURSES.map((c) => ({
      id: `course-${c.id}`,
      title: c.courseTitle,
      subtitle: `${c.organisationName} - ${c.issueDate}`,
      category: "Resource",
      typeLabel: "Cert",
      href: "/certifications/",
      keywords: `${c.organisationName} ${c.skillsGained.join(" ")} certificate`,
    }));

    const pageDocs: SearchDocument[] = [
      ...PRIMARY_NAV.map((nav) => ({
        id: `nav-${nav.href}`,
        title: nav.label,
        subtitle: `Go to ${nav.label}`,
        category: "Page" as const,
        typeLabel: "Page",
        href: nav.href,
        keywords: "home section navigation",
      })),
      ...EXPLORE_ROUTES.map((route) => ({
        id: `route-${route.href}`,
        title: route.label,
        subtitle: route.description,
        category: "Page" as const,
        typeLabel: "Page",
        href: route.href,
        keywords: "page route explore",
      })),
    ];

    const seenHrefs = new Set<string>();
    const uniquePages = pageDocs.filter((doc) => {
      if (seenHrefs.has(doc.href)) return false;
      seenHrefs.add(doc.href);
      return true;
    });

    return [
      ...projectDocs,
      ...blogDocs,
      ...tutorialDocs,
      ...noteDocs,
      ...courseDocs,
      ...uniquePages,
    ];
  }, [blogItems]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const scoped =
      activeTab === "All"
        ? allDocuments
        : allDocuments.filter((doc) => doc.category === activeTab);

    if (!q) {
      if (activeTab === "All") {
        // Curated compact quick-jump mix: top projects, latest blogs & primary routes
        const quickProjects = scoped.filter((d) => d.category === "Project").slice(0, 2);
        const quickBlogs = scoped.filter((d) => d.category === "Blog").slice(0, 2);
        const quickPages = scoped
          .filter((d) => d.category === "Page" && !d.href.includes("#"))
          .slice(0, 2);
        return [...quickProjects, ...quickBlogs, ...quickPages];
      }
      return scoped.slice(0, 6);
    }

    const terms = q.split(/\s+/).filter(Boolean);

    const scored = scoped
      .map((doc) => {
        const titleLower = doc.title.toLowerCase();
        const subLower = doc.subtitle.toLowerCase();
        const typeLower = doc.typeLabel.toLowerCase();
        const kwLower = doc.keywords.toLowerCase();
        const combined = `${titleLower} ${subLower} ${typeLower} ${kwLower}`;

        if (!terms.every((t) => combined.includes(t))) {
          return null;
        }

        let score = 0;
        if (titleLower.startsWith(q)) score += 100;
        else if (titleLower.includes(q)) score += 60;
        for (const t of terms) {
          if (titleLower.includes(t)) score += 20;
          if (typeLower.includes(t)) score += 10;
          if (subLower.includes(t)) score += 5;
          if (kwLower.includes(t)) score += 4;
        }
        return { doc, score };
      })
      .filter((item): item is { doc: SearchDocument; score: number } =>
        Boolean(item)
      )
      .sort((a, b) => b.score - a.score);

    return scored.map((item) => item.doc).slice(0, 14);
  }, [allDocuments, activeTab, query]);

  // Strict scroll lock on both <html> and <body> without mutating scroll position on navigate
  useEffect(() => {
    if (!open) return;

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    return () => {
      clearTimeout(timer);
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
    };
  }, [open]);

  const navigateTo = (doc: SearchDocument) => {
    onClose();
    setQuery("");
    if (doc.external) {
      window.open(doc.href, "_blank", "noopener,noreferrer");
    } else {
      router.push(doc.href);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        results.length ? (prev + 1) % results.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        results.length ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === "Enter" && results[selectedIndex]) {
      e.preventDefault();
      navigateTo(results[selectedIndex]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  const getCategoryIcon = (category: SearchDocument["category"], typeLabel: string) => {
    switch (category) {
      case "Blog":
        return BookOpen;
      case "Project":
        return Code2;
      case "Tutorial":
        return PlayCircle;
      case "Resource":
        return typeLabel === "Cert" ? Award : FileText;
      default:
        return Compass;
    }
  };

  const hasQuery = query.trim().length > 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-hidden overscroll-none bg-[#0D0A16]/55 px-3 pt-12 backdrop-blur-xs sm:px-6 sm:pt-20"
          role="dialog"
          aria-modal="true"
          aria-label="Site search"
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="flex max-h-[84vh] w-full max-w-[640px] flex-col overflow-hidden rounded-2xl border border-[#5409DA]/18 bg-white shadow-[0_32px_80px_-18px_rgba(84,9,218,0.28)] dark:border-white/15 dark:bg-[#171226]"
          >
            {/* Top Search Input Bar with Subtle Brand Tint & Low-Opacity Red Close Button */}
            <div className="flex shrink-0 items-center gap-3 border-b border-black/[0.06] bg-gradient-to-r from-[#F5F0FF] via-[#FAF8FD] to-[#FFF6EC] px-4 py-3.5 sm:px-5 dark:border-white/10 dark:from-[#1B1530] dark:via-[#171226] dark:to-[#1F1716]">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#5409DA] shadow-2xs dark:bg-white/10 dark:text-[#C4B5FD]">
                <Search className="h-4 w-4" aria-hidden="true" />
              </span>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Search articles, projects, tutorials, notes..."
                aria-label="Search across entire website"
                className="min-w-0 flex-1 bg-transparent font-body text-sm text-light-on-surface placeholder-light-on-surface-muted focus:outline-none dark:text-white dark:placeholder-dark-on-surface-muted"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSelectedIndex(0);
                    inputRef.current?.focus();
                  }}
                  className="cursor-pointer rounded-full border border-black/[0.06] bg-white px-3 py-1 font-label text-xs font-medium text-light-on-surface-muted transition-colors hover:border-[#5409DA]/30 hover:text-[#5409DA] dark:border-white/10 dark:bg-white/10 dark:text-dark-on-surface-muted dark:hover:text-white"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-red-500/20 bg-red-500/10 text-red-600 transition-all hover:bg-red-500/20 hover:text-red-700 dark:border-red-400/25 dark:bg-red-500/15 dark:text-red-400 dark:hover:bg-red-500/25"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Category Filter Pills (Rounded Pills) */}
            <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-black/[0.06] bg-[#FAF8FC] px-4 py-2.5 sm:px-5 dark:border-white/10 dark:bg-[#120E1D]">
              {FILTER_TABS.map((tab) => {
                const active = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.key);
                      setSelectedIndex(0);
                    }}
                    className={cn(
                      "shrink-0 cursor-pointer rounded-full px-3 py-1.5 font-label text-[11px] font-medium transition-all sm:px-3.5 sm:text-xs",
                      active
                        ? "bg-[#5409DA] text-white shadow-xs dark:bg-[#C4B5FD] dark:text-[#0D0A16]"
                        : "border border-black/[0.06] bg-white text-light-on-surface-muted hover:border-[#5409DA]/30 hover:text-[#5409DA] dark:border-white/10 dark:bg-white/5 dark:text-dark-on-surface-muted dark:hover:text-white"
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Clean Results List (Contained scroll, never chains to body) */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3 sm:p-3.5">
              {!hasQuery && (
                <p className="px-2.5 pt-0.5 pb-2 font-label text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5409DA] dark:text-[#C4B5FD]">
                  Quick Links
                </p>
              )}

              {results.length === 0 ? (
                <div className="px-4 py-12 text-center">
                  <p className="font-headline text-base font-semibold text-light-on-surface dark:text-white">
                    No results found for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    Try searching React, OmniTools, ParikshaBangla, RepeaterKit, or Notes.
                  </p>
                </div>
              ) : (
                <ul role="listbox" className="flex flex-col gap-1">
                  {results.map((doc, idx) => {
                    const Icon = getCategoryIcon(doc.category, doc.typeLabel);
                    const active = idx === selectedIndex;
                    const isAmber =
                      doc.category === "Blog" || doc.category === "Tutorial";

                    return (
                      <li key={doc.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={() => navigateTo(doc)}
                          className={cn(
                            "group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left transition-all",
                            active
                              ? "border-[#5409DA]/20 bg-[#F5F1FF]/90 shadow-2xs dark:border-[#C4B5FD]/25 dark:bg-white/10"
                              : "border-transparent hover:bg-[#FAF8FC] dark:hover:bg-white/[0.04]"
                          )}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className={cn(
                                "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                                isAmber
                                  ? "bg-[#FFF4E6] text-[#B45309] dark:bg-[#2A1F14] dark:text-[#FBBF24]"
                                  : "bg-[#F2ECFF] text-[#5409DA] dark:bg-[#201836] dark:text-[#C4B5FD]"
                              )}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>

                            <div className="min-w-0">
                              <p className="truncate font-headline text-sm font-medium text-light-on-surface dark:text-white">
                                {doc.title}
                              </p>
                              {hasQuery && (
                                <p className="truncate font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                                  {doc.subtitle}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            <span
                              className={cn(
                                "hidden rounded-full px-2.5 py-0.5 font-label text-[11px] font-medium sm:inline-block",
                                isAmber
                                  ? "bg-[#FFF4E6] text-[#B45309] dark:bg-[#2A1F14] dark:text-[#FBBF24]"
                                  : "bg-[#F2ECFF] text-[#5409DA] dark:bg-[#201836] dark:text-[#C4B5FD]"
                              )}
                            >
                              {doc.typeLabel}
                            </span>
                            <ArrowUpRight
                              className={cn(
                                "h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                                active
                                  ? "text-[#5409DA] opacity-100 dark:text-[#C4B5FD]"
                                  : "text-light-on-surface-muted opacity-40"
                              )}
                              aria-hidden="true"
                            />
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer Keyboard Hints */}
            <div className="flex shrink-0 items-center justify-between gap-2 border-t border-black/[0.06] bg-[#FAF8FC] px-4 py-2.5 text-[11px] text-light-on-surface-muted sm:px-5 dark:border-white/10 dark:bg-[#120E1D] dark:text-dark-on-surface-muted">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded-md border border-black/[0.08] bg-white px-1.5 py-0.5 font-mono text-[10px] shadow-2xs dark:border-white/15 dark:bg-white/10">
                    ↑↓
                  </kbd>
                  <span>Navigate</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded-md border border-black/[0.08] bg-white px-1.5 py-0.5 font-mono text-[10px] shadow-2xs dark:border-white/15 dark:bg-white/10">
                    ↵
                  </kbd>
                  <span>Open</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded-md border border-black/[0.08] bg-white px-1.5 py-0.5 font-mono text-[10px] shadow-2xs dark:border-white/15 dark:bg-white/10">
                    Esc
                  </kbd>
                  <span>Close</span>
                </span>
              </div>
              <span className="rounded-full bg-white px-2.5 py-0.5 font-medium shadow-2xs dark:bg-white/10">
                {results.length} {hasQuery ? "results" : "suggested"}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
