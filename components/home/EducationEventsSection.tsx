import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { MosaicHexOverlay } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { EDUCATION, HACKATHONS_EVENTS } from "@/data/site";

export function EducationEventsSection() {
  return (
    <section className="relative overflow-hidden bg-[#F3EFFA] py-8 md:py-10 lg:py-[60px] dark:bg-[#120E20]">
      <MosaicHexOverlay className="opacity-65" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-2">
            <SectionEyebrow
              index="07"
              label="Education & Events"
              tone="violet"
            />
            <h2 className="font-headline text-2xl font-semibold tracking-tight text-light-on-surface sm:text-3xl lg:text-[34px] dark:text-white">
              Learning &amp; Milestones Along the Way.
            </h2>
          </div>

          <div className="hidden shrink-0 md:block">
            <ActionButton href="/certifications" variant="light">
              View Certifications
            </ActionButton>
          </div>
        </div>

        {/* Balanced 2-Column Academic + Events Grid */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Academic Background */}
          <div className="soft-card flex min-w-0 flex-col justify-between bg-white p-5 sm:p-6 lg:col-span-6 dark:bg-dark-surface-elevated">
            <div>
              <div className="mb-5 flex items-center justify-between gap-2 border-b border-black/[0.06] pb-3.5 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <GraduationCap
                    className="h-4 w-4 text-[#5409DA] dark:text-[#C4B5FD]"
                    aria-hidden="true"
                  />
                  <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-light-on-surface dark:text-white">
                    Academic Background
                  </h3>
                </div>
                <span className="shrink-0 font-mono text-[11px] font-medium text-[#B45309] dark:text-[#FBBF24]">
                  2014 - 2025
                </span>
              </div>

              <div className="flex flex-col divide-y divide-black/[0.06] dark:divide-white/10">
                {EDUCATION.map((edu) => (
                  <a
                    key={edu.school}
                    href={edu.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 py-4 first:pt-1 last:pb-1"
                  >
                    <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                      <div className="relative h-12 w-14 shrink-0 overflow-hidden rounded-md border border-black/[0.06] bg-[#FAF8FC] p-1.5 dark:border-white/10 dark:bg-dark-surface-secondary">
                        <Image
                          src={edu.logoUrl}
                          alt={edu.school}
                          fill
                          sizes="56px"
                          className="object-contain p-1"
                        />
                      </div>
                      <div className="flex min-w-0 flex-col gap-0.5">
                        <h4 className="font-headline text-sm font-semibold text-light-on-surface transition-colors group-hover:text-[#5409DA] sm:text-base dark:text-white dark:group-hover:text-[#C4B5FD]">
                          {edu.school}
                        </h4>
                        <p className="font-body text-xs tabular-nums text-light-on-surface-muted dark:text-dark-on-surface-muted">
                          {edu.degree} · {edu.start} - {edu.end}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-light-on-surface-muted opacity-0 transition-opacity group-hover:text-[#5409DA] group-hover:opacity-100 dark:group-hover:text-[#C4B5FD]"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-md bg-[#F6F3FC] px-4 py-2.5 text-xs dark:bg-white/[0.04]">
              <span className="font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Foundation in Computer Science &amp; Web Engineering
              </span>
              <span className="font-semibold text-[#5409DA] dark:text-[#C4B5FD]">
                Graduate
              </span>
            </div>
          </div>

          {/* Right: Events & Hackathons (Clean Horizontal Cards with Emblem Thumbnail) */}
          <div className="flex min-w-0 flex-col justify-between gap-5 lg:col-span-6">
            {HACKATHONS_EVENTS.map((event, idx) => {
              const isAmber = idx % 2 === 1;
              return (
                <article
                  key={event.title}
                  className={`soft-card flex flex-1 flex-col justify-between bg-white p-6 dark:bg-dark-surface-elevated ${
                    isAmber
                      ? "border-l-[3px] border-l-[#D97706] dark:border-l-[#FBBF24]"
                      : "border-l-[3px] border-l-[#5409DA] dark:border-l-[#C4B5FD]"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {event.image ? (
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border border-black/[0.07] bg-white p-1.5 dark:border-white/10 dark:bg-dark-surface-secondary">
                        <Image
                          src={event.image}
                          alt={`${event.title} emblem`}
                          fill
                          sizes="56px"
                          className="object-contain p-1"
                        />
                      </div>
                    ) : (
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-[#F6F3FC] text-[#5409DA] dark:bg-white/10 dark:text-[#C4B5FD]">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </div>
                    )}

                    <div className="flex flex-1 flex-col gap-1.5">
                      <span
                        className={`font-label text-[11px] font-semibold uppercase tracking-wider tabular-nums ${
                          isAmber
                            ? "text-[#B45309] dark:text-[#FBBF24]"
                            : "text-[#5409DA] dark:text-[#C4B5FD]"
                        }`}
                      >
                        {event.dates} · {event.location}
                      </span>
                      <h3 className="font-headline text-lg font-semibold text-light-on-surface dark:text-white">
                        {event.title}
                      </h3>
                      <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Mobile Bottom CTA */}
        <div className="mt-8 flex justify-start md:hidden">
          <ActionButton href="/certifications" variant="light">
            View Certifications
          </ActionButton>
        </div>
      </div>
    </section>
  );
}
