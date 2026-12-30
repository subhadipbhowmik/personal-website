import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const CANONICAL_HOST = "shubhadipbhowmik.in";
const WWW_HOST = "www.shubhadipbhowmik.in";

const PERMANENT_PATH_REDIRECTS: Record<string, string> = {
  "/digital-notes": "/notes/",
  "/digital-notes/": "/notes/",
  "/story": "/my-journey/",
  "/story/": "/my-journey/",
  "/my-projects": "/projects/",
  "/my-projects/": "/projects/",
};

function isFilePath(pathname: string): boolean {
  return /\/[^/]+\.[a-z0-9]+$/i.test(pathname);
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl;
  const hostHeader = (
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    url.host
  )
    .split(",")[0]
    .trim()
    .toLowerCase();
  const hostname = hostHeader.split(":")[0];
  const forwardedProto = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    .trim()
    .toLowerCase();
  const protocol = forwardedProto ? `${forwardedProto}:` : url.protocol;

  const isProdDomain = hostname === CANONICAL_HOST || hostname === WWW_HOST;
  const needsHostRedirect = hostname === WWW_HOST;
  const needsHttpsRedirect = isProdDomain && protocol === "http:";

  const originalPath = url.pathname;
  let targetPath = originalPath;

  const legacyTarget = PERMANENT_PATH_REDIRECTS[originalPath];
  if (legacyTarget) {
    targetPath = legacyTarget;
  } else if (originalPath.startsWith("/my-projects/")) {
    const rest = originalPath.slice("/my-projects/".length);
    const normalizedRest = rest.endsWith("/") ? rest : `${rest}/`;
    targetPath = `/projects/${normalizedRest}`;
  } else if (
    (needsHostRedirect || needsHttpsRedirect) &&
    originalPath !== "/" &&
    !originalPath.endsWith("/") &&
    !originalPath.startsWith("/api/") &&
    !isFilePath(originalPath)
  ) {
    // Normalize trailing slash in the same single hop when redirecting host/protocol.
    targetPath = `${originalPath}/`;
  }

  const needsPathRedirect = targetPath !== originalPath;

  if (needsHostRedirect || needsHttpsRedirect || needsPathRedirect) {
    const target = new URL(url.toString());
    if (isProdDomain) {
      target.protocol = "https:";
      target.host = CANONICAL_HOST;
      target.port = "";
    }
    target.pathname = targetPath;
    return NextResponse.redirect(target, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
