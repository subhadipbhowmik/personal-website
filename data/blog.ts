import compiledPosts from "./blog-data.generated.json";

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

const POSTS: BlogPost[] = compiledPosts as BlogPost[];

export async function getPost(slug: string): Promise<BlogPost | null> {
  return POSTS.find((post) => post.slug === slug) ?? null;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  return POSTS;
}

export function getAllBlogSlugs(): string[] {
  return POSTS.map((post) => post.slug);
}
