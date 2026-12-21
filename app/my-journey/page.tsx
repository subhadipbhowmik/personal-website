import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import {
  DiagonalPattern,
  MosaicHexOverlay,
  PaperScratchOverlay,
} from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "My Journey",
  description:
    "The story, vision, life philosophy, and milestones of Shubhadip Bhowmik.",
  path: "/my-journey",
});

export default function MyJourneyPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Story & Philosophy"
        title="My Journey"
        description="This is a little story of my life journey - where curiosity, resilience, and building meaningful products intersect."
      />

      {/* Chapter 1: Warm Cream Paper Manifesto */}
      <section className="relative overflow-hidden bg-[#FAF7F2] py-8 md:py-10 lg:py-[60px] dark:bg-[#141118]">
        <PaperScratchOverlay />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <SectionEyebrow index="01" label="Vision & Dreams" />
          <p className="mt-4 font-headline text-xl leading-relaxed font-medium text-light-on-surface sm:text-2xl dark:text-white">
            &ldquo;I believe in the transformative power of technology to create
            meaningful change. My vision extends beyond code - it&apos;s about
            building bridges between innovation and human experience.&rdquo;
          </p>
        </div>
      </section>

      {/* Chapter 2: Soft Lavender Philosophy */}
      <section className="relative overflow-hidden bg-[#F4F0FA] py-8 md:py-10 lg:py-[60px] dark:bg-[#110D1D]">
        <DiagonalPattern />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-6">
            <SectionEyebrow index="02" label="Life Philosophy" />
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
              <h2 className="mb-2.5 font-headline text-xl font-semibold text-light-on-surface dark:text-white">
                Continuous Growth
              </h2>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Every challenge is an opportunity to learn and evolve. I embrace
                difficulties as stepping stones to personal and professional
                growth, constantly pushing my boundaries to become a better
                version of myself.
              </p>
            </div>
            <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
              <h2 className="mb-2.5 font-headline text-xl font-semibold text-light-on-surface dark:text-white">
                Impact Through Innovation
              </h2>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Technology should serve humanity. My goal is to create solutions
                that not only solve technical challenges but also enhance
                people&apos;s lives, making technology more accessible and
                meaningful for everyone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 3: Clean White Timeline */}
      <section className="bg-white py-8 md:py-10 lg:py-[60px] dark:bg-[#0D0A16]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-6">
            <SectionEyebrow index="03" label="Journey Milestones" />
          </div>
          <div className="border-l border-violet-200 pl-6 sm:pl-8 dark:border-white/15">
            <div className="flex flex-col divide-y divide-black/5 dark:divide-white/10">
              <div className="relative py-6 first:pt-2">
                <span className="absolute top-8 -left-[29px] h-2.5 w-2.5 rounded-full bg-[#D97706] ring-4 ring-white sm:-left-[37px] dark:bg-[#FBBF24] dark:ring-[#0D0A16]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">
                  Chapter 01
                </span>
                <h2 className="mt-1 mb-2 font-headline text-xl font-semibold text-light-on-surface dark:text-white">
                  The Beginning
                </h2>
                <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  Started from a small village in West Bengal, armed with
                  nothing but curiosity and determination. The limitations of my
                  environment became the fuel for my ambition to explore the
                  vast world of technology.
                </p>
              </div>
              <div className="relative py-6 last:pb-2">
                <span className="absolute top-8 -left-[29px] h-2.5 w-2.5 rounded-full bg-[#5409DA] ring-4 ring-white sm:-left-[37px] dark:bg-[#C4B5FD] dark:ring-[#0D0A16]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#5409DA] dark:text-[#C4B5FD]">
                  Chapter 02
                </span>
                <h2 className="mt-1 mb-2 font-headline text-xl font-semibold text-light-on-surface dark:text-white">
                  First Creation
                </h2>
                <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  Building &ldquo;madhyamikgyan&rdquo; was more than just a
                  website - it was my first step towards using technology to
                  help others. This project taught me that the true value of
                  coding lies in its ability to solve real problems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 4: Mosaic Future Aspirations */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EAEFFF] via-[#F2ECFF] to-[#EBF7F4] py-8 md:py-10 lg:py-[60px] dark:from-[#16122B] dark:via-[#14172D] dark:to-[#101C24]">
        <MosaicHexOverlay />
        <div className="relative mx-auto flex max-w-[1280px] flex-col gap-6 px-5 sm:px-8 lg:px-12">
          <div className="soft-card bg-white/85 p-8 backdrop-blur-sm dark:bg-dark-surface-elevated/90">
            <div className="mb-3">
              <SectionEyebrow index="04" label="Future Aspirations" />
            </div>
            <p className="font-body text-base leading-relaxed text-pretty text-light-on-surface dark:text-white">
              Looking ahead, I envision creating technology that breaks barriers
              and opens new possibilities. Projects like Examhunt, OmniTools,
              and Qurexo are steps toward building solutions that combine
              technical craft with meaningful social impact.
            </p>
            <p className="mt-3 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-white/80">
              My ultimate goal is to inspire others from similar backgrounds,
              showing them that with dedication and the right mindset, they can
              overcome obstacles and achieve their dreams in tech.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-full bg-white/90 px-5 py-3 font-body text-sm text-light-on-surface-muted shadow-2xs dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted">
            <AlertTriangle
              className="h-4 w-4 shrink-0 text-light-primary dark:text-dark-primary"
              aria-hidden="true"
            />
            <span>
              This chapter continues to be written as new milestones unfold.
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
