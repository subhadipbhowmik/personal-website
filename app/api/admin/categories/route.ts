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

  const [catRes, blogCountsRes] = await Promise.all([
    env.DB.prepare(
      `SELECT id, name, slug, created_at FROM categories ORDER BY name ASC`
    ).all<CategoryRow>(),
    env.DB.prepare(
      `SELECT category, COUNT(*) as count FROM blogs WHERE category != '' GROUP BY category`
    ).all<{ category: string; count: number }>(),
  ]);

  const countByLower = new Map<string, number>();
  for (const row of blogCountsRes.results || []) {
    const key = row.category.trim().toLowerCase();
    countByLower.set(key, (countByLower.get(key) || 0) + Number(row.count || 0));
  }

  const byLower = new Map<
    string,
    {
      id: string;
      name: string;
      slug: string;
      articleCount: number;
      created_at: string | null;
      inDb: boolean;
    }
  >();

  // Only fall back to defaults if categories table has never been populated
  if ((catRes.results || []).length === 0) {
    for (const name of BLOG_CATEGORIES) {
      const lower = name.toLowerCase();
      byLower.set(lower, {
        id: `default-${sanitizeSlug(name)}`,
        name,
        slug: sanitizeSlug(name),
        articleCount: countByLower.get(lower) || 0,
        created_at: null,
        inDb: false,
      });
    }
  } else {
    for (const row of catRes.results || []) {
      const lower = row.name.trim().toLowerCase();
      byLower.set(lower, {
        id: row.id,
        name: row.name,
        slug: row.slug,
        articleCount: countByLower.get(lower) || 0,
        created_at: row.created_at || null,
        inDb: true,
      });
    }
  }

  // Include any category currently assigned to a blog post that isn't in categories table
  for (const row of blogCountsRes.results || []) {
    const cleanName = row.category.trim();
    const lower = cleanName.toLowerCase();
    if (cleanName && !byLower.has(lower)) {
      byLower.set(lower, {
        id: `blog-${sanitizeSlug(cleanName)}`,
        name: cleanName,
        slug: sanitizeSlug(cleanName),
        articleCount: countByLower.get(lower) || 0,
        created_at: null,
        inDb: false,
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
    `SELECT id, name, slug, created_at FROM categories WHERE name = ? COLLATE NOCASE OR slug = ? LIMIT 1`
  )
    .bind(name, slug)
    .first<CategoryRow>();

  if (existing) {
    return Response.json(
      { ok: true, alreadyExists: true, category: existing },
      { status: 200 }
    );
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  await env.DB.prepare(
    `INSERT INTO categories (id, name, slug, created_at) VALUES (?, ?, ?, ?)`
  )
    .bind(id, name, slug, now)
    .run();

  return Response.json(
    {
      ok: true,
      category: { id, name, slug, articleCount: 0, created_at: now, inDb: true },
    },
    { status: 201 }
  );
}

export async function PATCH(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { id?: unknown; name?: unknown; previousName?: unknown };
  try {
    body = (await request.json()) as {
      id?: unknown;
      name?: unknown;
      previousName?: unknown;
    };
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const id = typeof body.id === "string" ? body.id.trim() : "";
  const nextName = typeof body.name === "string" ? body.name.trim() : "";
  if (nextName.length < 2 || nextName.length > 50) {
    return Response.json(
      { error: "Category name must be between 2 and 50 characters." },
      { status: 400 }
    );
  }

  const nextSlug = sanitizeSlug(nextName);
  if (!nextSlug) {
    return Response.json({ error: "Invalid category name." }, { status: 400 });
  }

  const existingById = id
    ? await env.DB.prepare(
        `SELECT id, name, slug FROM categories WHERE id = ? LIMIT 1`
      )
        .bind(id)
        .first<{ id: string; name: string; slug: string }>()
    : null;

  const oldName =
    existingById?.name ||
    (typeof body.previousName === "string" ? body.previousName.trim() : "");

  if (!existingById && !oldName) {
    return Response.json({ error: "Category not found." }, { status: 404 });
  }

  const conflict = await env.DB.prepare(
    `SELECT id FROM categories WHERE (name = ? COLLATE NOCASE OR slug = ?) AND id != ? LIMIT 1`
  )
    .bind(nextName, nextSlug, existingById?.id || "")
    .first<{ id: string }>();

  if (conflict) {
    return Response.json(
      { error: `Another category already uses "${nextName}".` },
      { status: 409 }
    );
  }

  const now = new Date().toISOString();
  let finalId = existingById?.id;

  if (existingById) {
    await env.DB.prepare(
      `UPDATE categories SET name = ?, slug = ? WHERE id = ?`
    )
      .bind(nextName, nextSlug, existingById.id)
      .run();
  } else {
    finalId = crypto.randomUUID();
    await env.DB.prepare(
      `INSERT INTO categories (id, name, slug, created_at) VALUES (?, ?, ?, ?)`
    )
      .bind(finalId, nextName, nextSlug, now)
      .run();
  }

  if (oldName && oldName !== nextName) {
    await env.DB.prepare(
      `UPDATE blogs SET category = ?, updated_at = ? WHERE category = ? COLLATE NOCASE`
    )
      .bind(nextName, now, oldName)
      .run();
  }

  return Response.json({
    ok: true,
    category: { id: finalId, name: nextName, slug: nextSlug },
  });
}

export async function DELETE(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(request.url);
  const id = url.searchParams.get("id")?.trim() || "";
  const nameParam = url.searchParams.get("name")?.trim() || "";
  const reassignTo = url.searchParams.get("reassignTo")?.trim() || "";

  if (!id && !nameParam) {
    return Response.json(
      { error: "Category id or name is required." },
      { status: 400 }
    );
  }

  const row = id
    ? await env.DB.prepare(
        `SELECT id, name, slug FROM categories WHERE id = ? LIMIT 1`
      )
        .bind(id)
        .first<{ id: string; name: string; slug: string }>()
    : null;

  const targetName = row?.name || nameParam;
  if (!targetName) {
    return Response.json({ error: "Category not found." }, { status: 404 });
  }

  const countRow = await env.DB.prepare(
    `SELECT COUNT(*) as count FROM blogs WHERE category = ? COLLATE NOCASE`
  )
    .bind(targetName)
    .first<{ count: number }>();

  const articleCount = Number(countRow?.count || 0);

  if (articleCount > 0) {
    if (!reassignTo || reassignTo.toLowerCase() === targetName.toLowerCase()) {
      return Response.json(
        {
          error: `${articleCount} article${articleCount === 1 ? "" : "s"} currently use "${targetName}". Choose a replacement category to reassign them before deleting.`,
          articleCount,
        },
        { status: 409 }
      );
    }

    const now = new Date().toISOString();
    await env.DB.prepare(
      `UPDATE blogs SET category = ?, updated_at = ? WHERE category = ? COLLATE NOCASE`
    )
      .bind(reassignTo, now, targetName)
      .run();
  }

  if (row?.id) {
    await env.DB.prepare(`DELETE FROM categories WHERE id = ?`)
      .bind(row.id)
      .run();
  }

  return Response.json({ ok: true, reassignedCount: articleCount });
}
