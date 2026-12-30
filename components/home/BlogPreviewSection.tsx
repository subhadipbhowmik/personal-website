import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, BookOpen, PlayCircle } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { DotPattern } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { getBlogPosts } from "@/data/blog";
import { SITE_CONFIG } from "@/data/site";

export async function BlogPreviewSection() {
  const posts = (await getBlogPosts()).slice(0, 2);

  const resourceCards = [
    {
      title: "Interview Prep Notes",
      description: "HTML, JavaScript & web fundamentals cheatsheets.",
      href: "/notes/",
      icon: BookOpen,
    },
    {
      title: "Video Tutorials",
      description: "Walkthroughs on SQL, C++, & deployment.",
      href: "/tutorials/",
      icon: PlayCircle,
    },
    {
      title: "Certifications",
      description: "Verified credentials across Cloud, Web & JS.",
      href: "/certifications/",
      icon: Award,
    },
  ];

  return (
    <section
      id="blog"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5F0FF] via-[#FAF7F2] to-[#FFF4E8] py-8 md:py-10 lg:py-[60px] dark:from-[#171226] dark:via-[#130F1D] dark:to-[#1B1413]"
    >
      <DotPattern className="fill-[#D97706]/14 [mask-image:radial-gradient(650px_circle_at_80%_20%,white,transparent)] dark:fill-[#FBBF24]/15" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-2">
            <SectionEyebrow index="06" label="Blog & Writing" tone="amber" />
            <h2 className="font-headline text-2xl font-semibold tracking-tight text-light-on-surface sm:text-3xl lg:text-[34px] dark:text-white">
              Writing &amp; Developer Notes.
            </h2>
            <p className="font-body text-base text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Practical engineering guides, study notes, and tutorials.
            </p>
          </div>

          <div className="hidden flex-wrap items-center gap-3 md:flex">
            <ActionButton
              href={SITE_CONFIG.social.freecodecamp}
              variant="light"
              external
            >
              freeCodeCamp
            </ActionButton>
            <ActionButton href="/blog/" variant="violet">
              All Blog Posts
            </ActionButton>
          </div>
        </div>

        {/* Unified Row: 2 Blog Posts (Left 8 cols) + 3 Stacked Resource Rows (Right 4 cols) */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* 2 Blog Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="soft-card group flex flex-col justify-between overflow-hidden bg-white dark:bg-dark-surface-elevated"
              >
                <div>
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="relative block aspect-video w-full overflow-hidden bg-[#F6F4FA] dark:bg-dark-surface-secondary"
                  >
                    <Image
                      src={post.metadata.imageUrl || "/shubhadip-og.png"}
                      alt={post.metadata.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="flex flex-col gap-2 p-5 sm:p-6">
                    <Link href={`/blog/${post.slug}/`}>
                      <h3 className="line-clamp-2 font-headline text-lg font-semibold leading-snug text-light-on-surface transition-colors group-hover:text-[#5409DA] dark:text-white dark:group-hover:text-[#C4B5FD]">
                        {post.metadata.title}
                      </h3>
                    </Link>
                    <p className="line-clamp-2 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {post.metadata.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-black/5 px-5 py-4 sm:px-6 dark:border-white/10">
                  <ActionButton href={`/blog/${post.slug}/`} variant="violet" size="sm">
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

          {/* Right Column: 3 Compact Resource Rows (Notes, Videos, Certifications) */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            {resourceCards.map((res, idx) => {
              const Icon = res.icon;
              const isAmber = idx % 2 === 1;
              return (
                <Link
                  key={res.href}
                  href={res.href}
                  className="soft-card group flex flex-1 items-center justify-between gap-4 bg-white/95 p-5 backdrop-blur-sm transition-colors hover:border-[#5409DA]/30 dark:bg-dark-surface-elevated dark:hover:border-[#C4B5FD]/30"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md ${
                        isAmber
                          ? "bg-[#FFF4E6] text-[#B45309] dark:bg-[#2A1F14] dark:text-[#FBBF24]"
                          : "bg-[#F2ECFF] text-[#5409DA] dark:bg-[#22193D] dark:text-[#C4B5FD]"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate font-headline text-base font-semibold text-light-on-surface transition-colors group-hover:text-[#5409DA] dark:text-white dark:group-hover:text-[#C4B5FD]">
                        {res.title}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                        {res.description}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-light-on-surface-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5409DA] dark:text-dark-on-surface-muted dark:group-hover:text-[#C4B5FD]"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Mobile Bottom CTAs */}
        <div className="mt-8 flex flex-wrap items-center gap-3 md:hidden">
          <ActionButton
            href={SITE_CONFIG.social.freecodecamp}
            variant="light"
            external
          >
            freeCodeCamp
          </ActionButton>
          <ActionButton href="/blog/" variant="violet">
            All Blog Posts
          </ActionButton>
        </div>
      </div>
    </section>
  );
}
