"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

interface ShareLinkItem {
  label: string;
  href: string;
}

export function ShareArticleBar({
  title,
  url,
  shareLinks,
}: {
  title: string;
  url: string;
  shareLinks: ShareLinkItem[];
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored cleanly if clipboard permissions unavailable
    }
  };

  return (
    <footer className="mt-12 rounded-xl border border-black/[0.07] bg-gradient-to-br from-[#F7F3FF] via-white to-[#FFF7EE] p-5 sm:p-6 dark:border-white/10 dark:from-[#1B1530] dark:via-[#171226] dark:to-[#1F1716]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#5409DA] shadow-2xs dark:bg-white/10 dark:text-[#C4B5FD]">
            <Share2 className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-headline text-base font-semibold text-light-on-surface dark:text-white">
              Enjoyed Reading? Share This Article
            </p>
            <p className="mt-0.5 line-clamp-1 font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {title}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#5409DA]/20 bg-white px-4 py-2 font-label text-xs font-semibold text-[#5409DA] shadow-2xs transition-colors hover:bg-[#5409DA] hover:text-white dark:border-white/15 dark:bg-white/10 dark:text-[#C4B5FD] dark:hover:bg-[#C4B5FD] dark:hover:text-[#0D0A16]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Link Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy Article Link</span>
            </>
          )}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-black/[0.06] pt-4 dark:border-white/10">
        {shareLinks.map((share) => (
          <a
            key={share.label}
            href={share.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-black/[0.08] bg-white px-4 py-1.5 font-label text-xs font-medium text-light-on-surface transition-all hover:border-[#5409DA]/40 hover:text-[#5409DA] dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-[#FBBF24]/50 dark:hover:text-[#FBBF24]"
          >
            {share.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
