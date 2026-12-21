import { env } from "cloudflare:workers";
import {
  buildSessionCookieHeader,
  requireAdmin,
  signAdminToken,
} from "@/lib/auth/edge-auth";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function PATCH(request: Request) {
  const session = await requireAdmin(request);
  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { name?: unknown; email?: unknown };
  try {
    body = (await request.json()) as { name?: unknown; email?: unknown };
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

  if (name.length < 2 || name.length > 100) {
    return Response.json(
      { error: "Name must be between 2 and 100 characters." },
      { status: 400 }
    );
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    return Response.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const conflict = await env.DB.prepare(
    `SELECT id FROM admin_users WHERE email = ? COLLATE NOCASE AND id != ? LIMIT 1`
  )
    .bind(email, session.id)
    .first<{ id: string }>();

  if (conflict) {
    return Response.json(
      { error: "Another admin account already uses this email." },
      { status: 409 }
    );
  }

  const now = new Date().toISOString();
  await env.DB.prepare(
    `UPDATE admin_users SET name = ?, email = ?, updated_at = ? WHERE id = ?`
  )
    .bind(name, email, now, session.id)
    .run();

  const updatedToken = await signAdminToken({
    id: session.id,
    name,
    email,
    token_version: session.token_version,
  });

  return Response.json(
    {
      ok: true,
      user: {
        id: session.id,
        name,
        email,
      },
    },
    {
      status: 200,
      headers: {
        "Set-Cookie": buildSessionCookieHeader(updatedToken, false),
      },
    }
  );
}
