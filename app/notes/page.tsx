import type { Metadata } from "next";
import Image from "next/image";
import { BookOpen, FileText, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { ActionButton } from "@/components/ui/ActionButton";
import {
  DiagonalPattern,
  PaperScratchOverlay,
} from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ALL_NOTES } from "@/data/notes";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Download Notes & Cheatsheets",
  description:
    "Interview preparation notes and cheatsheets for Web Development, HTML, JavaScript, and Software Engineering.",
  path: "/notes",
});

export default function NotesPage() {
  return (
    <main className="overflow-hidden bg-white dark:bg-[#0D0A16]">
      <PageHeader
        eyebrow="Study Resources"
        title="My Notes"
        description="Interview preparation notes and concise cheatsheets covering HTML, JavaScript, Web Development, and core computer science."
      />

      {/* Section 01: Structured Study Notes Grid (Warm Cream + Diagonal Texture) */}
      <section className="relative bg-[#FAF7F2] py-8 md:py-10 lg:py-[60px] dark:bg-[#141020]">
        <DiagonalPattern className="stroke-[#D97706]/[0.05] dark:stroke-white/[0.03]" />

        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionEyebrow index="01" label="Interview Cheatsheets" />
              <h2 className="mt-2 font-headline text-2xl font-semibold tracking-tight text-light-on-surface sm:text-3xl dark:text-white">
                Curated Revision Guides
              </h2>
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#5409DA]/15 bg-white px-4 py-1.5 font-label text-xs font-medium text-light-on-surface-muted shadow-2xs dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted">
              <FileText
                className="h-3.5 w-3.5 text-[#5409DA] dark:text-[#C4B5FD]"
                aria-hidden="true"
              />
              <span>{ALL_NOTES.length} Notion Guides Available</span>
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {ALL_NOTES.map((note) => {
              const isAmber = note.tone === "amber";

              return (
                <article
                  key={note.id}
                  className="soft-card group relative flex flex-col justify-between overflow-hidden bg-white p-6 transition-transform duration-300 hover:-translate-y-0.5 sm:p-8 dark:bg-dark-surface-elevated"
                >
                  {/* Top 2-Color Brand Accent Strip */}
                  <div
                    className={`absolute inset-x-0 top-0 h-1 ${
                      isAmber
                        ? "bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FDE68A]"
                        : "bg-gradient-to-r from-[#5409DA] via-[#7C3AED] to-[#C4B5FD]"
                    }`}
                  />

                  <div>
                    {/* Header Row: Subject Icon + Category/Format Badges */}
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div
                        className={`relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border p-3 shadow-2xs transition-transform duration-300 group-hover:scale-105 ${
                          isAmber
                            ? "border-[#D97706]/15 bg-[#FFF8EE] dark:border-[#FBBF24]/20 dark:bg-[#231A12]"
                            : "border-[#5409DA]/15 bg-[#F6F2FF] dark:border-[#C4B5FD]/20 dark:bg-[#1E1733]"
                        }`}
                      >
                        <Image
                          src={note.subjectIcon}
                          alt={note.noteTitle}
                          width={48}
                          height={48}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-3 py-1 font-label text-xs font-semibold ${
                            isAmber
                              ? "bg-[#FFF4E6] text-[#B45309] dark:bg-[#2A1D12] dark:text-[#FBBF24]"
                              : "bg-[#F2ECFF] text-[#5409DA] dark:bg-[#231B3A] dark:text-[#C4B5FD]"
                          }`}
                        >
                          {note.category}
                        </span>
                        <span className="rounded-full bg-[#F6F4FA] px-3 py-1 font-label text-xs font-medium text-light-on-surface-muted dark:bg-dark-surface-secondary dark:text-dark-on-surface-muted">
                          {note.format}
                        </span>
                      </div>
                    </div>

                    {/* Title & Description */}
                    <div className="mt-6 flex flex-col gap-2">
                      <h3 className="font-headline text-2xl font-semibold tracking-tight text-light-on-surface dark:text-white">
                        {note.noteTitle}
                      </h3>
                      <p className="font-body text-sm leading-relaxed text-light-on-surface-muted sm:text-[15px] dark:text-dark-on-surface-muted">
                        {note.downloadText}
                      </p>
                    </div>

                    {/* Key Topics Pills */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {note.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-full border border-black/[0.05] bg-[#FAF9FE] px-3 py-1 font-label text-xs font-medium text-light-on-surface dark:border-white/10 dark:bg-dark-surface-secondary dark:text-dark-on-surface"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer CTA */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.06] pt-5 dark:border-white/10">
                    <span className="inline-flex items-center gap-1.5 font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      <BookOpen
                        className={`h-3.5 w-3.5 ${
                          isAmber
                            ? "text-[#D97706] dark:text-[#FBBF24]"
                            : "text-[#5409DA] dark:text-[#C4B5FD]"
                        }`}
                        aria-hidden="true"
                      />
                      <span>Free Notion Access</span>
                    </span>

                    <ActionButton
                      href={note.noteUrl}
                      variant={isAmber ? "dark" : "violet"}
                      external
                    >
                      Open Notes
                    </ActionButton>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 02: Companion Learning Resources (Clean White Band) */}
      <section className="relative border-t border-black/[0.05] bg-white py-8 md:py-10 lg:py-[60px] dark:border-white/10 dark:bg-[#0D0A16]">
        <PaperScratchOverlay />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="soft-card flex flex-col items-start justify-between gap-6 bg-gradient-to-br from-[#F4F0FA] via-[#FAF7F2] to-[#FFF4E8] p-6 sm:p-8 lg:flex-row lg:items-center dark:from-[#1B1530] dark:via-[#151122] dark:to-[#211813]">
            <div className="flex max-w-2xl flex-col gap-2">
              <div className="inline-flex items-center gap-2 font-label text-xs font-semibold tracking-wider text-[#5409DA] uppercase dark:text-[#C4B5FD]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Keep Learning</span>
              </div>
              <h2 className="font-headline text-xl font-semibold text-light-on-surface sm:text-2xl dark:text-white">
                Explore Full Articles &amp; Video Walkthroughs
              </h2>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Pair these quick revision cheatsheets with deep-dive articles and
                practical YouTube coding tutorials across web development, C++,
                and databases.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ActionButton href="/blog/" variant="violet">
                Read Blog
              </ActionButton>
              <ActionButton href="/tutorials/" variant="light">
                Watch Tutorials
              </ActionButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
