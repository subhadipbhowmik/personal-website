import { env } from "cloudflare:workers";
import { requireAdmin } from "@/lib/auth/edge-auth";

export interface SubmissionRow {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  user_agent: string | null;
  status: "New" | "Replied" | "Archived";
  admin_notes: string;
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

  const conditions: string[] = [];
  const params: unknown[] = [];

  if (statusFilter === "New" || statusFilter === "Replied" || statusFilter === "Archived") {
    conditions.push(`status = ?`);
    params.push(statusFilter);
  }
  if (query) {
    conditions.push(
      `(LOWER(name) LIKE ? OR LOWER(email) LIKE ? OR LOWER(COALESCE(phone, '')) LIKE ? OR LOWER(message) LIKE ?)`
    );
    const like = `%${query}%`;
    params.push(like, like, like, like);
  }

  let sql = `SELECT id, name, email, phone, message, user_agent, status, admin_notes, created_at, updated_at FROM contact_submissions`;
  if (conditions.length > 0) {
    sql += ` WHERE ${conditions.join(" AND ")}`;
  }
  sql += ` ORDER BY created_at DESC`;

  const [rowsRes, countsRes] = await Promise.all([
    env.DB.prepare(sql).bind(...params).all<SubmissionRow>(),
    env.DB.prepare(
      `SELECT
         COUNT(*) as total,
         SUM(CASE WHEN status = 'New' THEN 1 ELSE 0 END) as newCount,
         SUM(CASE WHEN status = 'Replied' THEN 1 ELSE 0 END) as repliedCount,
         SUM(CASE WHEN status = 'Archived' THEN 1 ELSE 0 END) as archivedCount
       FROM contact_submissions`
    ).first<{
      total: number;
      newCount: number;
      repliedCount: number;
      archivedCount: number;
    }>(),
  ]);

  return Response.json({
    ok: true,
    submissions: rowsRes.results || [],
    counts: {
      total: Number(countsRes?.total || 0),
      newCount: Number(countsRes?.newCount || 0),
      repliedCount: Number(countsRes?.repliedCount || 0),
      archivedCount: Number(countsRes?.archivedCount || 0),
    },
  });
}
