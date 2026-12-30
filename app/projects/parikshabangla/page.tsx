import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpenCheck, Bot, CheckCircle2, FileCheck2, MapPin, Sparkles, Target } from "lucide-react";
import { ProjectDetailNav } from "@/components/projects/ProjectDetailNav";
import { ActionButton } from "@/components/ui/ActionButton";
import { DotPattern, GridPattern } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "ParikshaBangla - Case Study",
  description:
    "ParikshaBangla: bilingual West Bengal competitive exam mock platform with printable A4 OMR, CBT mode, All-Bengal ranks, and 24/7 AI Mastermoshai.",
  path: "/projects/parikshabangla",
  image: "/projects/parikshabangla-og.png",
  imageAlt: "ParikshaBangla mock exam platform preview",
});

const EXAM_TRACKS = [
  {
    group: "WBPSC State Exams",
    count: "5 Exams",
    list: "WBPSC Clerkship, Food SI, WBCS Executive Prelims, WBPRMS Panchayat, Miscellaneous Services",
  },
  {
    group: "Police & Uniform",
    count: "6 Exams",
    list: "WB Police Constable, Kolkata Police Constable, WBP & KP Sub-Inspector, SSC GD CBT, Jail Warder",
  },
  {
    group: "Teaching (TET)",
    count: "2 Exams",
    list: "WB Primary TET (Classes I-V), WB Upper Primary TET (Classes VI-VIII)",
  },
  {
    group: "Entrance & Healthcare",
    count: "4 Exams",
    list: "WB ANM & GNM Nursing, JENPAS UG, WB JECA (MCA), JEXPO Polytechnic",
  },
];

