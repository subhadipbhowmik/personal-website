import { env } from "cloudflare:workers";
import { requireAdmin } from "@/lib/auth/edge-auth";

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const res = await env.DB.prepare(
    `SELECT * FROM bookings ORDER BY date_key DESC, time_slot DESC, created_at DESC`
  ).all();

  return Response.json({ ok: true, bookings: res.results || [] });
}

export async function PATCH(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { id?: string; status?: string };
  try {
    body = (await request.json()) as { id?: string; status?: string };
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  if (!body.id || (body.status !== "Confirmed" && body.status !== "Cancelled")) {
    return Response.json({ error: "Valid booking id and status required." }, { status: 400 });
  }

  await env.DB.prepare(`UPDATE bookings SET status = ? WHERE id = ?`)
    .bind(body.status, body.id)
    .run();

  return Response.json({ ok: true });
}

export async function DELETE(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = new URL(request.url).searchParams.get("id");
  if (!id) {
    return Response.json({ error: "Booking id required." }, { status: 400 });
  }

  await env.DB.prepare(`DELETE FROM bookings WHERE id = ?`).bind(id).run();
  return Response.json({ ok: true });
}
