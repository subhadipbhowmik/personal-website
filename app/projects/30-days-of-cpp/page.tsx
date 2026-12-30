import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Target } from "lucide-react";
import { ProjectDetailNav } from "@/components/projects/ProjectDetailNav";
import { ActionButton } from "@/components/ui/ActionButton";
import { DiagonalPattern } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "30-Days-Of-CPP - Case Study",
  description:
    "30-Days-Of-CPP: an open-source 30-day step-by-step challenge to master C++ programming, led during GirlScript Summer of Code.",
  path: "/projects/30-days-of-cpp",
  image: "/projects/30daysofcpp.png",
  imageAlt: "30-Days-Of-CPP challenge banner",
});

export default function ThirtyDaysOfCppPage() {
  return (
    <main className="bg-[#FAF9FE] dark:bg-[#0D0A16]">
      {/* Open-Source Roadmap Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF4ED] via-[#F9F6FF] to-[#EEF5FF] py-8 md:py-10 lg:py-[60px] dark:from-[#261614] dark:via-[#141022] dark:to-[#0D0A16]">
        <DiagonalPattern className="opacity-65" />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/projects/"
            className="mb-8 inline-flex items-center gap-1.5 rounded-full border border-orange-200/80 bg-white px-4 py-1.5 font-label text-xs font-medium text-light-on-surface-muted shadow-2xs transition-colors hover:text-light-primary dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
              <SectionEyebrow index="07" label="Open Source Challenge · GSSoC '24" />

              <h1 className="font-display text-3xl font-semibold tracking-tight text-light-on-surface sm:text-4xl dark:text-dark-on-surface">
                30-Days-Of-CPP - Master C++ in One Focused Month
              </h1>

              <p className="font-body text-base leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                A community-driven 30-day structured curriculum and React web
                companion helping learners master C++ from syntax basics to STL
                and problem solving-and led as a GSSoC &apos;24 Project Admin.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ActionButton
                  href="https://subhadipbhowmik.github.io/30-Days-Of-CPP/"
                  variant="violet"
                  external
                >
                  Start Challenge
                </ActionButton>
                <ActionButton
                  href="https://github.com/subhadipbhowmik/30-Days-Of-CPP/"
                  variant="light"
                  external
                >
                  GitHub Repository
                </ActionButton>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="soft-card overflow-hidden bg-white p-3 dark:bg-dark-surface-elevated">
                <div className="relative aspect-video overflow-hidden rounded-md bg-light-surface-secondary dark:bg-dark-surface-secondary">
                  <Image
                    src="/projects/30daysofcpp.png"
                    alt="30 Days Of CPP open source challenge"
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

      {/* 4-Phase Roadmap */}
      <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 md:py-10 lg:px-12 lg:py-[60px]">
        <div className="mb-6">
          <SectionEyebrow label="30-Day Curriculum" />
          <h2 className="mt-2 font-headline text-2xl font-semibold text-light-on-surface dark:text-dark-on-surface">
            Structured Four-Week Progression
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              phase: "Days 01-07",
              title: "C++ Foundations",
              desc: "Syntax, variables, loops, functions, arrays, and memory basics.",
            },
            {
              phase: "Days 08-15",
              title: "Pointers & OOP",
              desc: "References, classes, inheritance, polymorphism, and encapsulation.",
            },
            {
              phase: "Days 16-23",
              title: "Standard Template Library",
              desc: "Vectors, maps, sets, stacks, queues, and algorithmic iterators.",
            },
            {
              phase: "Days 24-30",
              title: "DSA & Practice",
              desc: "Recursion, sorting, searching, and real interview-style problems.",
            },
          ].map((week) => (
            <div
              key={week.phase}
              className="soft-card bg-white p-6 dark:bg-dark-surface-elevated"
            >
              <span className="inline-flex rounded-full bg-orange-50 px-3 py-0.5 font-label text-[11px] font-semibold text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
                {week.phase}
              </span>
              <h3 className="mt-3 mb-1.5 font-headline text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                {week.title}
              </h3>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {week.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Case Study Breakdown */}
      <section className="bg-[#F4F1FC] py-8 md:py-10 lg:py-[60px] dark:bg-[#130F22]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-5 sm:px-8 md:grid-cols-2 lg:px-12">
          <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
            <div className="mb-3">
              <SectionEyebrow label="About & Built For" />
            </div>
            <h2 className="mb-2 font-headline text-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
              Consistency-Driven Learning for C++ Beginners
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Built for computer science students and first-time open-source
              contributors who want a daily, bite-sized habit to build strong
              C++ confidence in 30 days without feeling overwhelmed.
            </p>
          </div>

          <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
            <div className="mb-3">
              <SectionEyebrow label="The Market Gap" />
            </div>
            <h2 className="mb-2 font-headline text-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
              Unstructured Playlists &amp; Drop-Off Rates
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              New learners often start 40-hour video courses and quit by week
              two due to no daily pacing, missing code examples, and zero
              community accountability. A day-by-day Markdown + React challenge
              keeps momentum high.
            </p>
          </div>

          <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
            <div className="mb-3">
              <SectionEyebrow label="Mission, Vision & Goals" />
            </div>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <strong>Mission &amp; Vision:</strong> Turn C++ learning into an
              approachable open-source community journey.{" "}
              <strong>What I wanted to achieve:</strong> Lead global
              contributors during GirlScript Summer of Code, review code cleanly,
              and combine React documentation with Markdown + C++ examples.
            </p>
          </div>

          <div className="soft-card bg-gradient-to-br from-[#FFF7ED] to-[#F3EEFF] p-7 dark:from-[#221914] dark:to-[#1B1530]">
            <div className="mb-3">
              <SectionEyebrow label="Tech Stack & Result" />
            </div>
            <p className="mb-4 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-white/85">
              Built with <strong>React, Markdown, C++, HTML, CSS, and JS</strong>.
              Selected as a GirlScript Summer of Code (GSSoC &apos;24) project
              where I served as Project Admin, collaborating with contributors
              across India and globally.
            </p>
            <div className="flex flex-wrap gap-2">
              {["C++", "React", "Markdown", "HTML/CSS/JS", "GSSoC '24"].map(
                (t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 font-label text-xs font-medium text-light-on-surface dark:bg-white/10 dark:text-white"
                  >
                    <Target className="h-3 w-3 text-[#5409DA] dark:text-[#C4B5FD]" />
                    {t}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      <ProjectDetailNav currentId="30-days-of-cpp" />
    </main>
  );
}
