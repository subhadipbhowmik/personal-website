import type { Metadata } from "next";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { PageHeader } from "@/components/common/PageHeader";
import { getBlogPosts } from "@/data/blog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering guides, product reflections, tutorials, and personal essays by Shubhadip Bhowmik.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const serializablePosts = posts.map(
    ({ slug, metadata, category, readingTimeMinutes }) => ({
      slug,
      metadata,
      category,
      readingTimeMinutes,
    })
  );

  return (
    <main className="bg-[#FAF9FE] dark:bg-[#0D0A16]">
      <PageHeader
        eyebrow="Writing & Articles"
        title="I Write Blogs"
        description="Practical engineering guides, architectural breakdowns, and personal essays from building products and learning in public."
      />
      <BlogExplorer posts={serializablePosts} />
    </main>
  );
}
