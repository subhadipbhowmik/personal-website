import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/home/ContactForm";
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
        <div className="soft-card relative grid grid-cols-1 items-center gap-8 overflow-hidden bg-gradient-to-br from-[#F2ECFF] via-[#FAF7F2] to-[#FFF4E8] p-6 sm:p-10 lg:grid-cols-12 lg:gap-10 dark:from-[#1B1433] dark:via-[#171226] dark:to-[#1E1614]">
          <MosaicHexOverlay />

          {/* Left Editorial Pitch + Verified Links */}
          <div className="relative flex min-w-0 flex-col gap-5 lg:col-span-6">
            <SectionEyebrow index="09" label="Get in Touch" tone="amber" />
            <h2 className="font-headline text-2xl font-semibold tracking-tight text-balance text-light-on-surface sm:text-3xl lg:text-[34px] dark:text-white">
              Have an Idea? Let&apos;s Build Something Great.
            </h2>
            <p className="max-w-prose font-body text-base leading-relaxed text-pretty text-light-on-surface-muted dark:text-white/80">
              Whether it&apos;s a digital product, a development project or an
              interesting collaboration, I&apos;m always interested in exploring
              thoughtful ideas.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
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

            <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-black/[0.06] pt-4 dark:border-white/10">
              <a
                href={SITE_CONFIG.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md bg-white/90 px-3 py-1.5 font-label text-xs font-medium text-light-on-surface transition-colors hover:text-[#5409DA] dark:bg-white/10 dark:text-white dark:hover:text-[#C4B5FD]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md bg-white/90 px-3 py-1.5 font-label text-xs font-medium text-light-on-surface transition-colors hover:text-[#5409DA] dark:bg-white/10 dark:text-white dark:hover:text-[#C4B5FD]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.social.x}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md bg-white/90 px-3 py-1.5 font-label text-xs font-medium text-light-on-surface transition-colors hover:text-[#B45309] dark:bg-white/10 dark:text-white dark:hover:text-[#FBBF24]"
              >
                <span>X (Twitter)</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Link
                href="/profiles"
                className="inline-flex items-center gap-1 rounded-md bg-[#F2ECFF] px-3 py-1.5 font-label text-xs font-semibold text-[#5409DA] transition-colors hover:bg-[#FFF4E6] hover:text-[#B45309] dark:bg-white/15 dark:text-[#C4B5FD]"
              >
                <span>All 12 Profiles</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Side Contact Form (Stored in Cloudflare D1) */}
          <div className="relative min-w-0 lg:col-span-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
