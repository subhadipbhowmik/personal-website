"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, Search, X } from "lucide-react";
import type { MemoryItem } from "@/data/memories";

const INITIAL_BATCH = 9;
const LOAD_STEP = 9;

export function MemoriesGallery({ items }: { items: MemoryItem[] }) {
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.imageTitle.toLowerCase().includes(q) ||
        item.imageDesc.toLowerCase().includes(q)
    );
  }, [items, query]);

  const effectiveVisible = Math.min(visibleCount, filteredItems.length);
  const displayedItems = filteredItems.slice(0, effectiveVisible);
  const hasMore = effectiveVisible < filteredItems.length;

  // Progressive scroll batching via IntersectionObserver
  useEffect(() => {
    if (!hasMore) return;
    const node = sentinelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) =>
            Math.min(prev + LOAD_STEP, filteredItems.length)
          );
        }
      },
      { rootMargin: "320px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, filteredItems.length]);

  // Lock background scroll & enable keyboard nav inside lightbox
  useEffect(() => {
    if (activeIndex === null) return;

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % displayedItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + displayedItems.length) % displayedItems.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, displayedItems.length]);

  const activeMemory =
    activeIndex !== null ? displayedItems[activeIndex] ?? null : null;

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 md:py-10 lg:px-12 lg:py-[60px]">
      {/* Filter & Counter Header */}
      <div className="soft-card mb-8 flex flex-col justify-between gap-4 bg-[#FAF9FE] p-4 sm:flex-row sm:items-center sm:p-5 dark:bg-dark-surface-elevated">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-md bg-[#F2ECFF] px-3 py-1 font-label text-xs font-semibold tabular-nums text-[#5409DA] dark:bg-[#22193D] dark:text-[#C4B5FD]">
            Showing {displayedItems.length} of {filteredItems.length} photos
          </span>
          {hasMore && (
            <span className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Scroll down to load more memories automatically
            </span>
          )}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-light-on-surface-muted dark:text-dark-on-surface-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(INITIAL_BATCH);
              setActiveIndex(null);
            }}
            placeholder="Search moments or places..."
            aria-label="Search memories"
            className="w-full rounded-full border border-[#5409DA]/15 bg-white py-2 pr-4 pl-9 font-body text-sm text-light-on-surface placeholder-light-on-surface-muted transition-colors focus:border-[#5409DA]/50 focus:outline-none dark:border-white/10 dark:bg-dark-surface-secondary dark:text-white dark:placeholder-dark-on-surface-muted"
          />
        </div>
      </div>

      {/* Progressive Grid */}
      {displayedItems.length === 0 ? (
        <div className="soft-card bg-[#FAF9FE] p-10 text-center dark:bg-dark-surface-elevated">
          <p className="font-headline text-lg font-semibold text-light-on-surface dark:text-white">
            No matching memories found.
          </p>
          <p className="mt-1 font-body text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
            Try clearing your search filter to view all moments.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayedItems.map((item, idx) => {
            const isAmberAccent = idx % 2 === 1;
            return (
              <article
                key={`${item.imageUrl}-${idx}`}
                className="soft-card group flex flex-col overflow-hidden bg-white p-3 transition-transform duration-200 hover:-translate-y-0.5 dark:bg-dark-surface-elevated"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Open ${item.imageTitle}`}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-lg bg-[#F6F4FA] text-left dark:bg-dark-surface-secondary"
                >
                  <Image
                    src={item.imageUrl}
                    alt={item.imageTitle}
                    fill
                    loading={idx < 3 ? "eager" : "lazy"}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                    className="object-cover transition-transform duration-image-hover group-hover:scale-[1.04]"
                  />
                  <span
                    className={`absolute top-2.5 left-2.5 rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums shadow-xs backdrop-blur-xs ${
                      isAmberAccent
                        ? "bg-white/90 text-[#B45309] dark:bg-black/60 dark:text-[#FBBF24]"
                        : "bg-white/90 text-[#5409DA] dark:bg-black/60 dark:text-[#C4B5FD]"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-light-on-surface opacity-0 shadow-xs transition-opacity group-hover:opacity-100 dark:bg-black/70 dark:text-white">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>

                <div className="flex flex-col gap-1 px-2 pt-3.5 pb-1.5">
                  <h2 className="font-headline text-base font-semibold text-light-on-surface dark:text-white">
                    {item.imageTitle}
                  </h2>
                  <p className="line-clamp-2 font-body text-xs leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {item.imageDesc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Scroll Sentinel + Fallback Load More */}
      {hasMore && (
        <div
          ref={sentinelRef}
          className="mt-10 flex flex-col items-center justify-center gap-3 py-4"
        >
          <div className="grid w-full grid-cols-1 gap-6 opacity-50 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((skeletonIdx) => (
              <div
                key={skeletonIdx}
                aria-hidden="true"
                className="soft-card h-64 animate-pulse bg-[#F4F1FA] dark:bg-dark-surface-elevated"
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() =>
              setVisibleCount((prev) =>
                Math.min(prev + LOAD_STEP, filteredItems.length)
              )
            }
            className="mt-4 cursor-pointer rounded-full border border-[#5409DA]/25 bg-white px-5 py-2.5 font-label text-xs font-semibold text-[#5409DA] transition-colors hover:bg-[#5409DA] hover:text-white dark:border-white/15 dark:bg-dark-surface-elevated dark:text-[#C4B5FD]"
          >
            Load Next Photos ({filteredItems.length - displayedItems.length} remaining)
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      {activeMemory && activeIndex !== null && (
        <div
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeMemory.imageTitle}
          className="fixed inset-0 z-[100] flex items-center justify-center overscroll-none bg-[#0D0A16]/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-[920px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#151122] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 text-white">
              <div className="min-w-0">
                <p className="truncate font-headline text-base font-semibold">
                  {activeMemory.imageTitle}
                </p>
                <p className="truncate font-body text-xs text-white/70">
                  {activeMemory.imageDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close preview"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={activeMemory.imageUrl}
                alt={activeMemory.imageTitle}
                fill
                sizes="(max-width: 960px) 100vw, 920px"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-xs text-white/80">
              <span className="tabular-nums">
                Photo {activeIndex + 1} of {displayedItems.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + displayedItems.length) %
                        displayedItems.length
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 font-label text-xs font-medium text-white transition-colors hover:bg-white/20"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % displayedItems.length)
                  }
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 font-label text-xs font-medium text-white transition-colors hover:bg-white/20"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
