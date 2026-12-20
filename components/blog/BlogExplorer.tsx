"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search, Sparkles } from "lucide-react";
import type { BlogCategory, BlogPost } from "@/data/blog";
import { SITE_CONFIG } from "@/data/site";

type PostCardItem = Omit<BlogPost, "source" | "headings">;

const CATEGORIES: ("All" | BlogCategory)[] = [
  "All",
  "JavaScript & Web",
  "Backend & Infra",
  "AI & Engineering",
  "Life & Stories",
];

export function BlogExplorer({ posts }: { posts: PostCardItem[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>(
    "All"
  );

  const featuredPost = posts[0];

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.metadata.title.toLowerCase().includes(q) ||
        post.metadata.summary.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [posts, query, selectedCategory]);

  const showFeaturedBanner =
    selectedCategory === "All" && !query.trim() && featuredPost;
  const gridPosts = showFeaturedBanner
    ? filteredPosts.filter((p) => p.slug !== featuredPost.slug)
    : filteredPosts;

  return (
    <div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 md:py-10 lg:px-12 lg:py-[60px]">
      {/* Clean Single-Row Search & Category Bar */}
      <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 font-label text-xs font-medium transition-all duration-150 ${
                  active
                    ? "bg-[#5409DA] text-white shadow-xs dark:bg-[#C4B5FD] dark:text-[#0D0A16]"
                    : "border border-[#5409DA]/15 bg-white text-light-on-surface-muted hover:border-[#D97706]/40 hover:text-light-on-surface dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted dark:hover:text-dark-on-surface"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-light-on-surface-muted dark:text-dark-on-surface-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search blog posts"
            className="w-full rounded-full border border-[#5409DA]/15 bg-white py-2.5 pr-4 pl-10 font-body text-sm text-light-on-surface placeholder-light-on-surface-muted shadow-2xs transition-colors focus:border-[#5409DA]/50 focus:outline-none dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface dark:placeholder-dark-on-surface-muted dark:focus:border-[#FBBF24]/50"
          />
        </div>
      </div>

      {/* Featured Article Spotlight */}
      {showFeaturedBanner && (
        <Link
          href={`/blog/${featuredPost.slug}`}
          className="soft-card group mb-10 grid grid-cols-1 items-center gap-6 overflow-hidden bg-white p-5 sm:p-7 lg:grid-cols-12 lg:gap-8 dark:bg-dark-surface-elevated"
        >
          <div className="relative aspect-video min-w-0 overflow-hidden rounded-md bg-light-surface-secondary lg:col-span-6 dark:bg-dark-surface-secondary">
            <Image
              src={featuredPost.metadata.imageUrl || "/shubhadip-og.png"}
              alt={featuredPost.metadata.title}
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              priority
              className="object-cover transition-transform duration-image-hover group-hover:scale-[1.02]"
            />
          </div>

          <div className="flex min-w-0 flex-col gap-3.5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-3 py-1 font-label text-[11px] font-semibold uppercase text-light-primary dark:bg-white/10 dark:text-dark-primary">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Latest Article
              </span>
              <span className="rounded-full bg-light-surface-secondary px-3 py-1 font-label text-[11px] font-medium text-light-on-surface-muted dark:bg-dark-surface-secondary dark:text-dark-on-surface-muted">
                {featuredPost.category}
              </span>
            </div>

            <h2 className="font-headline text-2xl font-semibold tracking-tight text-light-on-surface transition-colors group-hover:text-light-primary dark:text-dark-on-surface dark:group-hover:text-dark-primary">
              {featuredPost.metadata.title}
            </h2>

            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {featuredPost.metadata.summary}
            </p>

            <div className="mt-2 flex items-center justify-between border-t border-violet-100 pt-4 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="relative h-8 w-8 overflow-hidden rounded-full ring-2 ring-violet-100 dark:ring-white/10">
                  <Image
                    src={SITE_CONFIG.avatarUrl}
                    alt={SITE_CONFIG.name}
                    fill
                    sizes="32px"
                    className="object-cover"
                  />
                </div>
                <div className="text-xs">
                  <p className="font-medium text-light-on-surface dark:text-dark-on-surface">
                    {featuredPost.metadata.author || SITE_CONFIG.name}
                  </p>
                  <p className="text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {featuredPost.metadata.publishedAt} ·{" "}
                    {featuredPost.readingTimeMinutes} min read
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-4 py-1.5 font-label text-xs font-semibold text-light-primary dark:bg-white/10 dark:text-dark-primary">
                <span>Read Article</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </Link>
      )}

      {/* Clean Editorial Grid */}
      {gridPosts.length === 0 ? (
        <div className="soft-card bg-white p-12 text-center dark:bg-dark-surface-elevated">
          <p className="font-headline text-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
            No matching articles found.
          </p>
          <p className="mt-1.5 font-body text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
            Try clearing your search or picking another category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gridPosts.map((post) => (
            <article
              key={post.slug}
              className="soft-card group flex flex-col justify-between overflow-hidden bg-white dark:bg-dark-surface-elevated"
            >
              <div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative block aspect-video w-full overflow-hidden bg-light-surface-secondary dark:bg-dark-surface-secondary"
                >
                  <Image
                    src={post.metadata.imageUrl || "/shubhadip-og.png"}
                    alt={post.metadata.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                    className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex flex-col gap-2.5 p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-accent-soft px-3 py-0.5 font-label text-[11px] font-semibold text-light-primary dark:bg-white/10 dark:text-dark-primary">
                      {post.category}
                    </span>
                    <span className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {post.readingTimeMinutes} min read
                    </span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="font-headline text-lg font-semibold leading-snug text-light-on-surface transition-colors group-hover:text-light-primary dark:text-dark-on-surface dark:group-hover:text-dark-primary">
                      {post.metadata.title}
                    </h3>
                  </Link>

                  <p className="line-clamp-3 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {post.metadata.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-violet-100 px-6 py-4 dark:border-white/10">
                <time
                  dateTime={post.metadata.publishedAt}
                  className="font-body text-xs tabular-nums text-light-on-surface-muted dark:text-dark-on-surface-muted"
                >
                  {post.metadata.publishedAt}
                </time>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 font-label text-xs font-semibold text-light-primary hover:underline dark:text-dark-primary"
                >
                  <span>Read more</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
