import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Clock,
  List,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { MosaicHexOverlay } from "@/components/ui/SectionBackgrounds";
import { getAllBlogSlugs, getBlogPosts, getPost } from "@/data/blog";
import { SITE_CONFIG } from "@/data/site";
import { formatDate } from "@/lib/utils";

export async function generateStaticParams() {
  const slugs = getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) return undefined;

  const {
    title,
    publishedAt: publishedTime,
    summary: description,
    imageUrl,
    tags = [],
  } = post.metadata;

  const ogImage = imageUrl
    ? `${SITE_CONFIG.url}${imageUrl}`
    : `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`;

  const seoTitle =
    title.length + 20 <= 60
      ? title
      : title.length <= 60
        ? { absolute: title }
        : { absolute: `${title.slice(0, 57).trimEnd()}...` };

  const seoDescription =
    description.length <= 150
      ? description
      : `${description.slice(0, 147).trimEnd()}...`;

  return {
    title: seoTitle,
    description: seoDescription,
    keywords: tags.join(", "),
    openGraph: {
      title,
      description: seoDescription,
      type: "article",
      publishedTime,
      url: `${SITE_CONFIG.url}/blog/${post.slug}/`,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: seoDescription,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([getPost(slug), getBlogPosts()]);

  if (!post) {
    notFound();
  }

  const relatedPosts = allPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const currentUrl = `${SITE_CONFIG.url}/blog/${post.slug}/`;
  const shareLinks = [
    {
      label: "Share on X",
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(post.metadata.title)}`,
    },
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`,
    },
    {
      label: "WhatsApp",
      href: `https://api.whatsapp.com/send?text=${encodeURIComponent(post.metadata.title)}%20${encodeURIComponent(currentUrl)}`,
    },
    {
      label: "Reddit",
      href: `https://www.reddit.com/submit?url=${encodeURIComponent(currentUrl)}&title=${encodeURIComponent(post.metadata.title)}`,
    },
  ];

  return (
    <main className="bg-[#FAF9FE] py-8 md:py-10 lg:py-[60px] dark:bg-[#0D0A16]">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: post.metadata.imageUrl
              ? `${SITE_CONFIG.url}${post.metadata.imageUrl}`
              : `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`,
            url: currentUrl,
            author: {
              "@type": "Person",
              name: SITE_CONFIG.name,
            },
            publisher: {
              "@type": "Organization",
              name: SITE_CONFIG.name,
              logo: {
                "@type": "ImageObject",
                url: `${SITE_CONFIG.url}${SITE_CONFIG.avatarUrl}`,
              },
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": currentUrl,
            },
          }),
        }}
      />

      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 rounded-full border border-violet-200/70 bg-white px-4 py-1.5 font-label text-xs font-medium text-light-on-surface-muted shadow-2xs transition-colors hover:text-light-primary dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted dark:hover:text-dark-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Articles</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Main Article Column (Clean unboxed editorial canvas) */}
          <div className="min-w-0 lg:col-span-8">
            <header className="mb-8 flex flex-col gap-4 border-b border-violet-100 pb-8 dark:border-white/10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-accent-soft px-3.5 py-1 font-label text-[11px] font-semibold uppercase text-light-primary dark:bg-white/10 dark:text-dark-primary">
                    {post.category}
                  </span>
                  {post.metadata.tags?.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-light-surface-secondary px-3 py-1 font-label text-[11px] text-light-on-surface-muted dark:bg-dark-surface-secondary dark:text-dark-on-surface-muted"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <h1 className="font-display text-2xl leading-tight font-semibold tracking-tight text-balance text-light-on-surface sm:text-3xl lg:text-4xl dark:text-dark-on-surface">
                  {post.metadata.title}
                </h1>

                {post.metadata.summary && (
                  <p className="font-body text-base leading-relaxed text-pretty text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {post.metadata.summary}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-violet-100 dark:ring-white/10">
                      <Image
                        src={SITE_CONFIG.avatarUrl}
                        alt={SITE_CONFIG.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-headline text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                        {post.metadata.author || SITE_CONFIG.name}
                      </p>
                      <p className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                        Developer &amp; Designer
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {post.metadata.publishedAt && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-secondary px-3 py-1 dark:bg-dark-surface-secondary">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <time dateTime={post.metadata.publishedAt}>
                          {formatDate(post.metadata.publishedAt)}
                        </time>
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-secondary px-3 py-1 dark:bg-dark-surface-secondary">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{post.readingTimeMinutes} min read</span>
                    </span>
                  </div>
                </div>
              </header>

              {/* Cover Banner */}
              {post.metadata.imageUrl && (
                <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-md bg-light-surface-secondary dark:bg-dark-surface-secondary">
                  <Image
                    src={post.metadata.imageUrl}
                    alt={post.metadata.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 760px"
                    priority
                    className="object-cover"
                  />
                </div>
              )}

              {/* Article Content */}
              <article
                className="prose prose-neutral max-w-none prose-headings:font-headline prose-headings:tracking-tight prose-a:text-[#5409DA] prose-img:rounded-md dark:prose-invert dark:prose-a:text-[#C4B5FD]"
                dangerouslySetInnerHTML={{ __html: post.source }}
              />

              {/* Share Bar */}
              <footer className="mt-12 border-t border-violet-100 pt-8 dark:border-white/10">
                <p className="mb-3 font-label text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  Share This Article
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {shareLinks.map((share) => (
                    <a
                      key={share.label}
                      href={share.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-violet-200/70 bg-light-surface px-4 py-2 font-label text-xs font-medium text-light-on-surface transition-colors hover:border-electric-violet/40 hover:text-light-primary dark:border-white/10 dark:bg-dark-surface-secondary dark:text-dark-on-surface dark:hover:text-dark-primary"
                    >
                      {share.label}
                    </a>
                  ))}
                </div>
              </footer>
          </div>

          {/* Sticky Editorial Sidebar */}
          <aside className="flex min-w-0 flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4">
            {/* 1. Contact / Work With Me CTA Card */}
            <div className="soft-card relative overflow-hidden bg-gradient-to-br from-[#F2ECFF] via-[#FAF7F2] to-[#FFF4E8] p-6 dark:from-[#1D1636] dark:via-[#171226] dark:to-[#221916]">
              <MosaicHexOverlay />
              <div className="relative flex flex-col gap-3.5">
                <span className="inline-flex w-fit rounded-md bg-white/90 px-2.5 py-0.5 font-label text-[11px] font-semibold uppercase tracking-wider text-[#B45309] shadow-2xs dark:bg-white/10 dark:text-[#FBBF24]">
                  Work With Me
                </span>
                <h2 className="font-headline text-xl font-semibold text-light-on-surface dark:text-white">
                  Building a Web App or Product?
                </h2>
                <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-white/85">
                  I help founders and teams design and ship fast, scalable web
                  products. Let&apos;s discuss your next idea.
                </p>

                <div className="mt-2 flex flex-col gap-2.5">
                  <ActionButton
                    href={SITE_CONFIG.calBookingUrl}
                    variant="violet"
                    external
                    className="w-full justify-center"
                  >
                    Book a 1:1 Call
                  </ActionButton>

                  <ActionButton
                    href={SITE_CONFIG.topmateUrl}
                    variant="light"
                    external
                    className="w-full justify-center"
                  >
                    Topmate 1:1 Session
                  </ActionButton>

                  {/* Grouped Call & WhatsApp Action Pair */}
                  <div className="grid grid-cols-2 overflow-hidden rounded-full border border-violet-200/80 bg-white/95 shadow-2xs dark:border-white/15 dark:bg-white/10">
                    <a
                      href={`tel:${SITE_CONFIG.phone}`}
                      className="inline-flex items-center justify-center gap-1.5 border-r border-violet-200/70 px-3 py-2.5 font-label text-xs font-medium text-light-on-surface transition-colors hover:bg-violet-50/80 hover:text-light-primary dark:border-white/15 dark:text-white dark:hover:bg-white/15"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#5409DA] dark:text-[#C4B5FD]" aria-hidden="true" />
                      <span>Call</span>
                    </a>
                    <a
                      href={SITE_CONFIG.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 font-label text-xs font-medium text-light-on-surface transition-colors hover:bg-amber-50/90 hover:text-[#B45309] dark:text-white dark:hover:bg-white/15 dark:hover:text-[#FBBF24]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#D97706] dark:text-[#FBBF24]" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>

                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-black/[0.08] bg-white/95 px-4 py-2.5 font-label text-xs font-medium text-light-on-surface shadow-2xs transition-colors hover:border-[#5409DA]/30 hover:text-light-primary dark:border-white/15 dark:bg-white/15 dark:text-white dark:hover:bg-white/25"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email ({SITE_CONFIG.email})</span>
                  </a>
                </div>
              </div>
            </div>

            {/* 2. On This Page (Table of Contents) */}
            {post.headings.length > 0 && (
              <div className="soft-card bg-white p-6 dark:bg-dark-surface-elevated">
                <div className="mb-3.5 flex items-center gap-2">
                  <List
                    className="h-4 w-4 text-light-primary dark:text-dark-primary"
                    aria-hidden="true"
                  />
                  <h2 className="font-headline text-sm font-semibold uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface">
                    On This Page
                  </h2>
                </div>
                <nav aria-label="Table of Contents" className="flex flex-col gap-1.5">
                  {post.headings.map((heading) => (
                    <a
                      key={heading.id}
                      href={`#${heading.id}`}
                      className={`rounded-xl px-2.5 py-1.5 font-body text-xs leading-snug text-light-on-surface-muted transition-colors hover:bg-violet-50 hover:text-light-primary dark:text-dark-on-surface-muted dark:hover:bg-white/5 dark:hover:text-dark-primary ${
                        heading.level === 3 ? "pl-5" : "font-medium"
                      }`}
                    >
                      {heading.text}
                    </a>
                  ))}
                </nav>
              </div>
            )}

            {/* 3. Continue Reading */}
            <div className="soft-card bg-white p-6 dark:bg-dark-surface-elevated">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-headline text-sm font-semibold uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface">
                  Keep Reading
                </h2>
                <Link
                  href="/blog"
                  className="font-label text-xs font-medium text-light-primary hover:underline dark:text-dark-primary"
                >
                  View all
                </Link>
              </div>
              <div className="flex flex-col gap-3">
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="group flex items-start gap-3 rounded-md p-2 transition-colors hover:bg-[#F5F1FF] dark:hover:bg-white/5"
                  >
                    <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-md bg-light-surface-secondary dark:bg-dark-surface-secondary">
                      <Image
                        src={rel.metadata.imageUrl || "/shubhadip-og.png"}
                        alt={rel.metadata.title}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 font-headline text-xs font-semibold text-light-on-surface transition-colors group-hover:text-light-primary dark:text-dark-on-surface dark:group-hover:text-dark-primary">
                        {rel.metadata.title}
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                        {rel.readingTimeMinutes} min read
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
