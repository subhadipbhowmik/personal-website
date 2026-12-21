import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/common/PageHeader";
import { ALL_MEMORIES } from "@/data/memories";

export const metadata: Metadata = {
  title: "Memories",
  description:
    "Preserving the past in memories - moments from university, tech meetups, office tours, and travels.",
};

export default function MemoriesPage() {
  return (
    <main className="bg-white dark:bg-[#0D0A16]">
      <PageHeader
        eyebrow="Photo Archive"
        title="Good Memories"
        description="Preserving the past in memories, cherishing moments with loved ones, friends, and developer communities."
      />

      <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 md:py-10 lg:px-12 lg:py-[60px]">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_MEMORIES.map((item, idx) => (
            <article
              key={`${item.imageTitle}-${idx}`}
              className="soft-card group overflow-hidden bg-[#F9F9FB] p-3 dark:bg-dark-surface-elevated"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-[#F6F4FA] dark:bg-dark-surface-secondary">
                <Image
                  src={item.imageUrl}
                  alt={item.imageTitle}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  className="object-cover transition-transform duration-image-hover group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-col gap-1 px-2 pt-3.5 pb-1.5">
                <h2 className="font-headline text-base font-semibold text-light-on-surface dark:text-white">
                  {item.imageTitle}
                </h2>
                <p className="font-body text-xs leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {item.imageDesc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
