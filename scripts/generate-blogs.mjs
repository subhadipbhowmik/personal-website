import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

const ROOT_DIR = process.cwd();
const CONTENT_DIR = path.join(ROOT_DIR, "content");
const OUTPUT_FILE = path.join(ROOT_DIR, "data", "blog-data.generated.json");

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;|&/g, "and")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function addHeadingIdsAndExtract(html) {
  const headings = [];
  const usedIds = new Map();

  const updatedHtml = html.replace(
    /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (_match, levelStr, attrs, inner) => {
      const level = Number(levelStr);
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

async function markdownToHTML(markdown) {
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

function estimateReadingTime(text) {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 220));
}

function categorizePost(tags) {
  const lower = tags.map((t) => t.toLowerCase());
  if (
    lower.some((t) =>
      [
        "docker",
        "proxies",
        "load-balancers",
        "reverse-proxy",
        "payment-gateway",
        "api",
        "rest api",
        "google sheets",
      ].includes(t)
    )
  ) {
    return "Backend & Infra";
  }
  if (
    lower.some((t) =>
      [
        "javascript",
        "web-development",
        "deno",
        "node.js",
        "nodejs",
        "express",
        "expressjs",
      ].includes(t)
    )
  ) {
    return "JavaScript & Web";
  }
  if (
    lower.some((t) =>
      [
        "ai",
        "ai bias",
        "developer-productivity",
        "software-engineering",
        "silicon valley",
        "india tech",
        "final-year-project",
        "hirequest",
        "learning-tips",
      ].includes(t)
    )
  ) {
    return "AI & Engineering";
  }
  return "Life & Stories";
}

async function main() {
  if (!fs.existsSync(CONTENT_DIR)) {
    fs.writeFileSync(OUTPUT_FILE, "[]", "utf-8");
    return;
  }

  const mdxFiles = fs
    .readdirSync(CONTENT_DIR)
    .filter(
      (file) =>
        fs.statSync(path.join(CONTENT_DIR, file)).isFile() &&
        path.extname(file) === ".mdx"
    );

  const posts = await Promise.all(
    mdxFiles.map(async (file) => {
      const slug = path.basename(file, path.extname(file));
      const rawFile = fs.readFileSync(path.join(CONTENT_DIR, file), "utf-8");
      const { content: rawContent, data } = matter(rawFile);
      const { html, headings } = await markdownToHTML(rawContent);

      const rawImageUrl = data.imageUrl ? String(data.imageUrl) : undefined;
      const resolvedImageUrl =
        rawImageUrl && rawImageUrl.startsWith("/")
          ? fs.existsSync(path.join(ROOT_DIR, "public", rawImageUrl))
            ? rawImageUrl
            : "/shubhadip-og.png"
          : rawImageUrl;

      const tags = Array.isArray(data.tags) ? data.tags.map(String) : [];

      return {
        slug,
        source: html,
        headings,
        category: categorizePost(tags),
        readingTimeMinutes: estimateReadingTime(rawContent),
        metadata: {
          title: String(data.title ?? slug),
          publishedAt: String(data.publishedAt ?? ""),
          summary: String(data.summary ?? ""),
          imageUrl: resolvedImageUrl,
          tags,
          author: data.author ? String(data.author) : "Shubhadip Bhowmik",
        },
      };
    })
  );

  posts.sort((a, b) => {
    const dateA = new Date(a.metadata.publishedAt).getTime() || 0;
    const dateB = new Date(b.metadata.publishedAt).getTime() || 0;
    return dateB - dateA;
  });

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(posts, null, 2), "utf-8");
  console.log(`Generated ${posts.length} blog posts into ${OUTPUT_FILE}`);
}

main().catch((err) => {
  console.error("Failed to compile MDX blog posts:", err);
  process.exit(1);
});
