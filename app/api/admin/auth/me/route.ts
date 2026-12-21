import { requireAdmin } from "@/lib/auth/edge-auth";

export async function GET(request: Request) {
  const user = await requireAdmin(request);
  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  return Response.json({ ok: true, user });
}
