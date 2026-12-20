import Image from "next/image";
import { Briefcase, Code2, Sparkles } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { MosaicHexOverlay } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SITE_CONFIG } from "@/data/site";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F3EEFF] via-[#FAF7F2] to-[#FFF4E8] py-8 md:py-10 lg:py-[60px] dark:from-[#161128] dark:via-[#14101E] dark:to-[#1E1512]">
      <MosaicHexOverlay />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-7">
            <SectionEyebrow label={SITE_CONFIG.roleHeadline} tone="violet" className="flex-wrap" />

            <h1 className="font-display text-3xl leading-[1.15] font-semibold tracking-tight text-balance text-light-on-surface sm:text-4xl lg:text-[46px] lg:leading-[1.14] dark:text-white">
              Building Digital Experiences That Make a{" "}
              <span className="bg-gradient-to-r from-[#5409DA] via-[#7C3AED] to-[#D97706] bg-clip-text text-transparent dark:from-[#C4B5FD] dark:via-[#A78BFA] dark:to-[#FBBF24]">
                Difference.
              </span>
            </h1>

            <p className="max-w-xl font-body text-base leading-relaxed text-pretty text-light-on-surface-muted sm:text-[17px] dark:text-white/80">
              {SITE_CONFIG.description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <ActionButton href="#projects" variant="violet">
                Explore My Work
              </ActionButton>
              <ActionButton href="#about" variant="light">
                More About Me
              </ActionButton>
            </div>
          </div>

          {/* Right Clean Circular Studio Showcase */}
          <div className="min-w-0 lg:col-span-5">
            <div className="soft-card relative overflow-hidden bg-white/90 p-5 backdrop-blur-md sm:p-7 dark:bg-dark-surface-elevated/95">
              {/* Top status strip */}
              <div className="flex items-center justify-between gap-3 border-b border-black/5 pb-4 dark:border-white/10">
                <span className="inline-flex items-center gap-2 font-label text-xs font-medium text-[#B45309] dark:text-[#FBBF24]">
                  <span className="h-2 w-2 rounded-full bg-[#D97706] dark:bg-[#FBBF24]" />
                  Available for collaborations
                </span>
                <span className="font-mono text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {SITE_CONFIG.timezone}
                </span>
              </div>

              {/* Clean Circular Portrait + Info */}
              <div className="flex flex-col items-center gap-5 py-6 sm:flex-row sm:items-center">
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full ring-4 ring-[#F2ECFF] dark:ring-white/10">
                  <Image
                    src={SITE_CONFIG.avatarUrl}
                    alt={`Portrait of ${SITE_CONFIG.name}`}
                    fill
                    sizes="112px"
                    priority
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col gap-1.5 text-center sm:text-left">
                  <h2 className="font-headline text-xl font-semibold text-light-on-surface dark:text-white">
                    {SITE_CONFIG.name}
                  </h2>
                  <p className="font-body text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    Web Developer &amp; Product Builder
                  </p>
                  <div className="mt-1 flex flex-wrap justify-center gap-2 sm:justify-start">
                    <a
                      href={SITE_CONFIG.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md bg-[#F6F4FA] px-3 py-1 font-label text-xs font-medium text-light-on-surface transition-colors hover:bg-[#F2ECFF] hover:text-[#5409DA] dark:bg-white/10 dark:text-white dark:hover:text-[#C4B5FD]"
                    >
                      GitHub
                    </a>
                    <a
                      href={SITE_CONFIG.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md bg-[#F6F4FA] px-3 py-1 font-label text-xs font-medium text-light-on-surface transition-colors hover:bg-[#F2ECFF] hover:text-[#5409DA] dark:bg-white/10 dark:text-white dark:hover:text-[#C4B5FD]"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={SITE_CONFIG.social.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md bg-[#F6F4FA] px-3 py-1 font-label text-xs font-medium text-light-on-surface transition-colors hover:bg-[#FFF4E6] hover:text-[#B45309] dark:bg-white/10 dark:text-white dark:hover:text-[#FBBF24]"
                    >
                      X
                    </a>
                  </div>
                </div>
              </div>

              {/* Clean Role Highlights */}
              <div className="grid grid-cols-1 gap-2.5 border-t border-black/5 pt-4 sm:grid-cols-2 dark:border-white/10">
                <div className="flex items-center gap-2.5 rounded-md bg-[#F8F6FC] px-3.5 py-2.5 dark:bg-white/5">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#5409DA] dark:text-[#C4B5FD]" />
                  <div className="min-w-0">
                    <p className="truncate font-headline text-xs font-semibold text-light-on-surface dark:text-white">
                      Founder @ Qurexo
                    </p>
                    <p className="truncate text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      Digital Agency &amp; SaaS
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-md bg-[#FFF8F0] px-3.5 py-2.5 dark:bg-white/5">
                  <Briefcase className="h-4 w-4 shrink-0 text-[#D97706] dark:text-[#FBBF24]" />
                  <div className="min-w-0">
                    <p className="truncate font-headline text-xs font-semibold text-light-on-surface dark:text-white">
                      NY Softech India
                    </p>
                    <p className="truncate text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      Web Dev &amp; Designer
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-md bg-[#F8F6FC] px-3.5 py-2.5 sm:col-span-2 dark:bg-white/5">
                  <Code2 className="h-4 w-4 shrink-0 text-[#5409DA] dark:text-[#C4B5FD]" />
                  <p className="font-body text-xs leading-snug text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    <span className="font-semibold text-light-on-surface dark:text-white">
                      freeCodeCamp Author
                    </span>{" "}
                    · Open Source Maintainer · IN
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
