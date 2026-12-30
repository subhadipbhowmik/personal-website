import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Accessibility, Blocks, CheckCircle2, Database, FileJson, Target } from "lucide-react";
import { ProjectDetailNav } from "@/components/projects/ProjectDetailNav";
import { ActionButton } from "@/components/ui/ActionButton";
import { GridPattern, MosaicHexOverlay } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "RepeaterKit - Case Study",
  description:
    "RepeaterKit: free open-source WordPress repeater field plugin for ACF Free & Secure Custom Fields with single-meta storage and WCAG 2.2 AA accessibility.",
  path: "/projects/repeaterkit",
  image: "/projects/repeaterkit-banner.png",
  imageAlt: "RepeaterKit WordPress plugin banner",
});

const WP_SCREENSHOTS = [
  {
    src: "/projects/repeaterkit-builder.png",
    title: "Field Group Subfield Builder",
    caption:
      "Drag-and-drop subfield reordering, field type selection, and layout configuration inside ACF Field Groups.",
  },
  {
    src: "/projects/repeaterkit-editor.png",
    title: "Block Editor Layout",
    caption:
      "Clean block repeater UI supporting Text, Select, Color Picker, URL, Image, and True/False subfields.",
  },
  {
    src: "/projects/repeaterkit-table.png",
    title: "Table Layout & JSON Import/Export",
    caption:
      "Compact table view in the Post Editor with one-click JSON row export/import and keyboard reordering.",
  },
];

