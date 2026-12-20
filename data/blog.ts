import fs from "fs";
import matter from "gray-matter";
import path from "path";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

export interface BlogMetadata {
  title: string;
  publishedAt: string;
  summary: string;
  imageUrl?: string;
  tags?: string[];
  author?: string;
}

export interface BlogHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export type BlogCategory =
  | "JavaScript & Web"
  | "Backend & Infra"
  | "AI & Engineering"
  | "Life & Stories";

export interface BlogPost {
  slug: string;
  metadata: BlogMetadata;
  category: BlogCategory;
  source: string;
  headings: BlogHeading[];
  readingTimeMinutes: number;
}

const CONTENT_DIR = path.join(process.cwd(), "content");

function getMDXFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter(
      (file) =>
        fs.statSync(path.join(dir, file)).isFile() &&
        path.extname(file) === ".mdx"
    );
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;|&/g, "and")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function addHeadingIdsAndExtract(html: string): {
  html: string;
  headings: BlogHeading[];
} {
  const headings: BlogHeading[] = [];
  const usedIds = new Map<string, number>();

  const updatedHtml = html.replace(
    /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (_match, levelStr: string, attrs: string, inner: string) => {
      const level = Number(levelStr) as 2 | 3;
      const plainText = inner.replace(/<[^>]*>/g, "").trim();
      const baseId = slugifyHeading(plainText) || `section-${headings.length + 1}`;
      const count = usedIds.get(baseId) ?? 0;
      usedIds.set(baseId, count + 1);
      const id = count === 0 ? baseId : `${baseId}-${count}`;

      if (plainText) {
        headings.push({ id, text: plainText, level });
      }

      const cleanAttrs = attrs.replace(/\s*id="[^"]*"/i, "");
      return `<h${level} id="${id}" class="scroll-mt-24"${cleanAttrs}>${inner}</h${level}>`;
    }
  );

  return { html: updatedHtml, headings };
}

export async function markdownToHTML(markdown: string): Promise<{
  html: string;
  headings: BlogHeading[];
}> {
  const result = await unified()
    .use(remarkParse)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypePrettyCode, {
      theme: {
        light: "min-light",
        dark: "min-dark",
      },
      keepBackground: false,
    })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(markdown);

  return addHeadingIdsAndExtract(result.toString());
}

function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 220));
}

function categorizePost(tags: string[]): BlogCategory {
  const lower = tags.map((t) => t.toLowerCase());
  if (
    lower.some((t) =>
      ["docker", "proxies", "load-balancers", "reverse-proxy", "payment-gateway", "api", "rest api", "google sheets"].includes(t)
    )
  ) {
    return "Backend & Infra";
  }
  if (
    lower.some((t) =>
      ["javascript", "web-development", "deno", "node.js", "nodejs", "express", "expressjs"].includes(t)
    )
  ) {
    return "JavaScript & Web";
  }
  if (
    lower.some((t) =>
      ["ai", "ai bias", "developer-productivity", "software-engineering", "silicon valley", "india tech", "final-year-project", "hirequest", "learning-tips"].includes(t)
    )
  ) {
    return "AI & Engineering";
  }
  return "Life & Stories";
}

export async function getPost(slug: string): Promise<BlogPost | null> {
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const rawFile = fs.readFileSync(filePath, "utf-8");
  const { content: rawContent, data } = matter(rawFile);
  const { html, headings } = await markdownToHTML(rawContent);

  const rawImageUrl = data.imageUrl ? String(data.imageUrl) : undefined;
  const resolvedImageUrl =
    rawImageUrl && rawImageUrl.startsWith("/")
      ? fs.existsSync(path.join(process.cwd(), "public", rawImageUrl))
        ? rawImageUrl
        : "/shubhadip-og.png"
      : rawImageUrl;

  const tags = Array.isArray(data.tags) ? data.tags.map(String) : [];

  const metadata: BlogMetadata = {
    title: String(data.title ?? slug),
    publishedAt: String(data.publishedAt ?? ""),
    summary: String(data.summary ?? ""),
    imageUrl: resolvedImageUrl,
    tags,
    author: data.author ? String(data.author) : "Shubhadip Bhowmik",
  };

  return {
    source: html,
    headings,
    category: categorizePost(tags),
    metadata,
    slug,
    readingTimeMinutes: estimateReadingTime(rawContent),
  };
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const mdxFiles = getMDXFiles(CONTENT_DIR);
  const posts = await Promise.all(
    mdxFiles.map(async (file) => {
      const slug = path.basename(file, path.extname(file));
      return getPost(slug);
    })
  );

  return posts
    .filter((post): post is BlogPost => post !== null)
    .sort((a, b) => {
      const dateA = new Date(a.metadata.publishedAt).getTime() || 0;
      const dateB = new Date(b.metadata.publishedAt).getTime() || 0;
      return dateB - dateA;
    });
}

export function getAllBlogSlugs(): string[] {
  return getMDXFiles(CONTENT_DIR).map((file) =>
    path.basename(file, path.extname(file))
  );
}
