import { env } from "cloudflare:workers";
import { requireAdmin } from "@/lib/auth/edge-auth";
import { sanitizeSlug } from "@/lib/blogs/blog-utils";

export interface MediaRow {
  id: string;
  title: string;
  folder: string;
  r2_key: string;
  url: string;
  file_name: string;
  file_size: number;
  mime_type: string;
  alt_text: string;
  created_at: string;
}

const ALLOWED_MIME_PREFIXES = ["image/", "application/pdf"];
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024; // 15MB

function sanitizeFolder(raw: string): string {
  const slug = sanitizeSlug(raw).slice(0, 40);
  if (!slug || slug === "all") return "general";
  return slug;
}

function sanitizeFileName(raw: string): string {
  const lastDot = raw.lastIndexOf(".");
  const base = (lastDot > 0 ? raw.slice(0, lastDot) : raw)
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
  const ext =
    lastDot > 0
      ? raw
          .slice(lastDot)
          .toLowerCase()
          .replace(/[^a-z0-9.]/g, "")
      : "";
  return `${base || "asset"}${ext}`;
}

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(request.url);
  const folderParam = (url.searchParams.get("folder") || "all").trim().toLowerCase();
  const query = (url.searchParams.get("q") || "").trim().toLowerCase();

  const conditions: string[] = [];
  const params: unknown[] = [];

  if (folderParam !== "all" && folderParam) {
    conditions.push(`LOWER(folder) = ?`);
    params.push(folderParam);
  }
  if (query) {
    conditions.push(
      `(LOWER(file_name) LIKE ? OR LOWER(title) LIKE ? OR LOWER(alt_text) LIKE ? OR LOWER(r2_key) LIKE ?)`
    );
    const like = `%${query}%`;
    params.push(like, like, like, like);
  }

  let sql = `SELECT * FROM media`;
  if (conditions.length > 0) {
    sql += ` WHERE ${conditions.join(" AND ")}`;
  }
  sql += ` ORDER BY created_at DESC`;

  const [res, folderRows, countsRows] = await Promise.all([
    env.DB.prepare(sql).bind(...params).all<MediaRow>(),
    env.DB.prepare(`SELECT slug, name FROM media_folders ORDER BY name ASC`)
      .all<{ slug: string; name: string }>(),
    env.DB.prepare(`SELECT folder, COUNT(*) as cnt FROM media GROUP BY folder`)
      .all<{ folder: string; cnt: number }>(),
  ]);

  const countMap = new Map<string, number>();
  for (const c of countsRows.results || []) {
    countMap.set(c.folder.toLowerCase(), Number(c.cnt));
  }

  const folderMap = new Map<string, { slug: string; name: string; count: number }>();
  for (const f of folderRows.results || []) {
    const key = f.slug.toLowerCase();
    folderMap.set(key, { slug: f.slug, name: f.name, count: countMap.get(key) || 0 });
  }
  for (const [slug, cnt] of countMap.entries()) {
    if (!folderMap.has(slug)) {
      folderMap.set(slug, {
        slug,
        name: slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, " "),
        count: cnt,
      });
    }
  }

  return Response.json({
    ok: true,
    media: res.results || [],
    folders: Array.from(folderMap.values()).sort((a, b) => a.name.localeCompare(b.name)),
  });
}

