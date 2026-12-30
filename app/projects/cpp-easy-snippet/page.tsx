import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Target } from "lucide-react";
import { ProjectDetailNav } from "@/components/projects/ProjectDetailNav";
import { ActionButton } from "@/components/ui/ActionButton";
import { GridPattern } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "CPP Easy Snippet - Case Study",
  description:
    "CPP Easy Snippet: a Visual Studio Code extension for instant C++ boilerplate and competitive programming templates.",
  path: "/projects/cpp-easy-snippet",
  image: "/projects/cpp-easy-snippet.png",
  imageAlt: "CPP Easy Snippet VS Code extension banner",
});

export default function CppEasySnippetPage() {
  return (
    <main className="bg-[#FAF9FE] dark:bg-[#0D0A16]">
      {/* Developer Tooling IDE-Inspired Light Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F3EEFF] via-[#FAF7F2] to-white py-8 md:py-10 lg:py-[60px] dark:from-[#18122E] dark:via-[#141020] dark:to-[#0D0A16]">
        <GridPattern className="[mask-image:radial-gradient(600px_circle_at_25%_30%,white,transparent)]" />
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
              <SectionEyebrow index="05" label="VS Code Extension · Jan 2025 - Present" />

              <h1 className="font-display text-3xl font-semibold tracking-tight text-light-on-surface sm:text-4xl dark:text-dark-on-surface">
                CPP Easy Snippet - Instant C++ Boilerplate for VS Code
              </h1>

              <p className="font-body text-base leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                A lightweight Visual Studio Code extension published on the VS
                Marketplace that generates clean C++ boilerplate, fast I/O
                setups, and DSA templates in a single keystroke.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ActionButton
                  href="https://marketplace.visualstudio.com/items?itemName=ShubhadipBhowmik.cpp-easy-snippet"
                  variant="violet"
                  external
                >
                  VS Marketplace
                </ActionButton>
                <ActionButton
                  href="https://github.com/subhadipbhowmik/CPP-Easy-Snippet"
                  variant="light"
                  external
                >
                  Extension Source
                </ActionButton>
              </div>
            </div>

            {/* Light IDE Code Card + Banner */}
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
              <div className="soft-card overflow-hidden bg-white p-4 dark:bg-dark-surface-elevated">
                <div className="relative aspect-video overflow-hidden rounded-md bg-light-surface-secondary dark:bg-dark-surface-secondary">
                  <Image
                    src="/projects/cpp-easy-snippet.png"
                    alt="CPP Easy Snippet extension banner"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    priority
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 overflow-x-auto rounded-md bg-[#F6F4FA] p-4 font-mono text-xs leading-relaxed text-light-on-surface dark:bg-dark-surface-secondary dark:text-dark-on-surface">
                  <div className="mb-2 flex items-center justify-between text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    <span>main.cpp - Trigger: !cpp</span>
                    <span className="rounded-md bg-white px-2.5 py-0.5 text-[#5409DA] dark:bg-white/10 dark:text-[#C4B5FD]">
                      Tab ⇥
                    </span>
                  </div>
                  <code>
                    #include &lt;bits/stdc++.h&gt;
                    <br />
                    using namespace std;
                    <br />
                    int main() &#123; ios::sync_with_stdio(false); cin.tie(nullptr); return 0; &#125;
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Sections */}
      <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 md:py-10 lg:px-12 lg:py-[60px]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
            <div className="mb-3">
              <SectionEyebrow label="What the Project Is About" />
            </div>
            <h2 className="mb-2 font-headline text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
              Eliminating Repetitive C++ Setup Friction
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              CPP Easy Snippet automates the boilerplate every C++ developer
              writes dozens of times a week-headers, fast I/O, class templates,
              and common competitive programming macros-inside VS Code.
            </p>
          </div>

          <div className="soft-card bg-[#F2EFFA] p-7 dark:bg-dark-surface-secondary">
            <div className="mb-3">
              <SectionEyebrow label="What I Built It For" />
            </div>
            <h2 className="mb-2 font-headline text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
              Competitive Programmers &amp; CS Students
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Created for university students practicing DSA on LeetCode/Codeforces
              locally and beginners learning C++ in VS Code who want fast,
              error-free starter code.
            </p>
          </div>

          <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
            <div className="mb-3">
              <SectionEyebrow label="The Market Gap" />
            </div>
            <h2 className="mb-2 font-headline text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
              Heavy Extension Packs vs. Manual JSON Snippets
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Beginners either struggled to configure custom VS Code snippet JSON
              files manually or installed bloated C++ packs that slowed down
              their editor. There was room for an ultra-lightweight, plug-and-play
              snippet extension.
            </p>
          </div>

          <div className="soft-card bg-white p-7 dark:bg-dark-surface-elevated">
            <div className="mb-3">
              <SectionEyebrow label="Mission, Vision & Goals" />
            </div>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <strong>Mission &amp; Vision:</strong> Help developers stay in
              flow while solving algorithms instead of typing boilerplate.{" "}
              <strong>What I wanted to achieve:</strong> Learn VS Code extension
              manifest design, packaging with `vsce`, and publishing on the
              official Visual Studio Marketplace.
            </p>
          </div>
        </div>

        {/* Bottom Result + Tech Stack Banner */}
        <div className="soft-card mt-6 grid grid-cols-1 items-center gap-6 bg-gradient-to-r from-[#FFF7ED] via-[#FAF7F2] to-[#F3EEFF] p-6 sm:p-8 lg:grid-cols-12 dark:from-[#221914] dark:via-[#171226] dark:to-[#1B1530]">
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-2">
              <SectionEyebrow label="The Result & Impact" />
            </div>
            <h2 className="mb-2 font-headline text-xl font-semibold text-light-on-surface dark:text-white">
              Published on Visual Studio Marketplace
            </h2>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-white/80">
              Successfully published as a verified extension under publisher
              ShubhadipBhowmik with open-source snippets on GitHub, making C++
              initialization effortless for developers worldwide.
            </p>
          </div>
          <div className="flex min-w-0 flex-wrap gap-2 lg:col-span-5 lg:justify-end">
            {["C++", "JavaScript", "VS Code API", "JSON Snippets"].map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 font-label text-xs font-medium text-light-on-surface shadow-2xs dark:bg-white/10 dark:text-white"
              >
                <Target className="h-3 w-3 text-[#5409DA] dark:text-[#C4B5FD]" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <ProjectDetailNav currentId="cpp-easy-snippet" />
    </main>
  );
}
