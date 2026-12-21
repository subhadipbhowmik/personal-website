import Image from "next/image";
import Link from "next/link";
import { ActionButton } from "@/components/ui/ActionButton";
import { DotPattern } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ALL_MEMORIES } from "@/data/memories";

const TILT_CLASSES = [
  "-rotate-2",
  "rotate-2",
  "-rotate-1",
  "rotate-1",
  "-rotate-2",
  "rotate-[1.5deg]",
];

export function MemoriesSection() {
  const sliderItems = ALL_MEMORIES.slice(0, 12);
  const loopItems = [...sliderItems, ...sliderItems];

  return (
    <section
      id="memories"
      className="relative overflow-hidden bg-[#FFF8F1] py-8 md:py-10 lg:py-[60px] dark:bg-[#17121E]"
    >
      <DotPattern />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-2">
            <SectionEyebrow index="08" label="Good Memories" tone="amber" />
            <h2 className="font-headline text-2xl font-semibold tracking-tight text-light-on-surface sm:text-3xl lg:text-[34px] dark:text-white">
              Moments Worth Keeping.
            </h2>
            <p className="font-body text-base text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Campus days, tech meetups, office trips, and unforgettable stories
              captured along the journey.
            </p>
          </div>

          <div className="hidden shrink-0 md:block">
            <ActionButton href="/memories/" variant="light">
              Explore All {ALL_MEMORIES.length} Photos
            </ActionButton>
          </div>
        </div>
      </div>

      {/* Smooth Infinite Tilted Marquee */}
      <div className="memories-marquee-viewport relative z-10 w-full overflow-hidden py-5">
        {/* Soft horizontal edge masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 bg-gradient-to-r from-[#FFF8F1] to-transparent sm:w-20 dark:from-[#17121E]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 bg-gradient-to-l from-[#FFF8F1] to-transparent sm:w-20 dark:from-[#17121E]"
        />

        <div className="memories-marquee-track gap-6 px-3 sm:gap-8">
          {loopItems.map((memory, idx) => {
            const isDuplicate = idx >= sliderItems.length;
            const tiltClass = TILT_CLASSES[idx % TILT_CLASSES.length];

            return (
              <Link
                key={`${memory.imageTitle}-${idx}`}
                href="/memories/"
                aria-hidden={isDuplicate}
                tabIndex={isDuplicate ? -1 : undefined}
                className={`group relative block w-[220px] shrink-0 overflow-hidden rounded-xl border border-black/[0.08] bg-white p-2 shadow-sm transition-all duration-300 ease-out hover:z-20 hover:rotate-0 hover:scale-[1.03] hover:shadow-lg sm:w-[260px] dark:border-white/10 dark:bg-dark-surface-elevated ${tiltClass}`}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#F3EFFA] dark:bg-dark-surface-secondary">
                  <Image
                    src={memory.imageUrl}
                    alt={memory.imageTitle}
                    fill
                    sizes="(max-width: 640px) 220px, 260px"
                    className="object-cover transition-transform duration-image-hover group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-3.5 pb-3 pt-10 opacity-95 transition-opacity">
                    <p className="truncate font-headline text-sm font-semibold text-white">
                      {memory.imageTitle}
                    </p>
                    <p className="truncate font-body text-[11px] text-white/80">
                      {memory.imageDesc}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Mobile Bottom CTA */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 pt-5 sm:px-8 md:hidden">
        <ActionButton href="/memories/" variant="light">
          Explore All {ALL_MEMORIES.length} Photos
        </ActionButton>
      </div>
    </section>
  );
}
