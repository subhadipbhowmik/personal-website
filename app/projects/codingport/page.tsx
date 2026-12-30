import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Target,
} from "lucide-react";
import { ProjectDetailNav } from "@/components/projects/ProjectDetailNav";
import { ActionButton } from "@/components/ui/ActionButton";
import { DiagonalPattern } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Codingport - Case Study",
  description:
    "Codingport: a free developer learning hub for Java, C, C++, JavaScript, LeetCode solutions, and campus placement preparation.",
  path: "/projects/codingport",
  image: "/projects/codingport-banner.png",
  imageAlt: "Codingport learning platform banner",
});

export default function CodingportPage() {
  return (
    <main className="bg-[#FAF9FE] dark:bg-[#0D0A16]">
      {/* Editorial Magazine Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F2ECFF] via-[#FAF7F2] to-[#FFF4E8] py-8 md:py-10 lg:py-[60px] dark:from-[#17122B] dark:via-[#130F1D] dark:to-[#221916]">
        <DiagonalPattern className="opacity-60" />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/projects/"
            className="mb-8 inline-flex items-center gap-1.5 rounded-full border border-violet-200/70 bg-white px-4 py-1.5 font-label text-xs font-medium text-light-on-surface-muted shadow-2xs transition-colors hover:text-light-primary dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="soft-card grid grid-cols-1 items-center gap-6 overflow-hidden bg-white p-5 sm:p-10 lg:grid-cols-12 lg:gap-8 dark:bg-dark-surface-elevated">
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
              <SectionEyebrow index="03" label="EdTech Platform" />
              <h1 className="font-display text-3xl font-semibold tracking-tight text-light-on-surface sm:text-4xl dark:text-dark-on-surface">
                Codingport - Free Programming &amp; Placement Prep Hub
              </h1>
              <p className="font-body text-base leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                A structured web learning portal covering Java, C, C++, and
                JavaScript fundamentals alongside LeetCode walkthroughs,
                placement guidance, and internship alerts.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ActionButton
                  href="https://codingport.in/"
                  variant="violet"
                  external
                >
                  Visit Codingport.in
                </ActionButton>
                <span className="rounded-full bg-light-surface-secondary px-4 py-2 font-label text-xs font-medium text-light-on-surface-muted dark:bg-dark-surface-secondary dark:text-dark-on-surface-muted">
                  April 2023 - March 2024
                </span>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="relative aspect-video overflow-hidden rounded-md bg-light-surface-secondary dark:bg-dark-surface-secondary">
                <Image
                  src="/projects/codingport-banner.png"
                  alt="Codingport developer learning platform"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Pillar Cards */}
      <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 md:py-10 lg:px-12 lg:py-[60px]">
        <div className="mb-8 flex flex-col gap-2">
          <SectionEyebrow label="Core Learning Tracks" />
          <h2 className="font-headline text-2xl font-semibold text-light-on-surface dark:text-dark-on-surface">
            What Codingport Covers
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Core Languages",
              desc: "Step-by-step tutorials for C, C++, Java, and JavaScript tailored for beginners.",
            },
            {
              title: "LeetCode Solutions",
              desc: "Clean problem breakdowns with clear logic explanations and complexity notes.",
            },
            {
              title: "Campus Prep",
              desc: "Interview questions, CS fundamentals, and placement preparation roadmaps.",
            },
            {
              title: "Internship Alerts",
              desc: "Timely updates on tech internships and entry-level developer opportunities.",
            },
          ].map((track) => (
            <div
              key={track.title}
              className="soft-card bg-white p-6 dark:bg-dark-surface-elevated"
            >
              <BookOpen
                className="mb-3 h-5 w-5 text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              />
              <h3 className="mb-1.5 font-headline text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                {track.title}
              </h3>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {track.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Case Study Matrix */}
      <section className="bg-[#F4F1FC] py-8 md:py-10 lg:py-[60px] dark:bg-[#130F22]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-5 sm:px-8 md:grid-cols-2 lg:px-12">
          <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
            <div className="mb-3">
              <SectionEyebrow label="About & Built For" />
            </div>
            <h2 className="mb-2 font-headline text-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
              Built for University Coders &amp; Self-Taught Beginners
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Codingport was created during my BCA journey for college students
              who needed beginner-friendly explanations of programming concepts
              combined with practical placement guidance and internship updates
              in one free portal.
            </p>
          </div>

          <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
            <div className="mb-3">
              <SectionEyebrow label="The Market Gap" />
            </div>
            <h2 className="mb-2 font-headline text-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
              Paywalled Courses &amp; Overwhelming Docs
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Many coding portals either gate basic DSA/language tracks behind
              expensive subscriptions or bury beginners under dense reference
              pages. Students lacked a relatable, plain-English hub linking
              fundamentals directly to campus interviews.
            </p>
          </div>

          <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
            <div className="mb-3">
              <SectionEyebrow label="Mission, Vision & Goals" />
            </div>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <strong>Mission &amp; Vision:</strong> Make quality coding
              education free and search-discoverable for every student.{" "}
              <strong>What I wanted to achieve:</strong> Master technical SEO,
              fast static web publishing, and clear developer education writing.
            </p>
          </div>

          <div className="soft-card bg-gradient-to-br from-[#FFF7ED] to-[#F3EEFF] p-7 dark:from-[#221914] dark:to-[#1B1530]">
            <div className="mb-3">
              <SectionEyebrow label="Tech Stack & Result" />
            </div>
            <p className="mb-4 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-white/85">
              Built with <strong>HTML, CSS, JavaScript, and SEO</strong>{" "}
              best practices-resulting in strong organic search visibility,
              consistent student traffic, and the foundation that later led to
              my technical writing at freeCodeCamp.
            </p>
            <div className="flex flex-wrap gap-2">
              {["HTML", "CSS", "JavaScript", "Technical SEO"].map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 font-label text-xs font-medium text-light-on-surface dark:bg-white/10 dark:text-white"
                >
                  <Target className="h-3 w-3 text-[#D97706] dark:text-[#FBBF24]" />
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProjectDetailNav currentId="codingport" />
    </main>
  );
}
