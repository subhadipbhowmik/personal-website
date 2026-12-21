import type { Metadata } from "next";
import Image from "next/image";
import { Calendar, Flag, MapPin, Medal } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { RunnerGallery, type RunnerPhoto } from "@/components/runner/RunnerGallery";
import { ActionButton } from "@/components/ui/ActionButton";
import { DiagonalPattern } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Running & Marathons",
  description:
    "10K marathon stats, timing (00:57:52), Bib #10783, and race photos from Chandigarh International Marathon.",
  path: "/runner",
  image: "/api/media/runner/chandigarh-marathon-2026-finisher-medal.jpg",
  imageAlt: "Shubhadip Bhowmik with Chandigarh International Marathon finisher medal",
});

const MARATHON_MITRA_URL = "https://marathonmitra.com/runners/shubhadipbhowmikdev";
const STORY_URL =
  "https://marathonmitra.com/stories/my-first-10k-a-sunday-to-remember";

const RUNNER_PHOTOS: RunnerPhoto[] = [
  {
    src: "/api/media/runner/chandigarh-marathon-2026-finisher-medal.jpg",
    tag: "Finish Line",
    title: "10K Finisher Medal Portrait",
    caption:
      "Post-race portrait wearing the finisher medal and Bib #10783 after crossing in 57:52.",
  },
  {
    src: "/api/media/runner/chandigarh-marathon-2026-medal-ceremony.jpg",
    tag: "Medal",
    title: "Receiving the Finisher Medal",
    caption:
      "Receiving my first official 10K finisher medal at Chandigarh International Marathon 2026.",
  },
  {
    src: "/api/media/runner/chandigarh-marathon-2026-bib-10783.jpg",
    tag: "Bib #10783",
    title: "Official 10K Race Bib",
    caption:
      "Official Bib #10783 (Age Category 15-30, 10 KM) for 22 November 2026.",
  },
  {
    src: "/api/media/runner/chandigarh-marathon-2026-runner-wall.jpg",
    tag: "Expo",
    title: "On the Official Runners Wall",
    caption:
      "Spotting my name on the Chandigarh International Marathon 2026 runners wall during kit pickup.",
  },
];

const STATS = [
  { label: "10K Time", value: "00:57:52" },
  { label: "Avg Pace", value: "5:47 /km" },
  { label: "Rank", value: "381 / 990" },
  { label: "Bib", value: "#10783" },
];

export default function RunnerPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Running & Marathons"
        title="Running Log"
        description="Keeping track of official races, finish times, and miles in Chandigarh."
      />

      {/* Compact Profile + Single Race Summary */}
      <section className="bg-white py-8 md:py-10 lg:py-[56px] dark:bg-[#0D0A16]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            {/* Portrait */}
            <div className="md:col-span-4">
              <div className="soft-card relative aspect-square w-full overflow-hidden bg-[#F6F4FA] dark:bg-[#161124]">
                <Image
                  src="/api/media/runner/chandigarh-marathon-2026-finisher-medal.jpg"
                  alt="Shubhadip Bhowmik with Chandigarh International Marathon finisher medal"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-cover"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
                  <Medal className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                  10K · 00:57:52
                </span>
              </div>
            </div>

            {/* Key Stats & Race Card */}
            <div className="flex flex-col gap-5 md:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#F2ECFF] px-3 py-1 font-label text-xs font-semibold text-[#5409DA] dark:bg-[#231B3A] dark:text-[#C4B5FD]">
                  Beginner Runner
                </span>
                <span className="rounded-full bg-[#FFF4E6] px-3 py-1 font-label text-xs font-semibold text-[#D97706] dark:bg-[#2A1D12] dark:text-[#FBBF24]">
                  @shubhadipbhowmikdev
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  <MapPin className="h-3.5 w-3.5 text-[#5409DA] dark:text-[#C4B5FD]" />
                  Chandigarh, India
                </span>
              </div>

              {/* 4 Key Stats */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-black/8 bg-[#FAF9FE] px-4 py-3 dark:border-white/10 dark:bg-[#161124]"
                  >
                    <p className="text-[11px] font-semibold tracking-wider text-light-on-surface-muted uppercase dark:text-dark-on-surface-muted">
                      {stat.label}
                    </p>
                    <p className="mt-1 font-headline text-lg font-semibold text-light-on-surface tabular-nums dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Single Race Entry */}
              <div className="soft-card flex flex-wrap items-center justify-between gap-4 bg-[#FAF9FE] p-5 dark:bg-[#161124]">
                <div className="flex flex-col gap-1">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#5409DA] uppercase dark:text-[#C4B5FD]">
                    <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>First Official Race · 10 KM</span>
                  </div>
                  <h2 className="font-headline text-lg font-semibold text-light-on-surface dark:text-white">
                    Chandigarh International Marathon - 2nd Edition
                  </h2>
                  <p className="inline-flex items-center gap-1.5 text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    <Calendar className="h-3.5 w-3.5 text-[#D97706]" />
                    22 November 2026 · Age Category 15-30
                  </p>
                </div>
                <span className="rounded-full bg-[#FFF4E6] px-3 py-1 font-label text-xs font-semibold text-[#D97706] dark:bg-[#2A1D12] dark:text-[#FBBF24]">
                  Finisher Badge
                </span>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <ActionButton href={MARATHON_MITRA_URL} variant="violet" external>
                  MarathonMitra Profile
                </ActionButton>
                <ActionButton href={STORY_URL} variant="light" external>
                  Read First 10K Story
                </ActionButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact 4-Photo Strip */}
      <section className="relative overflow-hidden border-t border-black/5 bg-[#F4F0FA] py-8 md:py-10 lg:py-[52px] dark:border-white/10 dark:bg-[#110D1D]">
        <DiagonalPattern />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-5">
            <SectionEyebrow label="Race Photos" />
          </div>
          <RunnerGallery photos={RUNNER_PHOTOS} />
        </div>
      </section>
    </main>
  );
}
