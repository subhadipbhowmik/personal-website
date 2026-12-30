import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { ProjectDetailNav } from "@/components/projects/ProjectDetailNav";
import { ActionButton } from "@/components/ui/ActionButton";
import { GridPattern, MosaicHexOverlay } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "OmniTools - Case Study",
  description:
    "How OmniTools was built as an all-in-one writing, SEO, and developer productivity suite - covering architecture, market gap, mission, and results.",
  path: "/projects/omnitools",
  image: "/projects/optiseo.png",
  imageAlt: "OmniTools web application preview",
});

export default function OmniToolsPage() {
  return (
    <main className="bg-[#FAF9FE] dark:bg-[#0D0A16]">
      {/* Bento Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F3EEFF] via-[#FAF7F2] to-[#FFF4E8] py-8 md:py-10 lg:py-[60px] dark:from-[#18122E] dark:via-[#120E21] dark:to-[#1E1512]">
        <MosaicHexOverlay />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/projects/"
            className="mb-8 inline-flex items-center gap-1.5 rounded-full border border-violet-200/70 bg-white/90 px-4 py-1.5 font-label text-xs font-medium text-light-on-surface-muted shadow-2xs transition-colors hover:text-light-primary dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted dark:hover:text-dark-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <SectionEyebrow index="01" label="Case Study · Dec 2024 - Present" />
              </div>

              <h1 className="font-display text-3xl font-semibold tracking-tight text-light-on-surface sm:text-4xl lg:text-[42px] dark:text-dark-on-surface">
                OmniTools - All-in-One Digital Productivity Suite
              </h1>

              <p className="font-body text-base leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                A unified web toolkit bringing together writing utilities, SEO
                analyzers, and profile fetchers in a fast, zero-clutter interface
                accessible from any browser.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ActionButton
                  href="https://omnitools.vercel.app/"
                  variant="violet"
                  external
                >
                  Visit Live App
                </ActionButton>
                <ActionButton
                  href="https://github.com/subhadipbhowmik/omni-tools/"
                  variant="light"
                  external
                >
                  Source Code
                </ActionButton>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="soft-card overflow-hidden bg-white p-3 dark:bg-dark-surface-elevated">
                <div className="relative aspect-video overflow-hidden rounded-md bg-light-surface-secondary dark:bg-dark-surface-secondary">
                  <Image
                    src="/projects/optiseo.png"
                    alt="OmniTools application preview"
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

      {/* Bento Overview + Tech Stack + Built For */}
      <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 md:py-10 lg:px-12 lg:py-[60px]">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="soft-card min-w-0 bg-white p-6 sm:p-7 lg:col-span-7 dark:bg-dark-surface-elevated">
            <div className="mb-3">
              <SectionEyebrow label="What the Project Is About" />
            </div>
            <h2 className="mb-3 font-headline text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
              One Workspace Instead of Fifteen Browser Tabs
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Everyday digital work-checking word counts, formatting text,
              auditing meta tags for SEO, or quickly inspecting public social
              and developer profiles-usually forces users onto ad-heavy,
              single-purpose websites. OmniTools consolidates these essential
              workflows into a single responsive React application where every
              utility feels instant and cohesive.
            </p>
          </div>

          <div className="soft-card min-w-0 bg-gradient-to-br from-[#F3EEFF] to-[#FFF7ED] p-6 sm:p-7 lg:col-span-5 dark:from-[#1B1530] dark:to-[#221914]">
            <div className="mb-3">
              <SectionEyebrow label="What I Built It For" />
            </div>
            <h2 className="mb-3 font-headline text-xl font-semibold text-light-on-surface dark:text-white">
              Writers, Creators &amp; Indie Builders
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-white/80">
              Built for bloggers, SEO beginners, students, and frontend
              developers who want quick, login-free tools to optimize content
              and inspect site metadata without friction.
            </p>
          </div>
        </div>
      </section>

      {/* Market Gap vs Mission & Vision */}
      <section className="relative overflow-hidden bg-[#F4F1FC] py-8 md:py-10 lg:py-[60px] dark:bg-[#130F22]">
        <GridPattern className="[mask-image:linear-gradient(to_bottom,transparent,white_15%,white_85%,transparent)]" />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="soft-card min-w-0 bg-white p-6 sm:p-7 md:col-span-6 dark:bg-dark-surface-elevated">
              <div className="mb-3">
                <SectionEyebrow label="The Market Gap" />
              </div>
              <h2 className="mb-3 font-headline text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
                Cluttered, Ad-Ridden Utility Sites
              </h2>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Most free online SEO and writing micro-tools suffer from dated
                UIs, intrusive pop-up ads, slow page reloads for every small
                action, and paywalls for basic analytics. Users lacked a clean,
                modern, client-first hub that respected their time.
              </p>
            </div>

            <div className="soft-card min-w-0 bg-white p-6 sm:p-7 md:col-span-6 dark:bg-dark-surface-elevated">
              <div className="mb-3">
                <SectionEyebrow label="Mission & Vision" />
              </div>
              <h2 className="mb-3 font-headline text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
                Fast, Accessible Productivity for Everyone
              </h2>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                <strong>Mission:</strong> Deliver instant, zero-signup digital
                tools in a crisp, distraction-free UI.{" "}
                <strong>Vision:</strong> Grow OmniTools into a modular
                community-supported suite where new micro-tools can be plugged in
                effortlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack + Goals + Results */}
      <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 md:py-10 lg:px-12 lg:py-[60px]">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Tech Stack */}
          <div className="soft-card min-w-0 bg-white p-6 sm:p-7 lg:col-span-4 dark:bg-dark-surface-elevated">
            <h2 className="mb-4 font-headline text-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
              Tech Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Tailwind CSS", "Vercel"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-accent-soft px-3.5 py-1.5 font-label text-xs font-medium text-light-primary dark:bg-white/10 dark:text-dark-primary"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
            <p className="mt-4 font-body text-xs leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Componentized React architecture with Tailwind CSS utility styling
              for rapid tool iteration and instant client-side feedback.
            </p>
          </div>

          {/* Goals */}
          <div className="soft-card min-w-0 bg-white p-6 sm:p-7 lg:col-span-4 dark:bg-dark-surface-elevated">
            <div className="mb-3">
              <SectionEyebrow label="What I Wanted to Achieve" />
            </div>
            <ul className="flex flex-col gap-2.5 font-body text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-light-primary dark:text-dark-primary" />
                <span>Unify multiple daily utilities under one clean UI.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-light-primary dark:text-dark-primary" />
                <span>Keep tool interactions instant with zero account gates.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-light-primary dark:text-dark-primary" />
                <span>Practice modular React state &amp; SEO-friendly design.</span>
              </li>
            </ul>
          </div>

          {/* Result */}
          <div className="soft-card min-w-0 bg-gradient-to-br from-[#FFF7ED] to-[#F3EEFF] p-6 sm:p-7 lg:col-span-4 dark:from-[#221914] dark:to-[#1B1530]">
            <div className="mb-3">
              <SectionEyebrow label="The Result" />
            </div>
            <h2 className="mb-2 font-headline text-lg font-semibold text-light-on-surface dark:text-white">
              Live Open-Source Toolkit
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-white/80">
              Deployed on Vercel as a fast, responsive web app with clean
              open-source code on GitHub, actively used as my go-to personal
              suite for content checks, SEO analysis, and quick profile lookups.
            </p>
          </div>
        </div>
      </section>

      <ProjectDetailNav currentId="omnitools" />
    </main>
  );
}
