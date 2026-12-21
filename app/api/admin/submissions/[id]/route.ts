import { env } from "cloudflare:workers";
import { requireAdmin } from "@/lib/auth/edge-auth";

const ALLOWED_STATUSES = new Set(["New", "Replied", "Archived"]);

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const updates: string[] = [];
  const params: unknown[] = [];

  if (typeof body.status === "string" && ALLOWED_STATUSES.has(body.status)) {
    updates.push("status = ?");
    params.push(body.status);
  }
  if (typeof body.admin_notes === "string") {
    updates.push("admin_notes = ?");
    params.push(body.admin_notes.slice(0, 2000));
  }

  if (updates.length === 0) {
    return Response.json({ error: "No valid fields to update." }, { status: 400 });
  }

  const now = new Date().toISOString();
  updates.push("updated_at = ?");
  params.push(now, id);

  await env.DB.prepare(
    `UPDATE contact_submissions SET ${updates.join(", ")} WHERE id = ?`
  )
    .bind(...params)
    .run();

  return Response.json({ ok: true, updatedAt: now });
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
  await env.DB.prepare(`DELETE FROM contact_submissions WHERE id = ?`)
    .bind(id)
    .run();

  return Response.json({ ok: true });
}
