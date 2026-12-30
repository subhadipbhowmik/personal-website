import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectDetailNav } from "@/components/projects/ProjectDetailNav";
import { ActionButton } from "@/components/ui/ActionButton";
import { GridPattern } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Examhunt - Case Study",
  description:
    "How Examhunt helps Madhyamik students access curated study notes, suggestions, and exam preparation tools on Android.",
  path: "/projects/examhunt",
  image: "/projects/examhunt.png",
  imageAlt: "Examhunt Android application preview",
});

export default function ExamhuntPage() {
  return (
    <main className="bg-[#FAF9FE] dark:bg-[#0D0A16]">
      {/* Centered Editorial Mobile-First Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F3EEFF] via-[#FAF7F2] to-white py-8 md:py-10 lg:py-[60px] dark:from-[#18122E] dark:via-[#141020] dark:to-[#0D0A16]">
        <GridPattern className="[mask-image:radial-gradient(650px_circle_at_50%_20%,white,transparent)]" />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/projects/"
            className="mb-8 inline-flex items-center gap-1.5 rounded-full border border-[#5409DA]/15 bg-white/90 px-4 py-1.5 font-label text-xs font-medium text-light-on-surface-muted shadow-2xs transition-colors hover:text-[#5409DA] dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="flex flex-col items-center gap-5 text-center">
            <SectionEyebrow index="02" label="Android App · July 2023 - Present" />

            <h1 className="max-w-3xl font-display text-3xl font-semibold tracking-tight text-light-on-surface sm:text-4xl lg:text-[42px] dark:text-dark-on-surface">
              Examhunt - Smart Madhyamik Exam Companion
            </h1>

            <p className="max-w-2xl font-body text-base leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              An Android learning platform delivering teacher-curated notes,
              exam suggestions, and structured revision guides directly to
              board-exam students anywhere, anytime.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <ActionButton
                href="https://examhunt.netlify.app/"
                variant="violet"
                external
              >
                Visit Landing Site
              </ActionButton>
              <ActionButton
                href="https://github.com/subhadipbhowmik/Examhunt-App/"
                variant="light"
                external
              >
                Android Repo
              </ActionButton>
            </div>
          </div>

          <div className="soft-card mt-10 overflow-hidden bg-white p-3 dark:bg-dark-surface-elevated">
            <div className="relative aspect-[16/9] overflow-hidden rounded-md bg-light-surface-secondary dark:bg-dark-surface-secondary">
              <Image
                src="/projects/examhunt.png"
                alt="Examhunt Android application showcase"
                fill
                sizes="(max-width: 1040px) 100vw, 1000px"
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Narrative Journey Blocks */}
      <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 md:py-10 lg:px-12 lg:py-[60px]">
        <div className="flex flex-col gap-6">
          {/* About & Built For */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
              <div className="mb-3">
                <SectionEyebrow label="About the Project" />
              </div>
              <h2 className="mb-2.5 font-headline text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
                Structured Revision in Your Pocket
              </h2>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Examhunt evolved from my early educational work into a dedicated
                native Android app. It organizes subject-wise notes, model
                questions, exam tips, and suggestions crafted with experienced
                teachers so students can revise efficiently on mobile devices.
              </p>
            </div>

            <div className="soft-card bg-[#F2EFFA] p-7 dark:bg-dark-surface-secondary">
              <div className="mb-3">
                <SectionEyebrow label="What I Built It For" />
              </div>
              <h2 className="mb-2.5 font-headline text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
                Class 10 (Madhyamik) Board Aspirants
              </h2>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Designed specifically for students in West Bengal preparing for
                the Madhyamik board examinations-especially those in semi-urban
                or rural areas who rely on a smartphone rather than expensive
                coaching centers.
              </p>
            </div>
          </div>

          {/* Market Gap Callout */}
          <div className="soft-card bg-gradient-to-r from-[#FFF7ED] via-[#FFFBEB] to-[#FEF2F2] p-8 dark:from-[#291E16] dark:via-[#261B1A] dark:to-[#28181D]">
            <div className="mb-3">
              <SectionEyebrow label="The Market Gap" />
            </div>
            <h2 className="mb-2.5 font-headline text-xl font-semibold text-light-on-surface dark:text-white">
              Scattered PDFs &amp; Unverified Study Channels
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-white/80">
              Students preparing for Madhyamik often waste hours hunting through
              broken links, noisy Telegram groups, and low-quality scanned PDFs
              with zero subject organization. Examhunt bridges this gap with a
              verified, structured, distraction-free mobile study hub.
            </p>
          </div>

          {/* Mission/Vision, Goals, Tech Stack */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="soft-card bg-white p-6 dark:bg-dark-surface-elevated">
              <div className="mb-3">
                <SectionEyebrow label="Mission & Vision" />
              </div>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Democratize quality exam preparation so every student has free,
                dependable access to teacher-vetted materials regardless of
                their location or financial background.
              </p>
            </div>

            <div className="soft-card bg-white p-6 dark:bg-dark-surface-elevated">
              <div className="mb-3">
                <SectionEyebrow label="What I Wanted to Achieve" />
              </div>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Build a lightweight, offline-friendly native Android experience
                with real-time Firebase content updates so new notes reach
                students immediately without forcing app reinstalls.
              </p>
            </div>

            <div className="soft-card bg-white p-6 dark:bg-dark-surface-elevated">
              <div className="mb-3">
                <SectionEyebrow label="The Result" />
              </div>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Shipped a full Kotlin &amp; Firebase Android application paired
                with a dedicated Netlify web portal, empowering students with
                curated subject guidance and exam confidence.
              </p>
            </div>
          </div>

          {/* Tech Stack Strip */}
          <div className="soft-card flex flex-col items-start justify-between gap-4 bg-white p-6 sm:flex-row sm:items-center dark:bg-dark-surface-elevated">
            <div>
              <h2 className="font-headline text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                Technology Stack
              </h2>
              <p className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Native Android architecture with real-time cloud delivery
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Kotlin", "XML", "Android Studio", "Firebase", "Netlify"].map(
                (t) => (
                  <span
                    key={t}
                    className="rounded-full bg-light-surface-secondary px-3.5 py-1.5 font-label text-xs font-medium text-light-on-surface dark:bg-dark-surface-secondary dark:text-dark-on-surface"
                  >
                    {t}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      <ProjectDetailNav currentId="examhunt" />
    </main>
  );
}
