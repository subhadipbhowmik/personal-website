import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { GridPattern } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { PROJECTS } from "@/data/site";

export function ProjectsSection() {
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#F4F0FA] py-8 md:py-10 lg:py-[60px] dark:bg-[#110D1D]"
    >
      <GridPattern className="[mask-image:radial-gradient(900px_circle_at_50%_40%,white,transparent)]" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="flex max-w-xl flex-col gap-2">
            <SectionEyebrow index="03" label="Selected Work" tone="violet" />
            <h2 className="font-headline text-2xl font-semibold tracking-tight text-light-on-surface sm:text-3xl lg:text-[34px] dark:text-white">
              Things I&apos;ve Built.
            </h2>
            <p className="font-body text-base text-light-on-surface-muted dark:text-dark-on-surface-muted">
              A compact snapshot of web apps, tools, and products I&apos;ve built.
            </p>
          </div>

          <div className="hidden shrink-0 md:block">
            <ActionButton href="/projects/" variant="light">
              View All {PROJECTS.length} Projects
            </ActionButton>
          </div>
        </div>

        {/* Compact 3-Column Row with Minimal Details */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="soft-card group flex flex-col justify-between overflow-hidden bg-white dark:bg-dark-surface-elevated"
            >
              <div>
                <Link
                  href={project.detailHref}
                  className="relative block aspect-video w-full overflow-hidden bg-[#F6F4FA] dark:bg-dark-surface-secondary"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex flex-col gap-2 p-5">
                  <Link href={project.detailHref}>
                    <h3 className="font-headline text-lg font-semibold text-light-on-surface transition-colors group-hover:text-[#5409DA] dark:text-white dark:group-hover:text-[#C4B5FD]">
                      {project.title}
                    </h3>
                  </Link>
                  <p className="line-clamp-2 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-black/[0.05] px-5 py-3.5 dark:border-white/10">
                <ActionButton href={project.detailHref} variant="violet" size="sm">
                  Case Study
                </ActionButton>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-label text-xs font-medium text-light-on-surface-muted transition-colors hover:text-[#5409DA] dark:text-dark-on-surface-muted dark:hover:text-[#C4B5FD]"
                >
                  <span>Live</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Bottom CTA */}
        <div className="mt-8 flex justify-start md:hidden">
          <ActionButton href="/projects/" variant="light">
            View All {PROJECTS.length} Projects
          </ActionButton>
        </div>
      </div>
    </section>
  );
}
