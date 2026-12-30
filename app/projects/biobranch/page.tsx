import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  Database,
  GitPullRequest,
  Server,
  Target,
} from "lucide-react";
import { ProjectDetailNav } from "@/components/projects/ProjectDetailNav";
import { ActionButton } from "@/components/ui/ActionButton";
import { MosaicHexOverlay } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "BioBranch - Case Study",
  description:
    "BioBranch: full-stack Next.js, Express, and MongoDB link-in-bio platform maintained during Hacktoberfest.",
  path: "/projects/biobranch",
  image: "/projects/biotree.png",
  imageAlt: "BioBranch social profile organizer preview",
});

export default function BioBranchPage() {
  return (
    <main className="bg-[#FAF9FE] dark:bg-[#0D0A16]">
      {/* Asymmetric Product + Link-Preview Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F3EEFF] via-[#FAF7F2] to-[#FFF4E8] py-8 md:py-10 lg:py-[60px] dark:from-[#19132E] dark:via-[#141020] dark:to-[#221914]">
        <MosaicHexOverlay />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/projects/"
            className="mb-8 inline-flex items-center gap-1.5 rounded-full border border-violet-200/70 bg-white px-4 py-1.5 font-label text-xs font-medium text-light-on-surface-muted shadow-2xs transition-colors hover:text-light-primary dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-7">
              <SectionEyebrow index="04" label="Full-Stack SaaS · Aug 2024 - Sep 2024" />

              <h1 className="font-display text-3xl font-semibold tracking-tight text-light-on-surface sm:text-4xl dark:text-dark-on-surface">
                BioBranch - Open-Source Customizable Link Hub
              </h1>

              <p className="font-body text-base leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                A full-stack link management platform allowing creators and
                developers to customize, organize, and share all their social
                profiles and important links from one clean page.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ActionButton
                  href="https://biobranch.vercel.app/"
                  variant="violet"
                  external
                >
                  Try Live App
                </ActionButton>
                <ActionButton
                  href="https://github.com/subhadipbhowmik/bio-branch"
                  variant="light"
                  external
                >
                  GitHub Repo
                </ActionButton>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="soft-card overflow-hidden bg-white p-4 dark:bg-dark-surface-elevated">
                <div className="relative aspect-video overflow-hidden rounded-md bg-light-surface-secondary dark:bg-dark-surface-secondary">
                  <Image
                    src="/projects/biotree.png"
                    alt="BioBranch customizable link tree interface"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    priority
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  {["Portfolio & Website", "GitHub Open Source", "Latest Technical Blog"].map(
                    (item) => (
                      <div
                        key={item}
                        className="flex items-center justify-between rounded-full bg-light-surface-secondary px-4 py-2 text-xs font-medium text-light-on-surface dark:bg-dark-surface-secondary dark:text-dark-on-surface"
                      >
                        <span>{item}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-light-primary dark:text-dark-primary" />
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Stack */}
      <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 md:py-10 lg:px-12 lg:py-[60px]">
        <div className="mb-6">
          <SectionEyebrow label="Full-Stack Architecture" />
          <h2 className="mt-2 font-headline text-2xl font-semibold text-light-on-surface dark:text-dark-on-surface">
            Tech Stack Breakdown
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="soft-card bg-white p-6 dark:bg-dark-surface-elevated">
            <Code2 className="mb-3 h-5 w-5 text-light-primary dark:text-dark-primary" />
            <h3 className="mb-1 font-headline text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
              Frontend Layer
            </h3>
            <p className="font-body text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Next.js, React, JavaScript, and Tailwind CSS for responsive public
              profile pages and customizable link cards.
            </p>
          </div>
          <div className="soft-card bg-white p-6 dark:bg-dark-surface-elevated">
            <Server className="mb-3 h-5 w-5 text-[#5409DA] dark:text-[#C4B5FD]" />
            <h3 className="mb-1 font-headline text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
              Backend API
            </h3>
            <p className="font-body text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Express.js REST endpoints managing user profiles, dynamic link
              ordering, authentication, and theme preferences.
            </p>
          </div>
          <div className="soft-card bg-white p-6 dark:bg-dark-surface-elevated">
            <Database className="mb-3 h-5 w-5 text-[#D97706] dark:text-[#FBBF24]" />
            <h3 className="mb-1 font-headline text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
              Database Layer
            </h3>
            <p className="font-body text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
              MongoDB document schema storing creator bios, custom handles, and
              social link collections cleanly.
            </p>
          </div>
        </div>
      </section>

      {/* Deep Dive Grid */}
      <section className="bg-[#F4F1FC] py-8 md:py-10 lg:py-[60px] dark:bg-[#130F22]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-5 sm:px-8 md:grid-cols-2 lg:px-12">
          <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
            <h2 className="mb-2 font-headline text-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
              What It&apos;s About &amp; Built For
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              BioBranch gives creators, developers, and freelancers a single
              shareable URL for their entire online footprint-instead of
              choosing just one link in social bios. It also served as a flagship
              open-source project I maintained during Hacktoberfest 2024.
            </p>
          </div>

          <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
            <h2 className="mb-2 font-headline text-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
              The Market Gap
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Proprietary link-in-bio platforms lock custom styling, themes, and
              analytics behind recurring monthly subscriptions while displaying
              their own branding. Makers wanted an open, customizable,
              self-hostable alternative they truly own.
            </p>
          </div>

          <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
            <div className="mb-3">
              <SectionEyebrow label="Mission, Vision & Goals" />
            </div>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <strong>Mission:</strong> Empower creators with free, customizable
              digital identity pages while giving new contributors hands-on
              full-stack open-source experience.{" "}
              <strong>What I wanted to achieve:</strong> Ship a complete MERN/Next
              product and mentor Hacktoberfest pull requests end-to-end.
            </p>
          </div>

          <div className="soft-card bg-gradient-to-br from-[#FFF7ED] to-[#F3EEFF] p-7 dark:from-[#221914] dark:to-[#1B1530]">
            <div className="mb-3">
              <SectionEyebrow label="The Result" />
            </div>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-white/85">
              Launched live on Vercel and welcomed open-source contributors
              during Hacktoberfest 2024-reviewing PRs, improving UI components,
              and delivering a smooth full-stack link organizer.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium text-[#5409DA] dark:text-[#C4B5FD]">
              <span className="inline-flex items-center gap-1">
                <GitPullRequest className="h-3.5 w-3.5" /> Hacktoberfest Maintainer
              </span>
              <span className="inline-flex items-center gap-1">
                <Target className="h-3.5 w-3.5" /> Full-Stack MERN + Next.js
              </span>
            </div>
          </div>
        </div>
      </section>

      <ProjectDetailNav currentId="biobranch" />
    </main>
  );
}
