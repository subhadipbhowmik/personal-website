"use client";

import { useState } from "react";
import { ChevronDown, List } from "lucide-react";

interface HeadingItem {
  id: string;
  text: string;
  level: number;
}

export function TableOfContentsAccordion({
  headings,
}: {
  headings: HeadingItem[];
}) {
  const [isOpen, setIsOpen] = useState(false);

  if (headings.length === 0) return null;

  return (
    <div className="mb-8 overflow-hidden rounded-xl border border-[#5409DA]/15 bg-[#FAF8FD] dark:border-white/10 dark:bg-dark-surface-elevated">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="blog-inline-toc"
        className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors hover:bg-[#F3EEFF]/70 dark:hover:bg-white/5"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#F2ECFF] text-[#5409DA] dark:bg-[#22193D] dark:text-[#C4B5FD]">
            <List className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="font-headline text-sm font-semibold text-light-on-surface dark:text-white">
            On This Page
          </span>
          <span className="rounded-md bg-white px-2 py-0.5 font-label text-[11px] font-medium tabular-nums text-light-on-surface-muted shadow-2xs dark:bg-white/10 dark:text-dark-on-surface-muted">
            {headings.length} sections
          </span>
        </div>

        <ChevronDown
          className={`h-4 w-4 shrink-0 text-light-on-surface-muted transition-transform duration-200 dark:text-dark-on-surface-muted ${
            isOpen ? "rotate-180 text-[#5409DA] dark:text-[#C4B5FD]" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <nav
          id="blog-inline-toc"
          aria-label="Table of Contents"
          className="border-t border-black/[0.06] bg-white px-5 py-4 dark:border-white/10 dark:bg-dark-surface-secondary/50"
        >
          <ol className="flex flex-col gap-1.5">
            {headings.map((heading) => (
              <li key={heading.id}>
                <a
                  href={`#${heading.id}`}
                  className={`block rounded-md px-2.5 py-1.5 font-body text-sm leading-snug text-light-on-surface-muted transition-colors hover:bg-[#F5F1FF] hover:text-[#5409DA] dark:text-dark-on-surface-muted dark:hover:bg-white/5 dark:hover:text-[#C4B5FD] ${
                    heading.level === 3 ? "pl-6 text-[13px]" : "font-medium"
                  }`}
                >
                  {heading.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </div>
  );
}
