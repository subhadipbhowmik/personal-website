import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { WORK_EXPERIENCE } from "@/data/site";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-white py-8 md:py-10 lg:py-[60px] dark:bg-[#0D0A16]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex max-w-2xl flex-col gap-2">
          <SectionEyebrow index="05" label="Experience" />
          <h2 className="font-headline text-2xl font-semibold tracking-tight text-light-on-surface sm:text-3xl lg:text-[34px] dark:text-white">
            Where I&apos;ve Learned, Built and Contributed.
          </h2>
        </div>

        {/* Mathematically aligned vertical timeline */}
        <div className="flex flex-col">
          {WORK_EXPERIENCE.map((work, idx) => {
            const isLast = idx === WORK_EXPERIENCE.length - 1;
            const isAmber = idx % 2 === 1;
            return (
              <article
                key={work.company}
                className="group flex items-stretch gap-4 sm:gap-6"
              >
                {/* Left Timeline Track (Centered Dot + Segment Line) */}
                <div className="flex w-6 shrink-0 flex-col items-center">
                  <span
                    className={`mt-2 h-3 w-3 shrink-0 rounded-full border-2 bg-white transition-transform group-hover:scale-125 dark:bg-[#0D0A16] ${
                      isAmber
                        ? "border-[#D97706] dark:border-[#FBBF24]"
                        : "border-[#5409DA] dark:border-[#C4B5FD]"
                    }`}
                  />
                  {!isLast && (
                    <span className="mt-1.5 w-[1.5px] flex-1 bg-[#E6E0F4] dark:bg-white/15" />
                  )}
                </div>

                {/* Right Content Row */}
                <div
                  className={`grid min-w-0 flex-1 grid-cols-1 items-start gap-4 lg:grid-cols-12 ${
                    isLast ? "pb-1" : "border-b border-black/[0.06] pb-7 mb-7 dark:border-white/10"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3.5 lg:col-span-4">
                    {work.logoUrl ? (
                      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border border-black/[0.06] bg-[#FAF8FC] p-1.5 dark:border-white/10 dark:bg-dark-surface-elevated">
                        <Image
                          src={work.logoUrl}
                          alt={`${work.company} logo`}
                          width={36}
                          height={36}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-black/[0.06] bg-[#FAF8FC] font-headline text-sm font-semibold text-light-on-surface dark:border-white/10 dark:bg-dark-surface-elevated dark:text-white">
                        {work.monogram ?? work.company[0]}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="font-headline text-base font-semibold text-light-on-surface dark:text-white">
                        {work.company}
                      </h3>
                      <p className="font-body text-xs tabular-nums text-light-on-surface-muted dark:text-dark-on-surface-muted">
                        {work.start} - {work.end}
                      </p>
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-col gap-1.5 lg:col-span-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-label text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                        {work.title}
                      </span>
                      {work.linkLabel && (
                        <a
                          href={work.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 font-label text-xs font-semibold hover:underline ${
                            isAmber
                              ? "text-[#B45309] dark:text-[#FBBF24]"
                              : "text-[#5409DA] dark:text-[#C4B5FD]"
                          }`}
                        >
                          <span>{work.linkLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                    <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {work.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
