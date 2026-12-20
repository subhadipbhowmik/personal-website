import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { MosaicHexOverlay } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ALL_MEMORIES } from "@/data/memories";
import { EDUCATION, HACKATHONS_EVENTS } from "@/data/site";

export function EducationEventsSection() {
  const previewMemories = ALL_MEMORIES.slice(0, 4);

  return (
    <section className="relative overflow-hidden bg-[#F3EFFA] py-8 md:py-10 lg:py-[60px] dark:bg-[#120E20]">
      <MosaicHexOverlay className="opacity-65" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-2">
            <SectionEyebrow
              index="07"
              label="Education, Events & Memories"
              tone="violet"
            />
            <h2 className="font-headline text-2xl font-semibold tracking-tight text-light-on-surface sm:text-3xl lg:text-[34px] dark:text-white">
              Learning &amp; Moments Along the Way.
            </h2>
          </div>

          <ActionButton href="/memories" variant="light">
            Explore All Memories
          </ActionButton>
        </div>

        {/* Balanced 2-Column Academic + Events Grid */}
        <div className="mb-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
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
                  2014 – 2025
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
                          {edu.degree} · {edu.start} – {edu.end}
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

        {/* Memories Gallery Preview Strip */}
        <div className="soft-card bg-white/95 p-6 backdrop-blur-sm dark:bg-dark-surface-elevated">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-headline text-lg font-semibold text-light-on-surface dark:text-white">
                Good Memories Snapshot
              </h3>
              <p className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Campus fests, office tours, and moments with friends &amp;
                developer communities.
              </p>
            </div>
            <Link
              href="/memories"
              className="inline-flex items-center gap-1 font-label text-xs font-semibold text-[#5409DA] transition-colors hover:text-[#B45309] dark:text-[#C4B5FD] dark:hover:text-[#FBBF24]"
            >
              <span>See all {ALL_MEMORIES.length} photos</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {previewMemories.map((memory) => (
              <Link
                key={memory.imageTitle}
                href="/memories"
                className="group overflow-hidden rounded-md border border-black/[0.05] bg-[#FAF8FC] transition-colors hover:border-[#5409DA]/30 dark:border-white/10 dark:bg-dark-surface-secondary"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={memory.imageUrl}
                    alt={memory.imageTitle}
                    fill
                    sizes="(max-width: 640px) 50vw, 260px"
                    className="object-cover transition-transform duration-image-hover group-hover:scale-[1.04]"
                  />
                </div>
                <div className="px-3 py-2.5">
                  <p className="truncate font-headline text-xs font-semibold text-light-on-surface dark:text-white">
                    {memory.imageTitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
