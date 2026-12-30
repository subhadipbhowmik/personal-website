import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/data/blog";
import { PROJECTS, SITE_CONFIG } from "@/data/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getBlogPosts();
  const baseUrl = SITE_CONFIG.url;
  const now = new Date();

  const staticRoutes = [
    "/",
    "/blog/",
    "/projects/",
    ...PROJECTS.map((p) =>
      p.detailHref.endsWith("/") ? p.detailHref : `${p.detailHref}/`
    ),
    "/my-journey/",
    "/tutorials/",
    "/notes/",
    "/certifications/",
    "/memories/",
    "/runner/",
    "/book-meeting/",
    "/profiles/",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "/" ? 1 : 0.8,
  }));

  const blogRoutes = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}/`,
    lastModified: post.metadata.publishedAt
      ? new Date(post.metadata.publishedAt)
      : now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}
