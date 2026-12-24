import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

/**
 * Resolves a site-relative path or full URL to an absolute Open Graph URL,
 * falling back to the homepage Open Graph image when no custom raster image is set.
 */
export function resolveOgImageUrl(pathOrUrl?: string | null): string {
  const trimmed = pathOrUrl?.trim();
  if (!trimmed || /\.svg(?:$|\?)/i.test(trimmed)) {
    return `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`;
  }
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  const normalizedPath = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return `${SITE_CONFIG.url}${normalizedPath}`;
}

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  imageAlt?: string;
  robots?: Metadata["robots"];
}

/**
 * Builds complete Next.js page metadata including canonical URL, Open Graph,
 * and Twitter Card tags with automatic fallback to the homepage OG image.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  robots,
}: BuildPageMetadataInput): Metadata {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const normalizedPath =
    cleanPath === "/" ? "/" : cleanPath.endsWith("/") ? cleanPath : `${cleanPath}/`;
  const canonicalUrl = `${SITE_CONFIG.url}${normalizedPath}`;
  const ogImageUrl = resolveOgImageUrl(image);
  const fullTitle = title.includes(SITE_CONFIG.name)
    ? title
    : `${title} | ${SITE_CONFIG.name}`;

  return {
    title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt || fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImageUrl],
    },
    ...(robots ? { robots } : {}),
  };
}
