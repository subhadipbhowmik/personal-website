import { env } from "cloudflare:workers";
import {
  buildSessionCookieHeader,
  hashPassword,
  requireAdmin,
  signAdminToken,
  verifyPassword,
} from "@/lib/auth/edge-auth";

interface AdminSecretRow {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  password_salt: string;
  token_version: number;
}

export async function POST(request: Request) {
  const session = await requireAdmin(request);
  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const currentPassword =
    typeof body.currentPassword === "string" ? body.currentPassword : "";
  const newPassword =
    typeof body.newPassword === "string" ? body.newPassword : "";

  if (!currentPassword || newPassword.length < 10) {
    return Response.json(
      { error: "Current password and a new password (min 10 chars) are required." },
      { status: 400 }
    );
  }

  const row = await env.DB.prepare(
    `SELECT id, name, email, password_hash, password_salt, token_version FROM admin_users WHERE id = ? LIMIT 1`
  )
    .bind(session.id)
    .first<AdminSecretRow>();

  if (!row) {
    return Response.json({ error: "Account not found." }, { status: 404 });
  }

  const ok = await verifyPassword(currentPassword, row.password_hash, row.password_salt);
  if (!ok) {
    return Response.json({ error: "Current password is incorrect." }, { status: 400 });
  }

  const next = await hashPassword(newPassword);
  const nextVersion = row.token_version + 1;
  const now = new Date().toISOString();

  await env.DB.prepare(
    `UPDATE admin_users
     SET password_hash = ?, password_salt = ?, token_version = ?, updated_at = ?
     WHERE id = ?`
  )
    .bind(next.hash, next.salt, nextVersion, now, row.id)
    .run();

  const newToken = await signAdminToken({
    id: row.id,
    name: row.name,
    email: row.email,
    token_version: nextVersion,
  });

  return Response.json(
    { ok: true },
    {
      status: 200,
      headers: {
        "Set-Cookie": buildSessionCookieHeader(newToken, false),
      },
    }
  );
}
