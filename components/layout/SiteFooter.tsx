import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { FooterBackdropOverlay } from "@/components/ui/SectionBackgrounds";
import {
  EXPLORE_ROUTES,
  PRIMARY_NAV,
  PROJECTS,
  SITE_CONFIG,
} from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-[#5409DA]/10 bg-[#FAF6EE] dark:border-white/10 dark:bg-[#110D1B]">
      <FooterBackdropOverlay />

      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-10 px-5 py-8 sm:px-8 md:py-10 lg:px-12 lg:py-[60px]">
        {/* Top Brand + Quick CTA Band */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-black/[0.06] pb-8 md:flex-row md:items-center dark:border-white/10">
          <div className="flex max-w-md flex-col gap-2">
            <div className="flex items-center gap-3">
              <span className="font-headline text-xl font-semibold tracking-tight text-light-on-surface dark:text-white">
                {SITE_CONFIG.wordmark}
              </span>
              <span className="rounded-md bg-[#F2ECFF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#5409DA] dark:bg-white/10 dark:text-[#C4B5FD]">
                {SITE_CONFIG.timezone}
              </span>
            </div>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Web developer, UI designer, and builder crafting practical digital
              products from {SITE_CONFIG.location}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ActionButton
              href={SITE_CONFIG.calBookingUrl}
              variant="violet"
              size="sm"
              external
            >
              Book a 1:1 Call
            </ActionButton>
            <ActionButton
              href={SITE_CONFIG.resumeUrl}
              variant="light"
              size="sm"
              external
            >
              View Resume
            </ActionButton>
          </div>
        </div>

        {/* Structured Navigation Grid */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <nav aria-label="Footer Sections" className="flex flex-col gap-2.5">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-[#5409DA] dark:text-[#C4B5FD]">
              Explore
            </span>
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-body text-sm text-light-on-surface-muted transition-colors hover:text-[#5409DA] dark:text-dark-on-surface-muted dark:hover:text-[#C4B5FD]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <nav aria-label="Footer Resources" className="flex flex-col gap-2.5">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">
              Resources
            </span>
            {EXPLORE_ROUTES.filter(
              (r) => r.href !== "/my-projects" && r.href !== "/blog"
            ).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-body text-sm text-light-on-surface-muted transition-colors hover:text-[#B45309] dark:text-dark-on-surface-muted dark:hover:text-[#FBBF24]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <nav
            aria-label="Footer Featured Projects"
            className="flex flex-col gap-2.5"
          >
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-[#5409DA] dark:text-[#C4B5FD]">
              Case Studies
            </span>
            {PROJECTS.slice(0, 5).map((project) => (
              <Link
                key={project.id}
                href={project.detailHref}
                className="font-body text-sm text-light-on-surface-muted transition-colors hover:text-[#5409DA] dark:text-dark-on-surface-muted dark:hover:text-[#C4B5FD]"
              >
                {project.title}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2.5">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">
              Connect
            </span>
            <a
              href={SITE_CONFIG.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-body text-sm text-light-on-surface-muted transition-colors hover:text-[#5409DA] dark:text-dark-on-surface-muted dark:hover:text-[#C4B5FD]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-body text-sm text-light-on-surface-muted transition-colors hover:text-[#5409DA] dark:text-dark-on-surface-muted dark:hover:text-[#C4B5FD]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.social.x}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-body text-sm text-light-on-surface-muted transition-colors hover:text-[#5409DA] dark:text-dark-on-surface-muted dark:hover:text-[#C4B5FD]"
            >
              <span>X (Twitter)</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.social.freecodecamp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-body text-sm text-light-on-surface-muted transition-colors hover:text-[#B45309] dark:text-dark-on-surface-muted dark:hover:text-[#FBBF24]"
            >
              <span>freeCodeCamp</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Clean Bottom Legal Strip (No Back-to-Top Button) */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-black/[0.06] pt-6 sm:flex-row sm:items-center dark:border-white/10">
          <p className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
            © {new Date().getFullYear()} {SITE_CONFIG.name}. Crafted with Next.js &amp; Tailwind CSS.
          </p>
          <p className="font-mono text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {SITE_CONFIG.location} · Open to thoughtful collaborations
          </p>
        </div>
      </div>
    </footer>
  );
}
