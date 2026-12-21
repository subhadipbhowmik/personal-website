export interface ExtractedHeading {
  id: string;
  text: string;
  level: number;
}

export const BLOG_CATEGORIES = [
  "JavaScript & Web",
  "AI & Engineering",
  "Backend & Infra",
  "Cloud & DevOps",
  "Life & Stories",
  "Career & Growth",
  "Projects & Tools",
] as const;

export function sanitizeSlug(raw: string): string {
  return String(raw || "")
    .toLowerCase()
    .trim()
    .replace(/['"`]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function truncateSeo(text: string, maxLength: number): string {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= maxLength) return clean;
  return clean.slice(0, Math.max(0, maxLength - 3)).trimEnd() + "...";
}

export function stripHtmlTags(html: string): string {
  return String(html || "")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function estimateReadingTime(html: string): number {
  const plain = stripHtmlTags(html);
  if (!plain) return 1;
  const words = plain.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function parseTags(raw: string | string[] | null | undefined): string[] {
  if (Array.isArray(raw)) {
    return Array.from(
      new Set(raw.map((t) => String(t).trim().replace(/^#/, "")).filter(Boolean))
    );
  }
  if (!raw || typeof raw !== "string") return [];
  const trimmed = raw.trim();
  if (trimmed.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return Array.from(
          new Set(parsed.map((t) => String(t).trim().replace(/^#/, "")).filter(Boolean))
        );
      }
    } catch {
      // fall through to CSV split
    }
  }
  return Array.from(
    new Set(
      trimmed
        .split(",")
        .map((t) => t.trim().replace(/^#/, ""))
        .filter(Boolean)
    )
  );
}

/**
 * Ensures every <h2> and <h3> in TipTap HTML has a clean, unique `id` and `scroll-mt-24`
 * class, returning both the enhanced HTML and structured TOC headings.
 */
export function processBlogHtmlAndHeadings(rawHtml: string): {
  html: string;
  headings: ExtractedHeading[];
} {
  const headings: ExtractedHeading[] = [];
  const seenIds = new Map<string, number>();

  const html = String(rawHtml || "").replace(
    /<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi,
    (_match, tag: string, attrs: string, inner: string) => {
      const level = Number(tag.slice(1));
      const plainText = stripHtmlTags(inner);
      if (!plainText) {
        return `<${tag}${attrs}>${inner}</${tag}>`;
      }

      const idMatch = attrs.match(/\sid=["']([^"']+)["']/i);
      const baseSlug = idMatch ? sanitizeSlug(idMatch[1]) : sanitizeSlug(plainText);
      const safeBase = baseSlug || `section-${headings.length + 1}`;
      const count = seenIds.get(safeBase) ?? 0;
      seenIds.set(safeBase, count + 1);
      const finalId = count === 0 ? safeBase : `${safeBase}-${count + 1}`;

      headings.push({ id: finalId, text: plainText, level });

      let nextAttrs = attrs.replace(/\sid=["'][^"']*["']/i, "");
      if (/\sclass=["']([^"']*)["']/i.test(nextAttrs)) {
        nextAttrs = nextAttrs.replace(
          /\sclass=["']([^"']*)["']/i,
          (_m, cls: string) =>
            cls.includes("scroll-mt-24")
              ? ` class="${cls}"`
              : ` class="${cls} scroll-mt-24"`
        );
      } else {
        nextAttrs += ' class="scroll-mt-24"';
      }

      return `<${tag} id="${finalId}"${nextAttrs}>${inner}</${tag}>`;
    }
  );

  return { html, headings };
}
