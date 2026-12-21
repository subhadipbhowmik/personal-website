import { env } from "cloudflare:workers";
import {
  buildSessionCookieHeader,
  signAdminToken,
  verifyPassword,
} from "@/lib/auth/edge-auth";

interface AdminRow {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  password_salt: string;
  token_version: number;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!email || !password) {
    return Response.json(
      { error: "Email and password are required." },
      { status: 400 }
    );
  }

  try {
    const user = await env.DB.prepare(
      `SELECT id, name, email, password_hash, password_salt, token_version
       FROM admin_users
       WHERE email = ? COLLATE NOCASE
       LIMIT 1`
    )
      .bind(email)
      .first<AdminRow>();

    if (!user) {
      return Response.json({ error: "Invalid email or password." }, { status: 401 });
    }

    const valid = await verifyPassword(password, user.password_hash, user.password_salt);
    if (!valid) {
      return Response.json({ error: "Invalid email or password." }, { status: 401 });
    }

    const now = new Date().toISOString();
    await env.DB.prepare(`UPDATE admin_users SET last_login_at = ?, updated_at = ? WHERE id = ?`)
      .bind(now, now, user.id)
      .run();

    const token = await signAdminToken({
      id: user.id,
      name: user.name,
      email: user.email,
      token_version: user.token_version,
    });

    return Response.json(
      {
        ok: true,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      },
      {
        status: 200,
        headers: {
          "Set-Cookie": buildSessionCookieHeader(token, false),
        },
      }
    );
  } catch (err) {
    console.error("ADMIN_LOGIN_ERROR:", err);
    return Response.json({ error: "Authentication service error." }, { status: 500 });
  }
}
