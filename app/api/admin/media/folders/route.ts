import { env } from "cloudflare:workers";
import { requireAdmin } from "@/lib/auth/edge-auth";
import { sanitizeSlug } from "@/lib/blogs/blog-utils";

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

  const rawName = typeof body.name === "string" ? body.name.trim() : "";
  const slug = sanitizeSlug(rawName).slice(0, 40);
  if (!slug || slug === "all") {
    return Response.json(
      { error: "Folder name must contain letters or numbers (and cannot be 'all')." },
      { status: 400 }
    );
  }

  const displayName = rawName.slice(0, 50);
  const existing = await env.DB.prepare(
    `SELECT id, slug, name FROM media_folders WHERE slug = ? COLLATE NOCASE LIMIT 1`
  )
    .bind(slug)
    .first<{ id: string; slug: string; name: string }>();

  if (existing) {
    return Response.json({ ok: true, folder: existing }, { status: 200 });
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  await env.DB.prepare(
    `INSERT INTO media_folders (id, slug, name, created_at) VALUES (?, ?, ?, ?)`
  )
    .bind(id, slug, displayName, now)
    .run();

  return Response.json(
    { ok: true, folder: { id, slug, name: displayName } },
    { status: 201 }
  );
}

export async function DELETE(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const slug = (new URL(request.url).searchParams.get("slug") || "").trim().toLowerCase();
  if (!slug || slug === "all" || slug === "general") {
    return Response.json({ error: "Cannot delete this folder." }, { status: 400 });
  }

  const countRow = await env.DB.prepare(
    `SELECT COUNT(*) as cnt FROM media WHERE folder = ?`
  )
    .bind(slug)
    .first<{ cnt: number }>();

  if (Number(countRow?.cnt || 0) > 0) {
    return Response.json(
      { error: "Move or delete files in this folder before removing it." },
      { status: 409 }
    );
  }

  await env.DB.prepare(`DELETE FROM media_folders WHERE slug = ? COLLATE NOCASE`)
    .bind(slug)
    .run();

  return Response.json({ ok: true });
}
