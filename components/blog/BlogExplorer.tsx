"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Search, Sparkles } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import type { BlogCategory, BlogPost } from "@/data/blog";
import { SITE_CONFIG } from "@/data/site";

type PostCardItem = Omit<BlogPost, "source" | "headings">;

const DEFAULT_CATEGORIES: BlogCategory[] = [
  "JavaScript & Web",
  "Backend & Infra",
  "AI & Engineering",
  "Life & Stories",
];

const POSTS_PER_PAGE = 6;

export function BlogExplorer({ posts }: { posts: PostCardItem[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>(
    "All"
  );
  const [currentPage, setCurrentPage] = useState(1);
  const gridTopRef = useRef<HTMLDivElement | null>(null);

  const categories = useMemo<( "All" | BlogCategory )[]>(() => {
    const seen = new Set<string>(DEFAULT_CATEGORIES);
    for (const p of posts) {
      if (p.category) seen.add(p.category);
    }
    return ["All", ...Array.from(seen)];
  }, [posts]);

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
    selectedCategory === "All" &&
    !query.trim() &&
    currentPage === 1 &&
    Boolean(featuredPost);

  const gridPool =
    selectedCategory === "All" && !query.trim() && featuredPost
      ? filteredPosts.filter((p) => p.slug !== featuredPost.slug)
      : filteredPosts;

  const totalPages = Math.max(1, Math.ceil(gridPool.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = gridPool.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  const goToPage = (page: number) => {
    const target = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(target);
    gridTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      ref={gridTopRef}
      className="mx-auto max-w-[1280px] scroll-mt-24 px-5 py-8 sm:px-8 md:py-10 lg:px-12 lg:py-[60px]"
    >
      {/* Clean Single-Row Search & Category Bar */}
      <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setCurrentPage(1);
                }}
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
            onChange={(e) => {
              setQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search articles..."
            aria-label="Search blog posts"
            className="w-full rounded-full border border-[#5409DA]/15 bg-white py-2.5 pr-4 pl-10 font-body text-sm text-light-on-surface placeholder-light-on-surface-muted shadow-2xs transition-colors focus:border-[#5409DA]/50 focus:outline-none dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface dark:placeholder-dark-on-surface-muted dark:focus:border-[#FBBF24]/50"
          />
        </div>
      </div>

      {/* Featured Article Spotlight */}
      {showFeaturedBanner && featuredPost && (
        <article className="soft-card mb-10 grid grid-cols-1 items-center gap-6 overflow-hidden bg-white p-5 sm:p-7 lg:grid-cols-12 lg:gap-8 dark:bg-dark-surface-elevated">
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="group relative aspect-video min-w-0 overflow-hidden rounded-md bg-light-surface-secondary lg:col-span-6 dark:bg-dark-surface-secondary"
          >
            <Image
              src={featuredPost.metadata.imageUrl || "/shubhadip-og.png"}
              alt={featuredPost.metadata.title}
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              priority
              className="object-cover transition-transform duration-image-hover group-hover:scale-[1.02]"
            />
          </Link>

          <div className="flex min-w-0 flex-col gap-3.5 lg:col-span-6">
            <span className="inline-flex w-fit items-center gap-1 rounded-full bg-accent-soft px-3 py-1 font-label text-[11px] font-semibold uppercase text-light-primary dark:bg-white/10 dark:text-dark-primary">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Latest Article
            </span>

            <Link href={`/blog/${featuredPost.slug}`} className="group inline-block">
              <h2 className="font-headline text-2xl font-semibold tracking-tight text-light-on-surface transition-colors group-hover:text-light-primary dark:text-dark-on-surface dark:group-hover:text-dark-primary">
                {featuredPost.metadata.title}
              </h2>
            </Link>

            <p className="line-clamp-2 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {featuredPost.metadata.summary}
            </p>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-violet-100 pt-4 dark:border-white/10">
              <ActionButton
                href={`/blog/${featuredPost.slug}`}
                variant="violet"
                size="sm"
              >
                Read Article
              </ActionButton>

              <div className="flex items-center gap-2.5">
                <div className="relative h-7 w-7 overflow-hidden rounded-full ring-1 ring-violet-100 dark:ring-white/10">
                  <Image
                    src={SITE_CONFIG.avatarUrl}
                    alt={SITE_CONFIG.name}
                    fill
                    sizes="28px"
                    className="object-cover"
                  />
                </div>
                <time
                  dateTime={featuredPost.metadata.publishedAt}
                  className="font-body text-xs tabular-nums text-light-on-surface-muted dark:text-dark-on-surface-muted"
                >
                  {featuredPost.metadata.publishedAt}
                </time>
              </div>
            </div>
          </div>
        </article>
      )}

      {/* Clean Minimal Editorial Grid */}
      {paginatedPosts.length === 0 ? (
        <div className="soft-card bg-white p-12 text-center dark:bg-dark-surface-elevated">
          <p className="font-headline text-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
            No matching articles found.
          </p>
          <p className="mt-1.5 font-body text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
            Try clearing your search or picking another category.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {paginatedPosts.map((post) => (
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
                    <Link href={`/blog/${post.slug}`}>
                      <h3 className="line-clamp-2 font-headline text-lg font-semibold leading-snug text-light-on-surface transition-colors group-hover:text-light-primary dark:text-dark-on-surface dark:group-hover:text-dark-primary">
                        {post.metadata.title}
                      </h3>
                    </Link>

                    <p className="line-clamp-2 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {post.metadata.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-violet-100 px-6 py-4 dark:border-white/10">
                  <ActionButton
                    href={`/blog/${post.slug}`}
                    variant="violet"
                    size="sm"
                  >
                    Read More
                  </ActionButton>

                  <time
                    dateTime={post.metadata.publishedAt}
                    className="font-body text-xs tabular-nums text-light-on-surface-muted dark:text-dark-on-surface-muted"
                  >
                    {post.metadata.publishedAt}
                  </time>
                </div>
              </article>
            ))}
          </div>

          {/* Clean Pagination Controls */}
          {totalPages > 1 && (
            <nav
              aria-label="Blog Pagination"
              className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.06] pt-6 dark:border-white/10"
            >
              <p className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Page <strong className="text-light-on-surface dark:text-white">{safePage}</strong> of{" "}
                <strong className="text-light-on-surface dark:text-white">{totalPages}</strong>
                {" "}({gridPool.length} articles)
              </p>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => goToPage(safePage - 1)}
                  disabled={safePage === 1}
                  aria-label="Previous page"
                  className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-black/[0.08] bg-white px-3.5 font-label text-xs font-medium text-light-on-surface transition-colors hover:border-[#5409DA]/40 hover:text-light-primary disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:bg-dark-surface-elevated dark:text-white"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Previous</span>
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (pageNum) => {
                    const isCurrent = pageNum === safePage;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => goToPage(pageNum)}
                        aria-label={`Page ${pageNum}`}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full font-label text-xs font-semibold tabular-nums transition-colors ${
                          isCurrent
                            ? "bg-[#5409DA] text-white shadow-xs dark:bg-[#C4B5FD] dark:text-[#0D0A16]"
                            : "border border-black/[0.08] bg-white text-light-on-surface-muted hover:border-[#5409DA]/35 hover:text-light-on-surface dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted dark:hover:text-white"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  }
                )}

                <button
                  type="button"
                  onClick={() => goToPage(safePage + 1)}
                  disabled={safePage === totalPages}
                  aria-label="Next page"
                  className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-black/[0.08] bg-white px-3.5 font-label text-xs font-medium text-light-on-surface transition-colors hover:border-[#5409DA]/40 hover:text-light-primary disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:bg-dark-surface-elevated dark:text-white"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