export default function RepeaterKitPage() {
  return (
    <main className="bg-[#FAF9FE] dark:bg-[#0D0A16]">
      {/* WordPress Plugin Architecture Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F3EEFF] via-[#FAF7F2] to-white py-8 md:py-10 lg:py-[60px] dark:from-[#17122B] dark:via-[#141020] dark:to-[#0D0A16]">
        <GridPattern className="[mask-image:radial-gradient(640px_circle_at_30%_30%,white,transparent)]" />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/projects/"
            className="mb-8 inline-flex items-center gap-1.5 rounded-full border border-[#5409DA]/15 bg-white px-4 py-1.5 font-label text-xs font-medium text-light-on-surface-muted shadow-2xs transition-colors hover:text-[#5409DA] dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
              <SectionEyebrow
                index="09"
                label="WordPress Plugin · v1.0.2 · 2026 - Present"
                tone="violet"
              />

              <h1 className="font-display text-3xl font-semibold tracking-tight text-light-on-surface sm:text-4xl dark:text-white">
                RepeaterKit - Open-Source Repeater Fields for ACF Free &amp; SCF
              </h1>

              <p className="font-body text-base leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                A lightweight, developer-friendly WordPress plugin bringing full
                repeatable field capabilities to ACF Free and Secure Custom
                Fields with single-meta speed, 19+ subfield types, three admin
                layouts, and WCAG 2.2 AA accessibility.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ActionButton
                  href="https://wordpress.org/plugins/repeaterkit/"
                  variant="violet"
                  external
                >
                  WordPress Directory
                </ActionButton>
                <ActionButton
                  href="https://github.com/subhadipbhowmik/repeaterkit"
                  variant="light"
                  external
                >
                  GitHub Repo
                </ActionButton>
              </div>
            </div>

            {/* Banner + Clean WP Compatibility Metadata */}
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
              <div className="soft-card overflow-hidden bg-white p-4 dark:bg-dark-surface-elevated">
                <div className="relative aspect-[1544/500] overflow-hidden rounded-lg bg-[#F4F8FB]">
                  <Image
                    src="/projects/repeaterkit-banner.png"
                    alt="RepeaterKit official WordPress.org plugin banner"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    priority
                    className="object-cover"
                  />
                </div>

                <div className="mt-4 rounded-md bg-[#F6F4FA] p-4 font-mono text-xs leading-relaxed text-light-on-surface dark:bg-dark-surface-secondary dark:text-dark-on-surface">
                  <div className="mb-2 flex items-center justify-between text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    <span>template.php - Loop API</span>
                    <span className="rounded-md bg-white px-2 py-0.5 text-[#5409DA] dark:bg-white/10 dark:text-[#C4B5FD]">
                      WP 6.2 - 7.2 · PHP 7.4+
                    </span>
                  </div>
                  <pre className="!border-0 !bg-transparent !p-0 text-[#5409DA] dark:text-[#C4B5FD]">
{`if ( repeaterkit_have_rows( 'faq_items' ) ) :
  while ( repeaterkit_have_rows( 'faq_items' ) ) :
    repeaterkit_the_row();
    repeaterkit_the_sub_field( 'question' );
  endwhile;
endif;`}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Plugin Admin Screenshots */}
      <section className="relative overflow-hidden bg-[#FFF9F2] py-8 md:py-10 lg:py-[60px] dark:bg-[#141020]">
        <MosaicHexOverlay className="opacity-60" />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col gap-2">
            <SectionEyebrow label="Plugin Interface" tone="amber" />
            <h2 className="font-headline text-2xl font-semibold text-light-on-surface sm:text-3xl dark:text-white">
              Inside the WordPress Editor Experience
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {WP_SCREENSHOTS.map((shot) => (
              <figure
                key={shot.src}
                className="soft-card flex flex-col overflow-hidden bg-white p-3 dark:bg-dark-surface-elevated"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-black/[0.05] bg-[#F6F4FA] dark:border-white/10">
                  <Image
                    src={shot.src}
                    alt={shot.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="flex flex-col gap-1 px-2 pt-3.5 pb-1.5">
                  <h3 className="font-headline text-sm font-semibold text-light-on-surface dark:text-white">
                    {shot.title}
                  </h3>
                  <p className="font-body text-xs leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {shot.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture, Market Gap, Mission & Results */}
      <section className="bg-white py-8 md:py-10 lg:py-[60px] dark:bg-[#0D0A16]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="soft-card bg-[#FAF9FE] p-6 dark:bg-dark-surface-elevated">
              <div className="mb-3 flex items-center gap-2 text-[#5409DA] dark:text-[#C4B5FD]">
                <Blocks className="h-4 w-4" aria-hidden="true" />
                <span className="font-label text-xs font-semibold uppercase tracking-wider">
                  What It Was Built For
                </span>
              </div>
              <h3 className="font-headline text-lg font-semibold text-light-on-surface dark:text-white">
                Structured Repeatable Data Without Paywalls
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Built for WordPress theme authors, agencies, and builders using
                ACF Free or Secure Custom Fields (SCF) who need repeatable FAQs,
                team rosters, pricing tables, or spec rows with native
                WordPress compatibility.
              </p>
            </div>

            <div className="soft-card bg-[#FAF9FE] p-6 dark:bg-dark-surface-elevated">
              <div className="mb-3 flex items-center gap-2 text-[#B45309] dark:text-[#FBBF24]">
                <Target className="h-4 w-4" aria-hidden="true" />
                <span className="font-label text-xs font-semibold uppercase tracking-wider">
                  Market Gap &amp; Mission
                </span>
              </div>
              <h3 className="font-headline text-lg font-semibold text-light-on-surface dark:text-white">
                Eliminating Bloat &amp; Licensing Friction
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Traditional repeater fields scatter dozens of extra rows into{" "}
                <code>wp_postmeta</code> and lock core functionality behind
                recurring fees. RepeaterKit keeps databases lean and keeps
                repeater tooling 100% open source.
              </p>
            </div>

            <div className="soft-card bg-[#FAF9FE] p-6 md:col-span-2 lg:col-span-1 dark:bg-dark-surface-elevated">
              <div className="mb-3 flex items-center gap-2 text-[#5409DA] dark:text-[#C4B5FD]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span className="font-label text-xs font-semibold uppercase tracking-wider">
                  Technical Highlights &amp; Results
                </span>
              </div>
              <ul className="mt-2 flex flex-col gap-2.5 text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                <li className="flex items-start gap-2">
                  <Database className="mt-0.5 h-4 w-4 shrink-0 text-[#5409DA] dark:text-[#C4B5FD]" />
                  <span>Single-meta storage keeps wp_postmeta queries fast</span>
                </li>
                <li className="flex items-start gap-2">
                  <Accessibility className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706] dark:text-[#FBBF24]" />
                  <span>WCAG 2.2 AA keyboard navigation &amp; wp.a11y.speak</span>
                </li>
                <li className="flex items-start gap-2">
                  <FileJson className="mt-0.5 h-4 w-4 shrink-0 text-[#5409DA] dark:text-[#C4B5FD]" />
                  <span>19+ subfield types &amp; instant JSON Export/Import</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ProjectDetailNav currentId="repeaterkit" />
    </main>
  );
}
