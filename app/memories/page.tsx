import type { Metadata } from "next";
import { PageHeader } from "@/components/common/PageHeader";
import { MemoriesGallery } from "@/components/memories/MemoriesGallery";
import { ALL_MEMORIES } from "@/data/memories";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Memories",
  description:
    "Preserving the past in memories - moments from university, tech meetups, office tours, and travels.",
  path: "/memories",
});

export default function MemoriesPage() {
  return (
    <main className="bg-white dark:bg-[#0D0A16]">
      <PageHeader
        eyebrow="Photo Archive"
        title="Good Memories"
        description="Preserving the past in memories, cherishing moments with loved ones, friends, and developer communities."
      />
      <MemoriesGallery items={ALL_MEMORIES} />
    </main>
  );
}
