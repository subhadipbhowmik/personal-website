import { env } from "cloudflare:workers";

function inferContentType(key: string): string {
  const lower = key.toLowerCase();
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".gif")) return "image/gif";
  if (lower.endsWith(".svg")) return "image/svg+xml";
  if (lower.endsWith(".ico")) return "image/x-icon";
  if (lower.endsWith(".avif")) return "image/avif";
  if (lower.endsWith(".pdf")) return "application/pdf";
  return "application/octet-stream";
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ key: string[] }> }
) {
  const { key } = await context.params;
  if (!Array.isArray(key) || key.length === 0) {
    return new Response("Not Found", { status: 404 });
  }

  const objectKey = key.map((seg) => decodeURIComponent(seg)).join("/");
  if (!objectKey || objectKey.includes("..")) {
    return new Response("Bad Request", { status: 400 });
  }

  try {
    const object = await env.MEDIA_BUCKET.get(objectKey);
    if (!object) {
      return new Response("Not Found", { status: 404 });
    }

    const headers = new Headers();
    object.writeHttpMetadata(headers);
    if (!headers.get("content-type")) {
      headers.set("content-type", inferContentType(objectKey));
    }
    headers.set("etag", object.httpEtag);
    headers.set("cache-control", "public, max-age=31536000, immutable");
    headers.set("x-content-type-options", "nosniff");
    headers.set("cross-origin-resource-policy", "cross-origin");

    // Prevent script execution if SVG is opened directly in a top-level tab
    if (headers.get("content-type")?.includes("svg")) {
      headers.set("content-security-policy", "sandbox; default-src 'none'; style-src 'unsafe-inline';");
    }

    return new Response(object.body, {
      status: 200,
      headers,
    });
  } catch (err) {
    console.error("MEDIA_GET_ERROR:", err);
    return new Response("Failed to load media", { status: 500 });
  }
}
