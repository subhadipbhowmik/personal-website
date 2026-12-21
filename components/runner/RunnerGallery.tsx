"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export interface RunnerPhoto {
  src: string;
  title: string;
  caption: string;
  tag: string;
}

export function RunnerGallery({ photos }: { photos: RunnerPhoto[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") {
        setActiveIndex((idx) =>
          idx === null ? null : (idx - 1 + photos.length) % photos.length
        );
      }
      if (e.key === "ArrowRight") {
        setActiveIndex((idx) =>
          idx === null ? null : (idx + 1) % photos.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, photos.length]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="soft-card group overflow-hidden bg-white text-left transition-all hover:border-[#5409DA]/30 dark:bg-dark-surface-elevated dark:hover:border-[#C4B5FD]/30 cursor-pointer"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6F4FA] dark:bg-[#161124]">
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute top-3.5 left-3.5 rounded-full border border-white/25 bg-black/55 px-3 py-1 font-label text-[11px] font-semibold tracking-wider text-white uppercase backdrop-blur-xs">
                {photo.tag}
              </span>
              <span className="absolute right-3.5 bottom-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1D1929] opacity-0 shadow-sm transition-opacity group-hover:opacity-100 dark:bg-[#1E1830]/90 dark:text-white">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <div className="p-5 sm:p-6">
              <h3 className="font-headline text-lg font-semibold text-light-on-surface dark:text-white">
                {photo.title}
              </h3>
              <p className="mt-1.5 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {photo.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl dark:bg-[#161124]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-black/5 px-5 py-3.5 dark:border-white/10">
              <div className="min-w-0 pr-4">
                <p className="truncate font-headline text-base font-semibold text-light-on-surface dark:text-white">
                  {activePhoto.title}
                </p>
                <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {activeIndex + 1} / {photos.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photo preview"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 text-light-on-surface hover:border-[#5409DA] dark:border-white/15 dark:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[4/3] max-h-[70vh] w-full bg-black">
              <Image
                src={activePhoto.src}
                alt={activePhoto.title}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + photos.length) % photos.length)
                }
                aria-label="Previous photo"
                className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}
                aria-label="Next photo"
                className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="px-5 py-4 text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {activePhoto.caption}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
