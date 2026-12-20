import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ActionButton } from "@/components/ui/ActionButton";
import { MosaicHexOverlay } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SITE_CONFIG } from "@/data/site";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-white py-8 md:py-10 lg:py-[60px] dark:bg-[#0D0A16]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="soft-card relative grid grid-cols-1 items-center gap-8 overflow-hidden bg-gradient-to-br from-[#F2ECFF] via-[#FAF7F2] to-[#FFF4E8] p-6 sm:p-12 lg:grid-cols-12 lg:gap-10 dark:from-[#1B1433] dark:via-[#171226] dark:to-[#1E1614]">
          <MosaicHexOverlay />

          <div className="relative flex min-w-0 flex-col gap-4 lg:col-span-8">
            <SectionEyebrow index="08" label="Get in Touch" tone="amber" />
            <h2 className="font-headline text-2xl font-semibold tracking-tight text-balance text-light-on-surface sm:text-3xl lg:text-[34px] dark:text-white">
              Have an Idea? Let&apos;s Build Something Great.
            </h2>
            <p className="max-w-prose font-body text-base leading-relaxed text-pretty text-light-on-surface-muted dark:text-white/80">
              Whether it&apos;s a digital product, a development project or an
              interesting collaboration, I&apos;m always interested in exploring
              thoughtful ideas.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <ActionButton
                href={SITE_CONFIG.calBookingUrl}
                variant="violet"
                external
              >
                Book a Call
              </ActionButton>
              <ActionButton
                href={SITE_CONFIG.resumeUrl}
                variant="light"
                external
              >
                View Resume
              </ActionButton>
            </div>
          </div>

          <div className="relative flex min-w-0 flex-col gap-2 rounded-lg border border-black/[0.06] bg-white/90 p-5 shadow-xs backdrop-blur-md lg:col-span-4 dark:border-white/10 dark:bg-white/10">
            <span className="pb-1 font-label text-label-sm uppercase text-[#5409DA] dark:text-[#FBBF24]">
              Verified Profiles
            </span>
            <a
              href={SITE_CONFIG.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-md px-3.5 py-2 font-body text-sm font-medium text-light-on-surface transition-colors hover:bg-[#F5F1FF] hover:text-[#5409DA] dark:text-white dark:hover:bg-white/10"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-md px-3.5 py-2 font-body text-sm font-medium text-light-on-surface transition-colors hover:bg-[#F5F1FF] hover:text-[#5409DA] dark:text-white dark:hover:bg-white/10"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.social.x}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-md px-3.5 py-2 font-body text-sm font-medium text-light-on-surface transition-colors hover:bg-[#FFF4E6] hover:text-[#B45309] dark:text-white dark:hover:bg-white/10"
            >
              <span>X (Twitter)</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/profiles"
              className="mt-1 flex items-center justify-between rounded-md bg-[#F2ECFF] px-3.5 py-2 font-label text-sm font-semibold text-[#5409DA] transition-colors hover:bg-[#FFF4E6] hover:text-[#B45309] dark:bg-white/15 dark:text-[#C4B5FD] dark:hover:bg-white/20"
            >
              <span>All 12 Profiles</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
