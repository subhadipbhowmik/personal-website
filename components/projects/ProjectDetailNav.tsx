import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/site";

export function ProjectDetailNav({ currentId }: { currentId: string }) {
  const index = PROJECTS.findIndex((p) => p.id === currentId);
  const prev = index > 0 ? PROJECTS[index - 1] : null;
  const next =
    index >= 0 && index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null;

  return (
    <div className="mx-auto max-w-[1200px] px-5 pt-4 pb-16 sm:px-8 lg:px-12">
      <div className="soft-card flex flex-col items-center justify-between gap-4 bg-white p-6 sm:flex-row dark:bg-dark-surface-elevated">
        <Link
          href="/my-projects"
          className="inline-flex items-center gap-2 rounded-full bg-light-surface-secondary px-4 py-2 font-label text-xs font-semibold text-light-on-surface transition-colors hover:bg-accent-soft hover:text-light-primary dark:bg-dark-surface-secondary dark:text-dark-on-surface dark:hover:text-dark-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All Projects</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          {prev && (
            <Link
              href={prev.detailHref}
              className="inline-flex items-center gap-2 rounded-full border border-violet-200/70 bg-white px-4 py-2 font-label text-xs font-medium text-light-on-surface-muted transition-colors hover:border-electric-violet/40 hover:text-light-primary dark:border-white/10 dark:bg-dark-surface-secondary dark:text-dark-on-surface-muted dark:hover:text-dark-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Prev: {prev.title}</span>
            </Link>
          )}
          {next && (
            <Link
              href={next.detailHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#5409DA] px-5 py-2 font-label text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#4307B0] dark:bg-[#C4B5FD] dark:text-[#0D0A16] dark:hover:bg-[#FBBF24]"
            >
              <span>Next: {next.title}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
