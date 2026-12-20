"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2, Search } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import type { ProjectItem } from "@/data/site";

const TYPES = ["All", "Website", "Android App", "VS Code Extension"] as const;

export function ProjectsCatalog({ projects }: { projects: ProjectItem[] }) {
  const [activeType, setActiveType] = useState<(typeof TYPES)[number]>("All");
  const [query, setQuery] = useState("");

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

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 md:py-10 lg:px-12 lg:py-[60px]">
      {/* Filter & Search Bar */}
      <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-2">
          {TYPES.map((type) => {
            const active = activeType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setActiveType(type)}
                className={`cursor-pointer rounded-full px-4 py-2 font-label text-xs font-medium transition-all duration-150 ${
                  active
                    ? "bg-[#5409DA] text-white shadow-xs dark:bg-[#C4B5FD] dark:text-[#0D0A16]"
                    : "bg-[#F6F4FA] text-light-on-surface-muted hover:text-light-on-surface dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted dark:hover:text-white"
                }`}
              >
                {type}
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
            className="w-full rounded-full border border-[#5409DA]/15 bg-white py-2.5 pr-4 pl-10 font-body text-sm text-light-on-surface placeholder-light-on-surface-muted shadow-2xs transition-colors focus:border-[#5409DA]/50 focus:outline-none dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface dark:placeholder-dark-on-surface-muted dark:focus:border-[#FBBF24]/50"
          />
        </div>
      </div>

      {/* Alternating Product Bands */}
      {filtered.length === 0 ? (
        <div className="soft-card bg-white p-10 text-center dark:bg-dark-surface-elevated">
          <p className="font-headline text-lg font-semibold text-light-on-surface dark:text-white">
            No matching projects found.
          </p>
          <p className="mt-1 font-body text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
            Try clearing your search filter or switching project type.
          </p>
        </div>
      ) : (
      <div className="flex flex-col gap-8">
        {filtered.map((project, idx) => {
          const reversed = idx % 2 === 1;
          const bandBg =
            idx % 3 === 0
              ? "bg-white dark:bg-dark-surface-elevated"
              : idx % 3 === 1
                ? "bg-[#FAF7F2] dark:bg-[#16131C]"
                : "bg-[#F4F0FA] dark:bg-[#141022]";

          return (
            <article
              key={project.id}
              className={`soft-card grid grid-cols-1 items-center gap-6 overflow-hidden p-5 sm:p-9 lg:grid-cols-12 lg:gap-10 ${bandBg}`}
            >
              <div
                className={`min-w-0 lg:col-span-6 ${
                  reversed ? "lg:order-2" : ""
                }`}
              >
                <Link
                  href={project.detailHref}
                  className="group relative block aspect-video overflow-hidden rounded-md bg-white shadow-xs dark:bg-dark-surface-secondary"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} showcase`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                  />
                </Link>
              </div>

              <div
                className={`flex min-w-0 flex-col gap-4 lg:col-span-6 ${
                  reversed ? "lg:order-1" : ""
                }`}
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-md bg-white px-3 py-1 font-label text-[11px] font-semibold uppercase text-[#5409DA] shadow-2xs dark:bg-white/10 dark:text-[#C4B5FD]">
                    {project.projectType}
                  </span>
                  <span className="font-body text-xs tabular-nums text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {project.dates}
                  </span>
                </div>

                <Link href={project.detailHref}>
                  <h2 className="font-headline text-2xl font-semibold text-light-on-surface transition-colors hover:text-[#5409DA] dark:text-white dark:hover:text-[#C4B5FD]">
                    {project.title}
                  </h2>
                </Link>

                <p className="font-body text-sm leading-relaxed text-pretty text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/90 px-2.5 py-1 font-label text-xs text-light-on-surface-muted dark:bg-white/10 dark:text-dark-on-surface-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <ActionButton href={project.detailHref} variant="violet">
                    Read Case Study
                  </ActionButton>
                  {project.links.map((link) => {
                    const isCode =
                      link.type.toLowerCase() === "github" ||
                      link.type.toLowerCase() === "source";
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-label text-xs font-medium text-light-on-surface shadow-2xs transition-colors hover:text-[#B45309] dark:bg-white/10 dark:text-white dark:hover:text-[#FBBF24]"
                      >
                        {isCode ? (
                          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{link.type}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      )}
    </section>
  );
}