export async function POST(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json({ error: "Expected multipart form data." }, { status: 400 });
  }

  const folder = sanitizeFolder(String(formData.get("folder") || "general"));
  const defaultTitle = String(formData.get("title") || "").trim();
  const defaultAlt = String(formData.get("altText") || "").trim();
  const customTitles = formData.getAll("titles").map((t) => String(t).trim());
  const customAlts = formData.getAll("alts").map((a) => String(a).trim());

  const fileEntries = formData
    .getAll("file")
    .filter((entry): entry is File => entry instanceof File);

  if (fileEntries.length === 0) {
    return Response.json({ error: "No files were uploaded." }, { status: 400 });
  }

  // Ensure folder exists in media_folders
  const folderDisplay = folder.charAt(0).toUpperCase() + folder.slice(1).replace(/-/g, " ");
  await env.DB.prepare(
    `INSERT OR IGNORE INTO media_folders (id, slug, name) VALUES (?, ?, ?)`
  )
    .bind(crypto.randomUUID(), folder, folderDisplay)
    .run();

  const uploaded: MediaRow[] = [];
  const now = new Date().toISOString();

  for (let i = 0; i < fileEntries.length; i++) {
    const file = fileEntries[i];
    const mime = (file.type || "application/octet-stream").toLowerCase();
    const isAllowed = ALLOWED_MIME_PREFIXES.some((prefix) => mime.startsWith(prefix));
    if (!isAllowed) {
      return Response.json(
        { error: `Unsupported file type (${mime}) for ${file.name}. Only images and PDFs are allowed.` },
        { status: 400 }
      );
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      return Response.json(
        { error: `${file.name} exceeds the 15MB upload limit.` },
        { status: 400 }
      );
    }

    const cleanName = sanitizeFileName(file.name);
    const shortId = crypto.randomUUID().slice(0, 6);
    const r2Key = `${folder}/${shortId}-${cleanName}`;
    const publicUrl = `/api/media/${r2Key}`;
    const arrayBuffer = await file.arrayBuffer();

    await env.MEDIA_BUCKET.put(r2Key, arrayBuffer, {
      httpMetadata: { contentType: mime },
      customMetadata: {
        originalName: file.name,
        uploadedBy: admin.email,
      },
    });

    const id = crypto.randomUUID();
    const title = customTitles[i] || defaultTitle || file.name.replace(/\.[^.]+$/, "");
    const altText = customAlts[i] || defaultAlt || title;

    await env.DB.prepare(
      `INSERT INTO media (id, title, folder, r2_key, url, file_name, file_size, mime_type, alt_text, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(id, title, folder, r2Key, publicUrl, file.name, file.size, mime, altText, now)
      .run();

    uploaded.push({
      id,
      title,
      folder,
      r2_key: r2Key,
      url: publicUrl,
      file_name: file.name,
      file_size: file.size,
      mime_type: mime,
      alt_text: altText,
      created_at: now,
    });
  }

  return Response.json(
    {
      ok: true,
      url: uploaded[0]?.url || "",
      item: uploaded[0] || null,
      uploaded,
    },
    { status: 201 }
  );
}

export async function PATCH(request: Request) {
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

  const id = typeof body.id === "string" ? body.id : "";
  if (!id) {
    return Response.json({ error: "Media ID is required." }, { status: 400 });
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const altText = typeof body.alt_text === "string" ? body.alt_text.trim() : "";

  await env.DB.prepare(`UPDATE media SET title = ?, alt_text = ? WHERE id = ?`)
    .bind(title, altText, id)
    .run();

  return Response.json({ ok: true });
}

export async function DELETE(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(request.url);
  const queryId = url.searchParams.get("id");
  let ids: string[] = queryId ? [queryId] : [];

  if (ids.length === 0) {
    try {
      const body = (await request.json()) as { ids?: unknown; id?: unknown };
      if (Array.isArray(body.ids)) {
        ids = body.ids.filter((x): x is string => typeof x === "string");
      } else if (typeof body.id === "string") {
        ids = [body.id];
      }
    } catch {
      // ignore empty body
    }
  }

  if (ids.length === 0) {
    return Response.json({ error: "No media IDs provided." }, { status: 400 });
  }

  const placeholders = ids.map(() => "?").join(", ");
  const existing = await env.DB.prepare(
    `SELECT id, r2_key FROM media WHERE id IN (${placeholders})`
  )
    .bind(...ids)
    .all<{ id: string; r2_key: string }>();

  const rows = existing.results || [];
  if (rows.length > 0) {
    await env.MEDIA_BUCKET.delete(rows.map((r) => r.r2_key));
    await env.DB.prepare(`DELETE FROM media WHERE id IN (${placeholders})`)
      .bind(...ids)
      .run();
  }

  return Response.json({ ok: true, deletedCount: rows.length });
}
