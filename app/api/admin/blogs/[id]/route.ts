import { env } from "cloudflare:workers";
import { requireAdmin } from "@/lib/auth/edge-auth";
import {
  estimateReadingTime,
  parseTags,
  processBlogHtmlAndHeadings,
  sanitizeSlug,
  truncateSeo,
} from "@/lib/blogs/blog-utils";
import type { BlogRow } from "../route";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const row = await env.DB.prepare(`SELECT * FROM blogs WHERE id = ? LIMIT 1`)
    .bind(id)
    .first<BlogRow>();

  if (!row) {
    return Response.json({ error: "Blog post not found." }, { status: 404 });
  }

  return Response.json({
    ok: true,
    blog: {
      ...row,
      tags: parseTags(row.tags),
    },
  });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const existing = await env.DB.prepare(`SELECT * FROM blogs WHERE id = ? LIMIT 1`)
    .bind(id)
    .first<BlogRow>();

  if (!existing) {
    return Response.json({ error: "Blog post not found." }, { status: 404 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const title =
    typeof body.title === "string" && body.title.trim()
      ? body.title.trim()
      : existing.title;
  const nextSlugInput =
    typeof body.slug === "string" && body.slug.trim()
      ? sanitizeSlug(body.slug)
      : existing.slug;
  const finalSlug = nextSlugInput || existing.slug;

  if (finalSlug !== existing.slug) {
    const conflict = await env.DB.prepare(
      `SELECT id FROM blogs WHERE slug = ? AND id != ? LIMIT 1`
    )
      .bind(finalSlug, id)
      .first<{ id: string }>();
    if (conflict) {
      return Response.json(
        { error: `Another article already uses slug "${finalSlug}".` },
        { status: 409 }
      );
    }
  }

  const rawContent =
    typeof body.content_html === "string"
      ? body.content_html
      : typeof body.contentHtml === "string"
      ? body.contentHtml
      : existing.content_html;
  const { html: cleanHtml } = processBlogHtmlAndHeadings(rawContent);

  const summary =
    typeof body.summary === "string" ? body.summary.trim() : existing.summary;
  const coverImage =
    typeof body.cover_image === "string"
      ? body.cover_image.trim()
      : typeof body.coverImage === "string"
      ? body.coverImage.trim()
      : existing.cover_image;
  const category =
    typeof body.category === "string" && body.category.trim()
      ? body.category.trim()
      : existing.category;
  const tags =
    body.tags !== undefined
      ? parseTags(body.tags as string | string[])
      : parseTags(existing.tags);

  const rawMetaTitle =
    typeof body.meta_title === "string"
      ? body.meta_title.trim()
      : typeof body.metaTitle === "string"
      ? body.metaTitle.trim()
      : existing.meta_title;
  const rawMetaDesc =
    typeof body.meta_description === "string"
      ? body.meta_description.trim()
      : typeof body.metaDescription === "string"
      ? body.metaDescription.trim()
      : existing.meta_description;
  const rawMetaKeywords =
    typeof body.meta_keywords === "string"
      ? body.meta_keywords.trim()
      : typeof body.metaKeywords === "string"
      ? body.metaKeywords.trim()
      : existing.meta_keywords;

  const metaTitle = truncateSeo(rawMetaTitle || title, 60);
  const metaDescription = truncateSeo(rawMetaDesc || summary || title, 150);
  const metaKeywords = rawMetaKeywords;
  const status =
    body.status === "Published" || body.status === "Draft"
      ? body.status
      : existing.status;
  const publishedAt =
    typeof body.published_at === "string" && body.published_at.trim()
      ? body.published_at.trim()
      : typeof body.publishedAt === "string" && body.publishedAt.trim()
      ? body.publishedAt.trim()
      : existing.published_at;
  const author =
    typeof body.author === "string" && body.author.trim()
      ? body.author.trim()
      : existing.author;

  const readingTimeMinutes = estimateReadingTime(cleanHtml);
  const now = new Date().toISOString();

  await env.DB.prepare(
    `UPDATE blogs
     SET title = ?, slug = ?, summary = ?, content_html = ?, cover_image = ?,
         category = ?, tags = ?, meta_title = ?, meta_description = ?, meta_keywords = ?,
         reading_time_minutes = ?, status = ?, published_at = ?, author = ?, updated_at = ?
     WHERE id = ?`
  )
    .bind(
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
      id
    )
    .run();

  return Response.json({
    ok: true,
    blog: { id, title, slug: finalSlug, status },
  });
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  await env.DB.prepare(`DELETE FROM blogs WHERE id = ?`).bind(id).run();

  return Response.json({ ok: true });
}
