import { env } from "cloudflare:workers";
import { parseTags, processBlogHtmlAndHeadings } from "@/lib/blogs/blog-utils";
import compiledPosts from "./blog-data.generated.json";

export interface BlogMetadata {
  title: string;
  publishedAt: string;
  summary: string;
  imageUrl?: string;
  tags?: string[];
  author?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
}

export interface BlogHeading {
  id: string;
  text: string;
  level: number;
}

export type BlogCategory =
  | "JavaScript & Web"
  | "Backend & Infra"
  | "AI & Engineering"
  | "Life & Stories"
  | (string & {});

export interface BlogPost {
  slug: string;
  metadata: BlogMetadata;
  category: BlogCategory;
  source: string;
  headings: BlogHeading[];
  readingTimeMinutes: number;
}

interface D1BlogRow {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content_html: string;
  cover_image: string;
  category: string;
  tags: string;
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
  reading_time_minutes: number;
  status: string;
  published_at: string;
  author: string;
}

const POSTS: BlogPost[] = compiledPosts as BlogPost[];

function mapD1RowToBlogPost(row: D1BlogRow): BlogPost {
  const { html, headings } = processBlogHtmlAndHeadings(row.content_html || "");
  return {
    slug: row.slug,
    category: row.category || "JavaScript & Web",
    source: html,
    headings,
    readingTimeMinutes: Number(row.reading_time_minutes) || 3,
    metadata: {
      title: row.title,
      publishedAt: row.published_at,
      summary: row.summary || "",
      imageUrl: row.cover_image || undefined,
      tags: parseTags(row.tags),
      author: row.author || "Shubhadip Bhowmik",
      metaTitle: row.meta_title || undefined,
      metaDescription: row.meta_description || undefined,
      metaKeywords: row.meta_keywords || undefined,
    },
  };
}

export async function getPost(slug: string): Promise<BlogPost | null> {
  try {
    if (env?.DB) {
      const row = await env.DB.prepare(
        `SELECT id, title, slug, summary, content_html, cover_image, category, tags,
                meta_title, meta_description, meta_keywords, reading_time_minutes,
                status, published_at, author
         FROM blogs
         WHERE slug = ? AND status = 'Published'
         LIMIT 1`
      )
        .bind(slug)
        .first<D1BlogRow>();

      if (row) {
        return mapD1RowToBlogPost(row);
      }
      // If D1 is reachable and has published posts, honor D1 draft/deleted state
      const anyRow = await env.DB.prepare(`SELECT id FROM blogs LIMIT 1`).first<{
        id: string;
      }>();
      if (anyRow) {
        return null;
      }
    }
  } catch {
    // Fall back gracefully to compiled static JSON outside Worker runtime
  }
  return POSTS.find((post) => post.slug === slug) ?? null;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    if (env?.DB) {
      const res = await env.DB.prepare(
        `SELECT id, title, slug, summary, content_html, cover_image, category, tags,
                meta_title, meta_description, meta_keywords, reading_time_minutes,
                status, published_at, author
         FROM blogs
         WHERE status = 'Published'
         ORDER BY published_at DESC, created_at DESC`
      ).all<D1BlogRow>();

      if (res.results && res.results.length > 0) {
        return res.results.map(mapD1RowToBlogPost);
      }
      const anyRow = await env.DB.prepare(`SELECT id FROM blogs LIMIT 1`).first<{
        id: string;
      }>();
      if (anyRow) {
        return [];
      }
    }
  } catch {
    // Fall back gracefully to compiled static JSON outside Worker runtime
  }
  return POSTS;
}

export function getAllBlogSlugs(): string[] {
  return POSTS.map((post) => post.slug);
}
