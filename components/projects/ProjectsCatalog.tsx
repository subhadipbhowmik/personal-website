"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2, ExternalLink, RotateCcw, Search, Sparkles } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import type { ProjectItem } from "@/data/site";

const TYPES = [
  "All",
  "Website",
  "WordPress Plugin",
  "Android App",
  "VS Code Extension",
] as const;

export function ProjectsCatalog({ projects }: { projects: ProjectItem[] }) {
  const [activeType, setActiveType] = useState<(typeof TYPES)[number]>("All");
  const [query, setQuery] = useState("");

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = { All: projects.length };
    for (const p of projects) {
      counts[p.projectType] = (counts[p.projectType] || 0) + 1;
    }
    return counts;
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesType = activeType === "All" || p.projectType === activeType;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesType && matchesQuery;
    });
  }, [projects, activeType, query]);

  const isDefaultView = activeType === "All" && query.trim() === "";
  const spotlightProject = isDefaultView
    ? filtered.find((p) => p.spotlight) ?? filtered[0]
    : undefined;
  const gridProjects = spotlightProject
    ? filtered.filter((p) => p.id !== spotlightProject.id)
    : filtered;

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 md:py-10 lg:px-12 lg:py-[60px]">
      {/* Filter Pills + Live Search Bar */}
      <div className="soft-card mb-10 flex flex-col justify-between gap-4 bg-white p-4 sm:p-5 lg:flex-row lg:items-center dark:bg-dark-surface-elevated">
        <div className="flex flex-wrap items-center gap-2">
          {TYPES.map((type) => {
            const active = activeType === type;
            const count = typeCounts[type] ?? 0;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setActiveType(type)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 font-label text-xs font-medium transition-all duration-150 ${
                  active
                    ? "bg-[#5409DA] text-white shadow-xs dark:bg-[#C4B5FD] dark:text-[#0D0A16]"
                    : "bg-[#F6F4FA] text-light-on-surface-muted hover:text-light-on-surface dark:bg-dark-surface-secondary dark:text-dark-on-surface-muted dark:hover:text-white"
                }`}
              >
                <span>{type}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums ${
                    active
                      ? "bg-white/20 text-white dark:bg-black/15 dark:text-[#0D0A16]"
                      : "bg-white text-light-on-surface-muted dark:bg-white/10 dark:text-dark-on-surface-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-light-on-surface-muted dark:text-dark-on-surface-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or tech stack..."
            aria-label="Search projects"
            className="w-full rounded-full border border-[#5409DA]/15 bg-[#FAF9FE] py-2.5 pr-4 pl-10 font-body text-sm text-light-on-surface placeholder-light-on-surface-muted transition-colors focus:border-[#5409DA]/50 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-dark-surface-secondary dark:text-dark-on-surface dark:placeholder-dark-on-surface-muted dark:focus:border-[#FBBF24]/50"
          />
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="soft-card bg-white p-10 text-center dark:bg-dark-surface-elevated">
          <p className="font-headline text-lg font-semibold text-light-on-surface dark:text-white">
            No matching projects found.
          </p>
          <p className="mt-1 font-body text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
            Try clearing your search filter or switching project type.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveType("All");
              setQuery("");
            }}
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#5409DA]/25 bg-[#F6F4FA] px-4 py-2 font-label text-xs font-semibold text-[#5409DA] transition-colors hover:bg-[#5409DA] hover:text-white dark:border-white/15 dark:bg-white/10 dark:text-[#C4B5FD]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          {/* Featured Spotlight Project */}
          {spotlightProject && (
            <article className="soft-card grid grid-cols-1 items-center gap-7 overflow-hidden bg-gradient-to-br from-[#F4EFFC] via-[#FAF7F3] to-[#FFF5EA] p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 dark:from-[#1B1530] dark:via-[#161224] dark:to-[#1E1615]">
              <div className="min-w-0 lg:col-span-6">
                <Link
                  href={spotlightProject.detailHref}
                  className="group relative block overflow-hidden rounded-lg border border-black/[0.06] bg-white shadow-xs dark:border-white/10 dark:bg-dark-surface-secondary"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={spotlightProject.image}
                      alt={spotlightProject.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 580px"
                      className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                    />
                  </div>
                </Link>
              </div>

              <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-white/90 px-3 py-1 font-label text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5409DA] shadow-2xs dark:bg-white/10 dark:text-[#C4B5FD]">
                    <Sparkles className="h-3.5 w-3.5 text-[#D97706] dark:text-[#FBBF24]" aria-hidden="true" />
                    <span>Featured Project · {spotlightProject.projectType}</span>
                  </span>
                  <span className="font-body text-xs tabular-nums text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {spotlightProject.dates}
                  </span>
                </div>

                <Link href={spotlightProject.detailHref} className="group inline-block">
                  <h2 className="font-headline text-2xl font-bold tracking-tight text-light-on-surface transition-colors group-hover:text-[#5409DA] sm:text-3xl dark:text-white dark:group-hover:text-[#C4B5FD]">
                    {spotlightProject.title}
                  </h2>
                </Link>

                <p className="font-body text-[15px] leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {spotlightProject.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {spotlightProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-black/[0.06] bg-white/85 px-2.5 py-1 font-label text-xs font-medium text-light-on-surface-muted dark:border-white/10 dark:bg-white/10 dark:text-dark-on-surface"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-3 border-t border-black/[0.06] pt-4 dark:border-white/10">
                  <ActionButton href={spotlightProject.detailHref} variant="violet">
                    Read Case Study
                  </ActionButton>
                  {spotlightProject.links.map((item) => {
                    const isGitHub = item.type.toLowerCase().includes("github");
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-4 py-2 font-label text-xs font-medium text-light-on-surface transition-colors hover:border-[#5409DA]/40 hover:text-light-primary dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:text-[#C4B5FD]"
                      >
                        {isGitHub ? (
                          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{item.type}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </article>
          )}

          {/* Responsive 2-Column Project Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {gridProjects.map((project, idx) => {
              const isAmber = idx % 2 === 1;
              return (
                <article
                  key={project.id}
                  className="soft-card group flex min-w-0 flex-col justify-between overflow-hidden bg-white p-5 sm:p-6 dark:bg-dark-surface-elevated"
                >
                  <div>
                    <Link
                      href={project.detailHref}
                      className="relative mb-5 block aspect-[16/9] overflow-hidden rounded-lg border border-black/[0.05] bg-[#FAF8FC] dark:border-white/10 dark:bg-dark-surface-secondary"
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 560px"
                        className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                      />
                    </Link>

                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-md px-2.5 py-1 font-label text-[11px] font-semibold uppercase tracking-[0.06em] ${
                          isAmber
                            ? "bg-[#FFF4E6] text-[#B45309] dark:bg-[#2A1F14] dark:text-[#FBBF24]"
                            : "bg-[#F3EEFF] text-[#5409DA] dark:bg-[#22193D] dark:text-[#C4B5FD]"
                        }`}
                      >
                        {project.projectType}
                      </span>
                      <span className="font-body text-xs tabular-nums text-light-on-surface-muted dark:text-dark-on-surface-muted">
                        {project.dates}
                      </span>
                    </div>

                    <Link href={project.detailHref} className="inline-block">
                      <h2 className="font-headline text-xl font-bold tracking-tight text-light-on-surface transition-colors group-hover:text-[#5409DA] sm:text-2xl dark:text-white dark:group-hover:text-[#C4B5FD]">
                        {project.title}
                      </h2>
                    </Link>

                    <p className="mt-2.5 line-clamp-3 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-[#F7F5FB] px-2.5 py-1 font-label text-[11px] font-medium text-light-on-surface-muted dark:bg-dark-surface-secondary dark:text-dark-on-surface-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Action Bar */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] pt-4 dark:border-white/10">
                    <Link
                      href={project.detailHref}
                      className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-[#5409DA] transition-colors hover:text-[#B45309] dark:text-[#C4B5FD] dark:hover:text-[#FBBF24]"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <div className="flex flex-wrap items-center gap-2">
                      {project.links.map((item) => {
                        const isGitHub = item.type.toLowerCase().includes("github");
                        return (
                          <a
                            key={item.href}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-[#FAF9FE] px-3 py-1.5 font-label text-xs font-medium text-light-on-surface transition-colors hover:border-[#5409DA]/35 hover:text-light-primary dark:border-white/10 dark:bg-dark-surface-secondary dark:text-white dark:hover:text-[#C4B5FD]"
                          >
                            {isGitHub ? (
                              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>{item.type}</span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
