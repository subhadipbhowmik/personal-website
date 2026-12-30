import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, GraduationCap, Target } from "lucide-react";
import { ProjectDetailNav } from "@/components/projects/ProjectDetailNav";
import { ActionButton } from "@/components/ui/ActionButton";
import { PaperScratchOverlay } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "CU Calculator - Case Study",
  description:
    "CU Calculator: a dedicated SGPA and CGPA calculator tailored for Chandigarh University grading rules.",
  path: "/projects/cu-calculator",
  image: "/projects/cucal.png",
  imageAlt: "CU Calculator preview",
});

export default function CuCalculatorPage() {
  return (
    <main className="bg-[#FAF9FE] dark:bg-[#0D0A16]">
      {/* Warm Cream-Violet Pastel Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF4E8] via-[#FAF7F2] to-[#F3EEFF] py-8 md:py-10 lg:py-[60px] dark:from-[#221914] dark:via-[#171224] dark:to-[#18122E]">
        <PaperScratchOverlay />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/projects/"
            className="mb-8 inline-flex items-center gap-1.5 rounded-full border border-[#D97706]/25 bg-white px-4 py-1.5 font-label text-xs font-medium text-light-on-surface-muted shadow-2xs transition-colors hover:text-[#5409DA] dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
              <SectionEyebrow index="06" label="Campus Utility" />

              <h1 className="font-display text-3xl font-semibold tracking-tight text-light-on-surface sm:text-4xl dark:text-dark-on-surface">
                CU Calculator - SGPA &amp; CGPA Tool for Chandigarh University
              </h1>

              <p className="font-body text-base leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                A fast, accurate academic calculator built specifically for
                Chandigarh University students to compute semester SGPA and
                cumulative CGPA without manual spreadsheet errors.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ActionButton
                  href="https://cucalculator.netlify.app/"
                  variant="dark"
                  external
                >
                  Open Calculator
                </ActionButton>
                <ActionButton
                  href="https://github.com/subhadipbhowmik/chandigarh-university-calculator"
                  variant="light"
                  external
                >
                  GitHub Repo
                </ActionButton>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="soft-card overflow-hidden bg-white p-3 dark:bg-dark-surface-elevated">
                <div className="relative aspect-video overflow-hidden rounded-md bg-light-surface-secondary dark:bg-dark-surface-secondary">
                  <Image
                    src="/projects/cucal.png"
                    alt="CU Calculator SGPA CGPA web app"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    priority
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formula / Story Flow */}
      <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 md:py-10 lg:px-12 lg:py-[60px]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="soft-card bg-white p-6 dark:bg-dark-surface-elevated">
            <div className="mb-2">
              <SectionEyebrow index="01" label="About" />
            </div>
            <h2 className="mb-2 font-headline text-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
              Credit-Weighted Precision
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Computes SGPA and CGPA instantly using Chandigarh University&apos;s
              exact grade-point scale and subject credit weights.
            </p>
          </div>

          <div className="soft-card bg-white p-6 dark:bg-dark-surface-elevated">
            <div className="mb-2">
              <SectionEyebrow index="02" label="Built For" />
            </div>
            <h2 className="mb-2 font-headline text-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
              CU Peers &amp; Classmates
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Built for fellow Chandigarh University students wanting to track
              semester performance and target CGPA before placements.
            </p>
          </div>

          <div className="soft-card bg-white p-6 dark:bg-dark-surface-elevated">
            <div className="mb-2">
              <SectionEyebrow index="03" label="Market Gap" />
            </div>
            <h2 className="mb-2 font-headline text-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
              Generic Tools Miss CU Rules
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Generic GPA calculators online often mismatched CU&apos;s
              letter-grade points or required tedious percentage conversions.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="soft-card bg-[#F2EFFA] p-7 dark:bg-dark-surface-secondary">
            <div className="mb-3">
              <SectionEyebrow label="Mission, Vision & Goals" />
            </div>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <strong>Mission &amp; Vision:</strong> Solve a real campus pain
              point with zero friction and instant mobile usability.{" "}
              <strong>What I wanted to achieve:</strong> Turn everyday student
              problems into clean web utilities using pure{" "}
              <strong>HTML5, CSS3, JavaScript, and GitHub</strong>.
            </p>
          </div>

          <div className="soft-card bg-gradient-to-br from-[#FFF7ED] to-[#F3EEFF] p-7 dark:from-[#221914] dark:to-[#1B1530]">
            <div className="mb-3">
              <SectionEyebrow label="The Result" />
            </div>
            <p className="mb-4 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-white/85">
              Shared organically across university groups and used by classmates
              every exam season-proving that small, focused tools often deliver
              the highest real-world utility.
            </p>
            <div className="flex flex-wrap gap-2">
              {["HTML5", "CSS3", "JavaScript", "Netlify"].map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 font-label text-xs font-medium text-light-on-surface dark:bg-white/10 dark:text-white"
                >
                  <GraduationCap className="h-3 w-3 text-[#D97706] dark:text-[#FBBF24]" />
                  {t}
                </span>
              ))}
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 font-label text-xs font-medium text-light-on-surface dark:bg-white/10 dark:text-white">
                <Target className="h-3 w-3 text-[#5409DA] dark:text-[#C4B5FD]" />
                Zero Dependencies
              </span>
            </div>
          </div>
        </div>
      </section>

      <ProjectDetailNav currentId="cu-calculator" />
    </main>
  );
}
