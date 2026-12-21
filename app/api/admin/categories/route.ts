import { env } from "cloudflare:workers";
import { requireAdmin } from "@/lib/auth/edge-auth";
import { BLOG_CATEGORIES, sanitizeSlug } from "@/lib/blogs/blog-utils";

interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  created_at: string;
}

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [catRes, blogCatsRes] = await Promise.all([
    env.DB.prepare(`SELECT id, name, slug, created_at FROM categories ORDER BY name ASC`)
      .all<CategoryRow>(),
    env.DB.prepare(`SELECT DISTINCT category FROM blogs WHERE category != ''`)
      .all<{ category: string }>(),
  ]);

  const byLower = new Map<string, { id: string; name: string; slug: string }>();

  for (const name of BLOG_CATEGORIES) {
    byLower.set(name.toLowerCase(), {
      id: `default-${sanitizeSlug(name)}`,
      name,
      slug: sanitizeSlug(name),
    });
  }

  for (const row of catRes.results || []) {
    byLower.set(row.name.toLowerCase(), {
      id: row.id,
      name: row.name,
      slug: row.slug,
    });
  }

  for (const row of blogCatsRes.results || []) {
    if (!byLower.has(row.category.toLowerCase())) {
      byLower.set(row.category.toLowerCase(), {
        id: `blog-${sanitizeSlug(row.category)}`,
        name: row.category,
        slug: sanitizeSlug(row.category),
      });
    }
  }

  const categories = Array.from(byLower.values()).sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  return Response.json({ ok: true, categories });
}

export async function POST(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { name?: unknown };
  try {
    body = (await request.json()) as { name?: unknown };
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  if (name.length < 2 || name.length > 50) {
    return Response.json(
      { error: "Category name must be between 2 and 50 characters." },
      { status: 400 }
    );
  }

  const slug = sanitizeSlug(name);
  if (!slug) {
    return Response.json({ error: "Invalid category name." }, { status: 400 });
  }

  const existing = await env.DB.prepare(
    `SELECT id, name, slug FROM categories WHERE name = ? COLLATE NOCASE OR slug = ? LIMIT 1`
  )
    .bind(name, slug)
    .first<{ id: string; name: string; slug: string }>();

  if (existing) {
    return Response.json({ ok: true, category: existing }, { status: 200 });
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  await env.DB.prepare(
    `INSERT INTO categories (id, name, slug, created_at) VALUES (?, ?, ?, ?)`
  )
    .bind(id, name, slug, now)
    .run();

  return Response.json(
    { ok: true, category: { id, name, slug } },
    { status: 201 }
  );
}

export async function DELETE(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = new URL(request.url).searchParams.get("id");
  if (!id) {
    return Response.json({ error: "Category id is required." }, { status: 400 });
  }

  await env.DB.prepare(`DELETE FROM categories WHERE id = ?`).bind(id).run();
  return Response.json({ ok: true });
}
