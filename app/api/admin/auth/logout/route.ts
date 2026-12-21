import { buildSessionCookieHeader } from "@/lib/auth/edge-auth";

export async function POST() {
  return Response.json(
    { ok: true },
    {
      status: 200,
      headers: {
        "Set-Cookie": buildSessionCookieHeader("", true),
      },
    }
  );
}
