import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/common/PageHeader";
import { ActionButton } from "@/components/ui/ActionButton";
import { DiagonalPattern } from "@/components/ui/SectionBackgrounds";
import { ALL_NOTES } from "@/data/notes";

export const metadata: Metadata = {
  title: "Download Notes & Cheatsheets",
  description:
    "Interview preparation notes and cheatsheets for Web Development, HTML, JavaScript, and Software Engineering.",
};

export default function NotesPage() {
  return (
    <main className="relative overflow-hidden bg-[#FAF7F2] dark:bg-[#0D0A16]">
      <PageHeader
        eyebrow="Study Resources"
        title="My Notes"
        description="Interview preparation notes and concise cheatsheets covering HTML, JavaScript, Web Development, and core computer science."
      />

      <section className="relative py-8 md:py-10 lg:py-[60px]">
        <DiagonalPattern className="stroke-[#D97706]/[0.05] dark:stroke-white/[0.03]" />
        <div className="relative mx-auto flex max-w-[1000px] flex-col gap-5 px-5 sm:px-8">
          {ALL_NOTES.map((note) => (
            <article
              key={note.id}
              className="soft-card flex flex-col items-start justify-between gap-6 bg-white p-6 sm:flex-row sm:items-center sm:p-8 dark:bg-dark-surface-elevated"
            >
              <div className="flex items-center gap-5">
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#FAF7F2] p-2.5 dark:bg-dark-surface-secondary">
                  <Image
                    src={note.subjectIcon}
                    alt={note.noteTitle}
                    width={48}
                    height={48}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-xl font-semibold text-light-on-surface dark:text-white">
                    {note.noteTitle}
                  </h2>
                  <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {note.downloadText}
                  </p>
                </div>
              </div>

              <ActionButton href={note.noteUrl} variant="violet" external>
                Open Notes
              </ActionButton>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
