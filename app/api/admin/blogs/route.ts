import { env } from "cloudflare:workers";
import { requireAdmin } from "@/lib/auth/edge-auth";
import {
  estimateReadingTime,
  parseTags,
  processBlogHtmlAndHeadings,
  sanitizeSlug,
  truncateSeo,
} from "@/lib/blogs/blog-utils";

export interface BlogRow {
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
  status: "Draft" | "Published";
  published_at: string;
  author: string;
  created_at: string;
  updated_at: string;
}

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(request.url);
  const statusFilter = url.searchParams.get("status") || "All";
  const query = (url.searchParams.get("q") || "").trim().toLowerCase();

  let sql = `SELECT id, title, slug, summary, cover_image, category, tags, meta_title, meta_description, meta_keywords, reading_time_minutes, status, published_at, author, created_at, updated_at FROM blogs`;
  const conditions: string[] = [];
  const params: unknown[] = [];

  if (statusFilter === "Published" || statusFilter === "Draft") {
    conditions.push(`status = ?`);
    params.push(statusFilter);
  }
  if (query) {
    conditions.push(`(LOWER(title) LIKE ? OR LOWER(slug) LIKE ? OR LOWER(category) LIKE ? OR LOWER(meta_keywords) LIKE ?)`);
    const like = `%${query}%`;
    params.push(like, like, like, like);
  }
  if (conditions.length > 0) {
    sql += ` WHERE ${conditions.join(" AND ")}`;
  }
  sql += ` ORDER BY published_at DESC, created_at DESC`;

  const result = await env.DB.prepare(sql)
    .bind(...params)
    .all<Omit<BlogRow, "content_html">>();

  const blogs = (result.results || []).map((row) => ({
    ...row,
    tags: parseTags(row.tags),
  }));

  return Response.json({ ok: true, blogs });
}

export async function POST(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const rawSlug = typeof body.slug === "string" ? body.slug.trim() : "";
  const rawContent =
    typeof body.content_html === "string"
      ? body.content_html
      : typeof body.contentHtml === "string"
      ? body.contentHtml
      : "";

  if (!title || !rawContent.trim()) {
    return Response.json(
      { error: "Title and article content are required." },
      { status: 400 }
    );
  }

  const baseSlug = sanitizeSlug(rawSlug || title) || `post-${Date.now()}`;
  let finalSlug = baseSlug;

  // Ensure slug uniqueness when auto-generated; reject if explicit custom slug collides
  const existing = await env.DB.prepare(`SELECT id FROM blogs WHERE slug = ? LIMIT 1`)
    .bind(finalSlug)
    .first<{ id: string }>();

  if (existing) {
    if (rawSlug) {
      return Response.json(
        { error: `A blog with slug "${finalSlug}" already exists.` },
        { status: 409 }
      );
    }
    finalSlug = `${baseSlug}-${crypto.randomUUID().slice(0, 6)}`;
  }

  const { html: cleanHtml } = processBlogHtmlAndHeadings(rawContent);
  const summary = typeof body.summary === "string" ? body.summary.trim() : "";
  const coverImage =
    typeof body.cover_image === "string"
      ? body.cover_image.trim()
      : typeof body.coverImage === "string"
      ? body.coverImage.trim()
      : "";
  const category =
    typeof body.category === "string" && body.category.trim()
      ? body.category.trim()
      : "JavaScript & Web";
  const tags = parseTags(body.tags as string | string[] | undefined);

  const rawMetaTitle =
    typeof body.meta_title === "string"
      ? body.meta_title.trim()
      : typeof body.metaTitle === "string"
      ? body.metaTitle.trim()
      : "";
  const rawMetaDesc =
    typeof body.meta_description === "string"
      ? body.meta_description.trim()
      : typeof body.metaDescription === "string"
      ? body.metaDescription.trim()
      : "";
  const rawMetaKeywords =
    typeof body.meta_keywords === "string"
      ? body.meta_keywords.trim()
      : typeof body.metaKeywords === "string"
      ? body.metaKeywords.trim()
      : "";

  const metaTitle = truncateSeo(rawMetaTitle || title, 60);
  const metaDescription = truncateSeo(rawMetaDesc || summary || title, 150);
  const metaKeywords = rawMetaKeywords || [...new Set([...tags, category])].join(", ");
  const status = body.status === "Published" ? "Published" : "Draft";
  const now = new Date().toISOString();
  const publishedAt =
    typeof body.published_at === "string" && body.published_at.trim()
      ? body.published_at.trim()
      : typeof body.publishedAt === "string" && body.publishedAt.trim()
      ? body.publishedAt.trim()
      : now.slice(0, 10);
  const author =
    typeof body.author === "string" && body.author.trim()
      ? body.author.trim()
      : "Shubhadip Bhowmik";
  const readingTimeMinutes = estimateReadingTime(cleanHtml);
  const id = crypto.randomUUID();

  await env.DB.prepare(
    `INSERT INTO blogs (
      id, title, slug, summary, content_html, cover_image, category, tags,
      meta_title, meta_description, meta_keywords, reading_time_minutes,
      status, published_at, author, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      id,
      title,
      finalSlug,
      summary,
      cleanHtml,
      coverImage,
      category,
      JSON.stringify(tags),
      metaTitle,
      metaDescription,
      metaKeywords,
      readingTimeMinutes,
      status,
      publishedAt,
      author,
      now,
      now
    )
    .run();

  return Response.json(
    {
      ok: true,
      blog: {
        id,
        title,
        slug: finalSlug,
        status,
      },
    },
    { status: 201 }
  );
}
