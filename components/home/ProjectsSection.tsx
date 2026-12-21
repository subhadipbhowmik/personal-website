import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { GridPattern } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { PROJECTS } from "@/data/site";

export function ProjectsSection() {
  const spotlight = PROJECTS[0];
  const gridProjects = PROJECTS.slice(1, 5);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#F4F0FA] py-8 md:py-10 lg:py-[60px] dark:bg-[#110D1D]"
    >
      <GridPattern className="[mask-image:radial-gradient(900px_circle_at_50%_40%,white,transparent)]" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-2">
            <SectionEyebrow index="03" label="Selected Work" tone="violet" />
            <h2 className="font-headline text-2xl font-semibold tracking-tight text-light-on-surface sm:text-3xl lg:text-[34px] dark:text-white">
              Things I&apos;ve Built.
            </h2>
            <p className="font-body text-base text-light-on-surface-muted dark:text-dark-on-surface-muted">
              From practical web utilities to native Android apps and VS Code
              extensions.
            </p>
          </div>

          <div className="hidden shrink-0 md:block">
            <ActionButton href="/projects" variant="light">
              View All {PROJECTS.length} Projects
            </ActionButton>
          </div>
        </div>

        {/* 1. Balanced 6/6 Featured Spotlight Card */}
        <article className="soft-card mb-6 grid grid-cols-1 items-center gap-6 overflow-hidden bg-white p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 dark:bg-dark-surface-elevated">
          <div className="min-w-0 lg:col-span-6">
            <Link
              href={spotlight.detailHref}
              className="group relative block aspect-video overflow-hidden rounded-md bg-[#F6F4FA] dark:bg-dark-surface-secondary"
            >
              <Image
                src={spotlight.image}
                alt={spotlight.title}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
              />
            </Link>
          </div>

          <div className="flex min-w-0 flex-col gap-3.5 lg:col-span-6">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-[#5409DA] dark:text-[#C4B5FD]">
              {spotlight.category} · {spotlight.projectType}
            </span>
            <Link href={spotlight.detailHref}>
              <h3 className="font-headline text-2xl font-semibold text-light-on-surface transition-colors hover:text-[#5409DA] dark:text-white dark:hover:text-[#C4B5FD]">
                {spotlight.title}
              </h3>
            </Link>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {spotlight.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {spotlight.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-[#F6F4FA] px-2.5 py-1 text-xs font-medium text-light-on-surface-muted dark:bg-dark-surface-secondary dark:text-dark-on-surface-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <ActionButton href={spotlight.detailHref} variant="violet">
                Read Case Study
              </ActionButton>
              <a
                href={spotlight.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 py-1.5 font-label text-xs font-semibold text-[#B45309] hover:underline dark:text-[#FBBF24]"
              >
                <span>Live App</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        {/* 2. Symmetrical 2x2 Grid for Projects 02 - 05 */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {gridProjects.map((project, idx) => {
            const isAmber = idx % 2 === 1;
            return (
            <article
              key={project.id}
              className="soft-card flex flex-col justify-between gap-5 bg-white p-6 dark:bg-dark-surface-elevated"
            >
              <div className="flex flex-col gap-4">
                <Link
                  href={project.detailHref}
                  className="group relative block aspect-video overflow-hidden rounded-md bg-[#F6F4FA] dark:bg-dark-surface-secondary"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-label text-[11px] font-semibold uppercase tracking-wider ${
                        isAmber
                          ? "text-[#B45309] dark:text-[#FBBF24]"
                          : "text-[#5409DA] dark:text-[#C4B5FD]"
                      }`}
                    >
                      {project.category}
                    </span>
                    <span className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {project.projectType}
                    </span>
                  </div>
                  <Link href={project.detailHref}>
                    <h3 className="font-headline text-xl font-semibold text-light-on-surface transition-colors hover:text-[#5409DA] dark:text-white dark:hover:text-[#C4B5FD]">
                      {project.title}
                    </h3>
                  </Link>
                  <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3.5 border-t border-black/5 pt-4 dark:border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[#F6F4FA] px-2.5 py-1 font-label text-xs text-light-on-surface-muted dark:bg-dark-surface-secondary dark:text-dark-on-surface-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <ActionButton href={project.detailHref} variant="dark" size="sm">
                    Case Study
                  </ActionButton>

                  <div className="flex items-center gap-3">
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
                          className="inline-flex items-center gap-1 font-label text-xs font-semibold text-light-on-surface-muted transition-colors hover:text-[#5409DA] dark:text-dark-on-surface-muted dark:hover:text-[#C4B5FD]"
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
              </div>
            </article>
            );
          })}
        </div>

        {/* Mobile Bottom CTA */}
        <div className="mt-8 flex justify-start md:hidden">
          <ActionButton href="/projects" variant="light">
            View All {PROJECTS.length} Projects
          </ActionButton>
        </div>
      </div>
    </section>
  );
}
