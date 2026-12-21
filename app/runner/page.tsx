import type { Metadata } from "next";
import Image from "next/image";
import {
  Award,
  BookOpen,
  Calendar,
  Flag,
  Footprints,
  Gauge,
  MapPin,
  Medal,
  Timer,
  Trophy,
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { RunnerGallery, type RunnerPhoto } from "@/components/runner/RunnerGallery";
import { ActionButton } from "@/components/ui/ActionButton";
import {
  DiagonalPattern,
  MosaicHexOverlay,
  PaperScratchOverlay,
} from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export const metadata: Metadata = {
  title: "Running & Marathons",
  description:
    "Marathon stats, 10K timing records, race bib #10783, and finish line moments from Shubhadip Bhowmik's running journey in Chandigarh.",
};

const MARATHON_MITRA_URL = "https://marathonmitra.com/runners/shubhadipbhowmikdev";
const STORY_URL =
  "https://marathonmitra.com/stories/my-first-10k-a-sunday-to-remember";

const RUNNER_PHOTOS: RunnerPhoto[] = [
  {
    src: "/api/media/runner/chandigarh-marathon-2026-finisher-medal.jpg",
    tag: "Finish Line",
    title: "Chandigarh International Marathon 2026 - Finisher Portrait",
    caption:
      "Post-race portrait on the finish carpet wearing my first 10K finisher medal and Bib #10783 after crossing in 57:52.",
  },
  {
    src: "/api/media/runner/chandigarh-marathon-2026-medal-ceremony.jpg",
    tag: "Medal Ceremony",
    title: "Receiving My First 10K Finisher Medal",
    caption:
      "Moments after completing the 10K timed route at the 2nd Edition of the Chandigarh International Marathon.",
  },
  {
    src: "/api/media/runner/chandigarh-marathon-2026-bib-10783.jpg",
    tag: "Race Bib #10783",
    title: "Official Bib #10783 - Age Category 15-30",
    caption:
      "Picked up Bib #10783 for the 10 KM distance held on 22nd November 2026 in Chandigarh.",
  },
  {
    src: "/api/media/runner/chandigarh-marathon-2026-runner-wall.jpg",
    tag: "Runners Wall",
    title: "Spotting My Name on the Official Runners Wall",
    caption:
      "Finding Shubhadip Bhowmik printed on the Chandigarh International Marathon 2026 runners wall during kit collection.",
  },
];

const CAREER_STATS = [
  {
    label: "10K Finish Time",
    value: "00:57:52",
    note: "Sub-60 debut",
    icon: Timer,
  },
  {
    label: "Average Pace",
    value: "5:47 /km",
    note: "Consistent split",
    icon: Gauge,
  },
  {
    label: "Overall Rank",
    value: "381 / 990",
    note: "Top 39% field",
    icon: Trophy,
  },
  {
    label: "Total Distance",
    value: "10 km",
    note: "1 official race",
    icon: Footprints,
  },
];

export default function RunnerPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Running & Endurance"
        title="The Runner's Log"
        description="Tracking race finishes, pace progression, and morning miles in Chandigarh. Documenting every step from my first 10K bib to crossing the finish line under an hour."
      />

      {/* Section 1: Clean White Hero Runner Spotlight */}
      <section className="relative bg-white py-8 md:py-10 lg:py-[60px] dark:bg-[#0D0A16]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Portrait Photo from R2 */}
            <div className="lg:col-span-5">
              <div className="soft-card relative aspect-[4/4.3] w-full overflow-hidden bg-[#F6F4FA] dark:bg-[#161124]">
                <Image
                  src="/api/media/runner/chandigarh-marathon-2026-finisher-medal.jpg"
                  alt="Shubhadip Bhowmik holding his finisher medal at Chandigarh International Marathon 2026"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
                <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-xl border border-white/20 bg-black/60 px-4 py-2.5 text-white backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs font-medium">
                    <Medal className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                    <span>Bib #10783 · 10 KM</span>
                  </div>
                  <span className="font-headline text-xs font-semibold text-[#FBBF24]">
                    00:57:52
                  </span>
                </div>
              </div>
            </div>

            {/* Right Runner Identity & Key Stats */}
            <div className="flex flex-col gap-5 lg:col-span-7">
              <SectionEyebrow index="01" label="Athlete Profile" />

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2ECFF] px-3 py-1 font-label text-xs font-semibold text-[#5409DA] dark:bg-[#231B3A] dark:text-[#C4B5FD]">
                  Beginner Runner
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4E6] px-3 py-1 font-label text-xs font-semibold text-[#D97706] dark:bg-[#2A1D12] dark:text-[#FBBF24]">
                  @shubhadipbhowmikdev
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-black/8 px-3 py-1 font-label text-xs text-light-on-surface-muted dark:border-white/10 dark:text-dark-on-surface-muted">
                  <MapPin className="h-3.5 w-3.5 text-[#5409DA] dark:text-[#C4B5FD]" />
                  Chandigarh, India
                </span>
              </div>

              <h2 className="font-display text-2xl font-semibold tracking-tight text-light-on-surface sm:text-3xl dark:text-white">
                Sub-60 10K Finisher at Chandigarh International Marathon
              </h2>

              <p className="font-body text-base leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Running keeps my mind sharp away from the keyboard. On November 22, 2026,
                I pinned on my very first official bib (#10783) at the 2nd Edition of the
                Chandigarh International Marathon and crossed the 10K finish line in 57 minutes
                and 52 seconds.
              </p>

              {/* 4 Metric Cards */}
              <div className="grid grid-cols-2 gap-3.5 pt-1 sm:grid-cols-4">
                {CAREER_STATS.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-black/8 bg-[#FAF9FE] p-4 dark:border-white/10 dark:bg-[#161124]"
                    >
                      <div className="flex items-center justify-between text-light-on-surface-muted dark:text-dark-on-surface-muted">
                        <span className="text-[11px] font-semibold tracking-wider uppercase">
                          {stat.label}
                        </span>
                        <Icon
                          className="h-3.5 w-3.5 text-[#5409DA] dark:text-[#C4B5FD]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-2 font-headline text-xl font-semibold text-light-on-surface tabular-nums dark:text-white">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-xs text-[#D97706] dark:text-[#FBBF24]">
                        {stat.note}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                <ActionButton
                  href={MARATHON_MITRA_URL}
                  variant="violet"
                  external
                >
                  MarathonMitra Profile
                </ActionButton>
                <ActionButton href={STORY_URL} variant="light" external>
                  Read &quot;My First 10K&quot; Story
                </ActionButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Soft Lavender Race Timeline & Achievements */}
      <section className="relative overflow-hidden border-y border-black/5 bg-[#F4F0FA] py-8 md:py-10 lg:py-[60px] dark:border-white/10 dark:bg-[#110D1D]">
        <DiagonalPattern />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col gap-2">
            <SectionEyebrow index="02" label="Race Timeline & Badges" />
            <h2 className="font-headline text-2xl font-semibold text-light-on-surface sm:text-3xl dark:text-white">
              Verified 2026 Season Log
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Race Record Card */}
            <article className="soft-card bg-white p-6 sm:p-8 lg:col-span-8 dark:bg-dark-surface-elevated">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-black/6 pb-5 dark:border-white/10">
                <div className="flex flex-col gap-1.5">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#5409DA] uppercase dark:text-[#C4B5FD]">
                    <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>2026 Race #01 · Age Category 15-30</span>
                  </div>
                  <h3 className="font-headline text-xl font-semibold text-light-on-surface sm:text-2xl dark:text-white">
                    Chandigarh International Marathon - 2nd Edition
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#D97706]" />
                      22 November 2026
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#5409DA] dark:text-[#C4B5FD]" />
                      Chandigarh, India
                    </span>
                  </div>
                </div>
                <span className="rounded-full bg-[#FFF4E6] px-3.5 py-1.5 font-label text-xs font-semibold text-[#D97706] dark:bg-[#2A1D12] dark:text-[#FBBF24]">
                  10 KM Finisher
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-light-on-surface-muted uppercase dark:text-dark-on-surface-muted">
                    Official Time
                  </p>
                  <p className="mt-1 font-headline text-lg font-semibold text-light-on-surface tabular-nums dark:text-white">
                    00:57:52
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-light-on-surface-muted uppercase dark:text-dark-on-surface-muted">
                    Average Pace
                  </p>
                  <p className="mt-1 font-headline text-lg font-semibold text-light-on-surface tabular-nums dark:text-white">
                    5:47 /km
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-light-on-surface-muted uppercase dark:text-dark-on-surface-muted">
                    Overall Rank
                  </p>
                  <p className="mt-1 font-headline text-lg font-semibold text-light-on-surface tabular-nums dark:text-white">
                    381 / 990
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-light-on-surface-muted uppercase dark:text-dark-on-surface-muted">
                    Bib Number
                  </p>
                  <p className="mt-1 font-headline text-lg font-semibold text-light-on-surface tabular-nums dark:text-white">
                    #10783
                  </p>
                </div>
              </div>
            </article>

            {/* Achievement & Member Card */}
            <aside className="soft-card flex flex-col justify-between gap-5 bg-white p-6 sm:p-7 lg:col-span-4 dark:bg-dark-surface-elevated">
              <div className="flex flex-col gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF4E6] text-[#D97706] dark:bg-[#2A1D12] dark:text-[#FBBF24]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-[#5409DA] uppercase dark:text-[#C4B5FD]">
                    Achievement Unlocked
                  </span>
                  <h3 className="mt-1 font-headline text-xl font-semibold text-light-on-surface dark:text-white">
                    First Race Badge
                  </h3>
                  <p className="mt-1 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    Completed my first official timed 10K race on 22 Nov 2026 on
                    MarathonMitra (joined Nov 14, 2026).
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-black/6 pt-4 text-xs text-light-on-surface-muted dark:border-white/10 dark:text-dark-on-surface-muted">
                <span className="inline-flex items-center gap-1.5 font-medium text-light-on-surface dark:text-white">
                  <BookOpen className="h-3.5 w-3.5 text-[#D97706]" />
                  1 Story Published
                </span>
                <span>Nov 2026</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 3: Warm Cream Paper Race Photos from R2 */}
      <section className="relative overflow-hidden bg-[#FAF7F2] py-8 md:py-10 lg:py-[60px] dark:bg-[#141118]">
        <PaperScratchOverlay />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-2">
              <SectionEyebrow index="03" label="Race Day Gallery" />
              <h2 className="font-headline text-2xl font-semibold text-light-on-surface sm:text-3xl dark:text-white">
                Chandigarh International Marathon Moments
              </h2>
              <p className="max-w-2xl font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Click any photo to view full screen. All race photos are served directly from
                Cloudflare R2 storage.
              </p>
            </div>
          </div>

          <RunnerGallery photos={RUNNER_PHOTOS} />
        </div>
      </section>

      {/* Section 4: Clean White MarathonMitra Story CTA */}
      <section className="relative overflow-hidden border-t border-black/5 bg-white py-8 md:py-10 lg:py-[60px] dark:border-white/10 dark:bg-[#0D0A16]">
        <MosaicHexOverlay />
        <div className="relative mx-auto max-w-[1000px] px-5 sm:px-8">
          <div className="soft-card flex flex-col justify-between gap-6 bg-gradient-to-br from-[#F7F4FF] via-white to-[#FFF8EE] p-7 sm:flex-row sm:items-center sm:p-10 dark:from-[#1A142D] dark:via-[#14101E] dark:to-[#1F1711]">
            <div className="max-w-xl">
              <span className="font-label text-xs font-semibold tracking-wider text-[#5409DA] uppercase dark:text-[#C4B5FD]">
                Race Story · 6 Dec 2026
              </span>
              <h2 className="mt-2 font-headline text-xl font-semibold text-light-on-surface sm:text-2xl dark:text-white">
                &ldquo;My First 10K: A Sunday to Remember&rdquo;
              </h2>
              <p className="mt-2 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                From collecting my first race bib to crossing the finish line in 57 minutes
                and 52 seconds (381st out of 990 runners) - read the full story on MarathonMitra.
              </p>
            </div>
            <div className="shrink-0">
              <ActionButton href={STORY_URL} variant="violet" external>
                Read Full Story
              </ActionButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