export default function ParikshaBanglaPage() {
  return (
    <main className="bg-[#FAF9FE] dark:bg-[#0D0A16]">
      {/* EdTech Exam Portal Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F4EFFC] via-[#FAF7F2] to-[#FFF4E8] py-8 md:py-10 lg:py-[60px] dark:from-[#17122B] dark:via-[#141020] dark:to-[#1E1614]">
        <DotPattern className="[mask-image:radial-gradient(620px_circle_at_80%_20%,white,transparent)]" />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/projects/"
            className="mb-8 inline-flex items-center gap-1.5 rounded-full border border-[#5409DA]/15 bg-white px-4 py-1.5 font-label text-xs font-medium text-light-on-surface-muted shadow-2xs transition-colors hover:text-[#5409DA] dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
              <SectionEyebrow index="08" label="EdTech & AI · 2026 - Present" tone="amber" />

              <h1 className="font-display text-3xl font-semibold tracking-tight text-light-on-surface sm:text-4xl dark:text-white">
                ParikshaBangla - Bilingual WB Exam Mock &amp; OMR Portal
              </h1>

              <p className="font-body text-base leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                A comprehensive bilingual Bengali and English exam preparation
                platform aligned with official West Bengal commission blueprints
                for WB Police, WBPSC Clerkship, Food SI, WBCS, Primary TET,
                and state entrance tests.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ActionButton
                  href="https://parikshabangla.in/"
                  variant="violet"
                  external
                >
                  Visit ParikshaBangla
                </ActionButton>
                <span className="rounded-full border border-[#D97706]/25 bg-[#FFF4E6] px-4 py-2 font-label text-xs font-medium text-[#B45309] dark:border-[#FBBF24]/25 dark:bg-[#2A1F14] dark:text-[#FBBF24]">
                  Private Repository
                </span>
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
              <div className="soft-card overflow-hidden bg-white p-4 dark:bg-dark-surface-elevated">
                <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-[#0D1326]">
                  <Image
                    src="/projects/parikshabangla-og.png"
                    alt="ParikshaBangla - Authentic CBT and Printable OMR Exam Portal"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    priority
                    className="object-cover"
                  />
                </div>

                {/* Live Feature Strip */}
                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  <div className="rounded-md bg-[#F6F4FA] px-3 py-2.5 text-center dark:bg-white/5">
                    <p className="font-headline text-lg font-bold text-[#5409DA] dark:text-[#C4B5FD]">
                      17
                    </p>
                    <p className="font-label text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      State Exams
                    </p>
                  </div>
                  <div className="rounded-md bg-[#FFF4E6] px-3 py-2.5 text-center dark:bg-[#2A1F14]">
                    <p className="font-headline text-lg font-bold text-[#B45309] dark:text-[#FBBF24]">
                      23
                    </p>
                    <p className="font-label text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      District Ranks
                    </p>
                  </div>
                  <div className="rounded-md bg-[#F6F4FA] px-3 py-2.5 text-center dark:bg-white/5">
                    <p className="font-headline text-lg font-bold text-[#5409DA] dark:text-[#C4B5FD]">
                      24/7
                    </p>
                    <p className="font-label text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      AI Mastermoshai
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exam Tracks Directory */}
      <section className="bg-white py-8 md:py-10 lg:py-[60px] dark:bg-[#110D1D]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col gap-2">
            <SectionEyebrow label="Platform Coverage" tone="violet" />
            <h2 className="font-headline text-2xl font-semibold text-light-on-surface sm:text-3xl dark:text-white">
              What ParikshaBangla Delivers Across West Bengal
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {EXAM_TRACKS.map((track, idx) => {
              const isAmber = idx % 2 === 1;
              return (
                <div
                  key={track.group}
                  className="soft-card bg-[#FAF9FE] p-6 dark:bg-dark-surface-elevated"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <h3 className="font-headline text-lg font-semibold text-light-on-surface dark:text-white">
                      {track.group}
                    </h3>
                    <span
                      className={`rounded-md px-2.5 py-0.5 font-label text-xs font-semibold ${
                        isAmber
                          ? "bg-[#FFF4E6] text-[#B45309] dark:bg-[#2A1F14] dark:text-[#FBBF24]"
                          : "bg-[#F2ECFF] text-[#5409DA] dark:bg-[#22193D] dark:text-[#C4B5FD]"
                      }`}
                    >
                      {track.count}
                    </span>
                  </div>
                  <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {track.list}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Study Breakdown */}
      <section className="relative overflow-hidden bg-[#FAF7F2] py-8 md:py-10 lg:py-[60px] dark:bg-[#0D0A16]">
        <GridPattern className="opacity-60" />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* About, Built For & Market Gap */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
                <span className="font-label text-xs font-semibold uppercase tracking-wider text-[#5409DA] dark:text-[#C4B5FD]">
                  01 · What It Is &amp; Who It Was Built For
                </span>
                <h2 className="mt-2 font-headline text-xl font-semibold text-light-on-surface dark:text-white">
                  Built for Serious West Bengal Exam Aspirants
                </h2>
                <p className="mt-3 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  ParikshaBangla serves lakhs of students preparing across 23
                  districts of West Bengal for state-level recruitment and
                  entrance tests. Instead of generic national quiz templates,
                  every test mirrors official negative marking (-0.25 or -0.33),
                  printable A4 OMR bubbling workflows, TCS iON-style CBT exams,
                  and natural Shuddho Bangla explanations powered by AI
                  Mastermoshai.
                </p>
              </div>

              <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
                <span className="font-label text-xs font-semibold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">
                  02 · The Market Gap
                </span>
                <h2 className="mt-2 font-headline text-xl font-semibold text-light-on-surface dark:text-white">
                  Beyond Broken Google-Translated Question Banks
                </h2>
                <p className="mt-3 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  Most national mock platforms overlook West Bengal state exams or
                  rely on robotic machine translations of Bengali questions,
                  while offline aspirants rarely get real printable A4 OMR sheet
                  practice paired with district-wise cohort percentiles.
                  ParikshaBangla bridges offline OMR rigor with instant digital
                  evaluation and natural Bengali doubt resolution.
                </p>
              </div>
            </div>

            {/* Tech Stack, Mission, Goals & Results */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
                <div className="mb-3 flex items-center gap-2 text-[#5409DA] dark:text-[#C4B5FD]">
                  <Target className="h-4 w-4" aria-hidden="true" />
                  <span className="font-label text-xs font-semibold uppercase tracking-wider">
                    03 · Mission &amp; Vision
                  </span>
                </div>
                <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  Empower every aspirant from Kolkata to Cooch Behar with
                  commission-accurate mocks, printable OMR training, and an AI
                  mentor that explains difficult math and grammar concepts
                  clearly at any hour.
                </p>
              </div>

              <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
                <span className="font-label text-xs font-semibold uppercase tracking-wider text-[#5409DA] dark:text-[#C4B5FD]">
                  04 · Tech Stack &amp; Core Pillars
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    "Next.js",
                    "TypeScript",
                    "Tailwind CSS",
                    "Cloudflare Workers",
                    "AI Mastermoshai",
                    "Bilingual UI",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[#F6F4FA] px-3 py-1 font-label text-xs font-medium text-light-on-surface dark:bg-dark-surface-secondary dark:text-dark-on-surface"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <ul className="mt-4 flex flex-col gap-2.5 text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  <li className="flex items-start gap-2">
                    <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5409DA] dark:text-[#C4B5FD]" />
                    <span>Dual printable A4 OMR &amp; CBT simulation engine</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706] dark:text-[#FBBF24]" />
                    <span>23-district All-Bengal percentile benchmarking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Bot className="mt-0.5 h-4 w-4 shrink-0 text-[#5409DA] dark:text-[#C4B5FD]" />
                    <span>24/7 Shuddho Bangla AI doubt-solving tutor</span>
                  </li>
                </ul>
              </div>

              <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
                <div className="mb-3 flex items-center gap-2 text-[#B45309] dark:text-[#FBBF24]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span className="font-label text-xs font-semibold uppercase tracking-wider">
                    05 · Results &amp; Impact
                  </span>
                </div>
                <ul className="flex flex-col gap-2 text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706] dark:text-[#FBBF24]" />
                    <span>17 complete exam tracks launched live in production</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <BookOpenCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#5409DA] dark:text-[#C4B5FD]" />
                    <span>Adopted by thousands of WBPSC, WBP, and TET students</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProjectDetailNav currentId="parikshabangla" />
    </main>
  );
}
