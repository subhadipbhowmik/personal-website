import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  ArrowLeft,
  Blocks,
  CheckCircle2,
  ChevronDown,
  Code2,
  Database,
  Download,
  FileJson,
  HelpCircle,
  LayoutGrid,
  Layers,
  ListChecks,
  MessageSquareQuote,
  Milestone,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Table2,
  Tag,
  Terminal,
  Users,
  Wrench,
} from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import {
  GridPattern,
  MosaicHexOverlay,
} from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "RepeaterKit - Case Study",
  description:
    "RepeaterKit v1.3.0: free open-source WordPress repeater field plugin for ACF Free & Secure Custom Fields with single-meta storage, 19+ subfields, Elementor & Bricks integrations, Gutenberg block, shortcode, and WCAG 2.2 AA accessibility.",
  path: "/projects/repeaterkit",
  image: "/projects/repeaterkit-banner.png",
  imageAlt: "RepeaterKit WordPress plugin banner",
});

const WP_SCREENSHOTS = [
  {
    src: "/projects/repeaterkit-builder.png",
    title: "Field Group Subfield Builder",
    caption:
      "Drag-and-drop subfield reordering, grouped ACF field types, per-type options drawer, and live code snippet generator.",
  },
  {
    src: "/projects/repeaterkit-editor.png",
    title: "Block Editor Layout",
    caption:
      "Clean block repeater UI supporting Text, Select, Color Picker, URL, Image, WYSIWYG, and True/False subfields.",
  },
  {
    src: "/projects/repeaterkit-table.png",
    title: "Table Layout & JSON/CSV Import/Export",
    caption:
      "Compact table view in the Post Editor with modal JSON & CSV row export/import, live search, and keyboard reordering.",
  },
];

const KEY_HIGHLIGHTS = [
  {
    icon: Database,
    tone: "violet" as const,
    title: "Single-Meta Architecture",
    description:
      "Stores all row data in one structured meta record instead of dozens of wp_postmeta rows, keeping queries lean and fast.",
  },
  {
    icon: Accessibility,
    tone: "amber" as const,
    title: "WCAG 2.2 AA Accessibility",
    description:
      "Full keyboard navigation, ARIA landmarks, Move Up/Down & Duplicate controls, and wp.a11y.speak live announcements.",
  },
  {
    icon: LayoutGrid,
    tone: "violet" as const,
    title: "Three Admin Layouts",
    description:
      "Switch smoothly between Table, Block, and Row layouts, with Start Rows Collapsed, pagination, and live row search.",
  },
  {
    icon: FileJson,
    tone: "amber" as const,
    title: "JSON & CSV Export / Import",
    description:
      "Accessible inline modal dialog for clipboard copy, file download, schema validation, and formula-injection-safe CSV.",
  },
  {
    icon: Blocks,
    tone: "violet" as const,
    title: "No-Code Block & Shortcode",
    description:
      "Built-in Gutenberg block and [repeaterkit] shortcode supporting list, grid, table, and accordion layouts out of the box.",
  },
  {
    icon: Layers,
    tone: "amber" as const,
    title: "Elementor, Bricks & REST API",
    description:
      "Includes an Elementor Repeater Widget, Bricks Query Loop + {rpk_subfield:name} tag, REST API formatting, and WPML/Polylang config.",
  },
  {
    icon: Wrench,
    tone: "violet" as const,
    title: "ACF Pro Migrator & WP-CLI",
    description:
      "Convert ACF Pro repeater JSON or migrate live sites via Tools → RepeaterKit Migrator (with Dry Run) or wp repeaterkit CLI.",
  },
  {
    icon: ShieldCheck,
    tone: "amber" as const,
    title: "Privacy-First & Zero Bloat",
    description:
      "100% open source with zero tracking, zero telemetry, zero external HTTP requests, and no dashboard upsell notices.",
  },
];

const USE_CASES = [
  {
    icon: HelpCircle,
    title: "FAQ Accordions",
    description:
      "Let editors add, reorder, and update questions and rich-text answers cleanly.",
  },
  {
    icon: MessageSquareQuote,
    title: "Testimonials & Reviews",
    description:
      "Capture client quotes, avatars, company names, roles, and star ratings.",
  },
  {
    icon: Users,
    title: "Team & Staff Directories",
    description:
      "Manage employee cards with photos, job titles, bios, and social profile links.",
  },
  {
    icon: Tag,
    title: "Pricing & Comparison Tables",
    description:
      "Build flexible pricing tiers, feature checklists, badges, and CTA buttons.",
  },
  {
    icon: Table2,
    title: "Product Specifications",
    description:
      "Create structured key-value spec sheets for eCommerce and portfolio items.",
  },
  {
    icon: Milestone,
    title: "Timelines & Milestones",
    description:
      "Detail step-by-step roadmaps, release changelogs, and project case studies.",
  },
];

const SUBFIELD_GROUPS = [
  {
    group: "Text & Content",
    tone: "violet" as const,
    items: ["Text", "Text Area", "WYSIWYG (TinyMCE)", "Number", "Email", "URL"],
  },
  {
    group: "Choices & Selectors",
    tone: "amber" as const,
    items: ["Select", "Checkbox", "Radio Buttons", "Button Group", "True / False"],
  },
  {
    group: "Media & Attachments",
    tone: "violet" as const,
    items: ["Image (Media Library)", "File Attachment", "oEmbed"],
  },
  {
    group: "Pickers & Controls",
    tone: "amber" as const,
    items: [
      "Date Picker",
      "Time Picker",
      "Date-Time Picker",
      "Color Picker (RGBA/HSLA)",
      "Range Slider",
    ],
  },
];

const QUICK_START_STEPS = [
  "Install and activate ACF Free (6.0+) or Secure Custom Fields (SCF).",
  "Go to ACF → Field Groups (or Custom Fields → Field Groups) and create or edit a group.",
  "Click + Add Field and choose RepeaterKit Repeater as the field type.",
  "Use + Add Subfield to define Label, Name, Type, and Required flags. Drag rows via # to reorder or click Gear (Options) for choices, limits, return format, and conditional logic.",
  "Pick Table, Block, or Row layout, optional min/max rows, collapsed summary field, and default row count.",
  "Save Changes, then open any matching post/page to add, reorder, duplicate, search, or export/import rows.",
];

const CODE_EXAMPLES = [
  {
    title: "Basic Template Loop",
    label: "template.php",
    code: `<?php if ( repeaterkit_have_rows( 'faq_list' ) ) : ?>
  <div class="faq-accordion">
    <?php while ( repeaterkit_have_rows( 'faq_list' ) ) :
      repeaterkit_the_row(); ?>
      <div class="faq-item">
        <h3><?php repeaterkit_the_sub_field( 'question' ); ?></h3>
        <div>
          <?php repeaterkit_the_sub_field( 'answer', 'wysiwyg' ); ?>
        </div>
      </div>
    <?php endwhile; ?>
  </div>
<?php endif; ?>`,
  },
  {
    title: "Contextual Escaping",
    label: "escaping.php",
    code: `<?php // Safe HTML (default) ?>
<p>
  <?php repeaterkit_the_sub_field( 'description', 'html' ); ?>
</p>

<?php // Attribute, URL & rich WYSIWYG ?>
<input
  type="text"
  value="<?php repeaterkit_the_sub_field( 'label', 'attr' ); ?>"
/>
<a href="<?php repeaterkit_the_sub_field( 'url', 'url' ); ?>">
  Visit Website
</a>
<div>
  <?php repeaterkit_the_sub_field( 'long_bio', 'wysiwyg' ); ?>
</div>`,
  },
  {
    title: "Native get_field() & Row Helpers",
    label: "helpers.php",
    code: `<?php
// Direct array access for REST APIs or block themes
$rows = get_field( 'pricing_packages' );
if ( ! empty( $rows ) && is_array( $rows ) ) {
  foreach ( $rows as $row ) {
    echo '<h3>'
      . esc_html( $row['package_name'] ?? '' )
      . '</h3>';
  }
}

// Count / index inside a RepeaterKit loop
echo esc_html( repeaterkit_get_row_count( 'features' ) );
echo esc_html( repeaterkit_get_row_index() );`,
  },
  {
    title: "No-Code Shortcode",
    label: "editor / post",
    code: `<!-- Accordion (ideal for FAQs) -->
[repeaterkit field="faq_list" layout="accordion"]

<!-- Responsive Grid (ideal for team cards) -->
[repeaterkit field="team_members" layout="grid"]

<!-- Table (ideal for product specs) -->
[repeaterkit field="product_specs" layout="table"]

<!-- Simple List (ideal for highlights) -->
[repeaterkit field="highlights" layout="list"]`,
  },
];

const FAQS = [
  {
    q: "Does RepeaterKit require ACF Pro?",
    a: "No. RepeaterKit is specifically built for ACF Free (6.0+) and Secure Custom Fields (SCF) with zero subscription required.",
  },
  {
    q: "Does it work with Secure Custom Fields (SCF)?",
    a: "Yes. RepeaterKit offers full parity with both ACF Free and SCF and automatically detects whichever engine is active.",
  },
  {
    q: "Why use a single-meta storage model?",
    a: "Traditional repeaters write one wp_postmeta row per subfield per row plus row counters (100+ rows for 20 items with 5 subfields). RepeaterKit stores all rows in a single structured record for faster queries and leaner databases.",
  },
  {
    q: "Can I use native get_field() to read rows?",
    a: "Yes. Calling get_field( 'your_repeater' ) returns an associative array of all rows with formatted subfield values.",
  },
  {
    q: "What is the difference between have_rows() and repeaterkit_have_rows()?",
    a: "Native have_rows() is hardcoded in ACF core to query multi-meta rows. RepeaterKit provides its own mirror helpers — repeaterkit_have_rows(), repeaterkit_the_row(), and repeaterkit_the_sub_field() — tailored to single-meta storage.",
  },
  {
    q: "Does RepeaterKit send any data to external servers?",
    a: "No. Zero telemetry, zero tracking pixels, zero external HTTP requests, and no ads or upsell notices. Everything runs locally on your WordPress server.",
  },
  {
    q: "What happens if I deactivate or uninstall RepeaterKit?",
    a: "All saved post data remains intact in your database. Uninstalling only cleans up internal transients and settings — user content and postmeta are never deleted.",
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
                label="WordPress Plugin · v1.3.0 · 2026 - Present"
                tone="violet"
              />

              <h1 className="font-display text-3xl font-semibold tracking-tight text-light-on-surface sm:text-4xl dark:text-white">
                RepeaterKit - Open-Source Repeater Fields for ACF Free &amp; SCF
              </h1>

              <p className="font-body text-base leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                A lightweight, high-performance WordPress plugin bringing full
                repeatable field capabilities to ACF Free and Secure Custom
                Fields with single-meta speed, 19+ subfield types, three admin
                layouts, Elementor &amp; Bricks integrations, Gutenberg block,
                shortcode, migrator tools, and WCAG 2.2 AA accessibility.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ActionButton
                  href="https://wordpress.org/plugins/repeaterkit/"
                  variant="violet"
                  external
                >
                  WordPress Directory
                </ActionButton>
                <ActionButton href="#demo" variant="dark">
                  Watch Demo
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

            {/* Banner + Compatibility Metadata */}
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

                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  <div className="rounded-md bg-[#F6F4FA] px-3 py-2.5 text-center dark:bg-dark-surface-secondary">
                    <p className="font-headline text-sm font-semibold text-[#5409DA] dark:text-[#C4B5FD]">
                      v1.3.0
                    </p>
                    <p className="text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      Latest Release
                    </p>
                  </div>
                  <div className="rounded-md bg-[#FFF8EE] px-3 py-2.5 text-center dark:bg-[#231A12]">
                    <p className="font-headline text-sm font-semibold text-[#B45309] dark:text-[#FBBF24]">
                      WP 6.2 – 7.2
                    </p>
                    <p className="text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      Tested Up To
                    </p>
                  </div>
                  <div className="rounded-md bg-[#F6F4FA] px-3 py-2.5 text-center dark:bg-dark-surface-secondary">
                    <p className="font-headline text-sm font-semibold text-[#5409DA] dark:text-[#C4B5FD]">
                      PHP 7.4+
                    </p>
                    <p className="text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      PHP 8.0–8.3 Ready
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded YouTube Full Demo Video */}
      <section
        id="demo"
        className="scroll-mt-24 border-y border-black/[0.05] bg-white py-8 md:py-10 lg:py-[60px] dark:border-white/10 dark:bg-[#0D0A16]"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="flex max-w-2xl flex-col gap-2">
              <SectionEyebrow label="Video Walkthrough" tone="amber" />
              <h2 className="font-headline text-2xl font-semibold text-light-on-surface sm:text-3xl dark:text-white">
                Watch the 3-Minute Full Demo
              </h2>
              <p className="font-body text-sm text-light-on-surface-muted sm:text-base dark:text-dark-on-surface-muted">
                See RepeaterKit in action — building subfields, switching
                between Table/Block/Row layouts, exporting/importing JSON, and
                rendering rows in templates.
              </p>
            </div>
            <ActionButton
              href="https://youtu.be/G7nLw4mC14g"
              variant="light"
              external
            >
              Open on YouTube
            </ActionButton>
          </div>

          <div className="soft-card mx-auto max-w-4xl overflow-hidden bg-[#0D0A16] p-2 sm:p-3">
            <div className="relative aspect-video w-full overflow-hidden rounded-lg">
              <iframe
                src="https://www.youtube-nocookie.com/embed/G7nLw4mC14g?rel=0"
                title="Free Repeater Field for ACF Free & SCF - RepeaterKit Full Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Features & Highlights */}
      <section className="relative overflow-hidden bg-[#FAF9FE] py-8 md:py-10 lg:py-[60px] dark:bg-[#120E1D]">
        <GridPattern className="[mask-image:radial-gradient(800px_circle_at_50%_30%,white,transparent)]" />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col gap-2">
            <SectionEyebrow label="Key Features" tone="violet" />
            <h2 className="font-headline text-2xl font-semibold text-light-on-surface sm:text-3xl dark:text-white">
              Everything You Need — Zero Paywalls
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {KEY_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              const isAmber = item.tone === "amber";
              return (
                <div
                  key={item.title}
                  className="soft-card flex flex-col gap-3 bg-white p-5 dark:bg-dark-surface-elevated"
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                      isAmber
                        ? "bg-[#FFF4E6] text-[#B45309] dark:bg-[#2A1F14] dark:text-[#FBBF24]"
                        : "bg-[#F2ECFF] text-[#5409DA] dark:bg-[#22193D] dark:text-[#C4B5FD]"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-headline text-base font-semibold text-light-on-surface dark:text-white">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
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

      {/* Common Use Cases & 19+ Supported Subfield Types */}
      <section className="bg-white py-8 md:py-10 lg:py-[60px] dark:bg-[#0D0A16]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col gap-2">
            <SectionEyebrow label="Use Cases" tone="violet" />
            <h2 className="font-headline text-2xl font-semibold text-light-on-surface sm:text-3xl dark:text-white">
              What You Can Build with RepeaterKit
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {USE_CASES.map((uc, idx) => {
              const Icon = uc.icon;
              const isAmber = idx % 2 === 1;
              return (
                <div
                  key={uc.title}
                  className="soft-card flex items-start gap-4 bg-[#FAF9FE] p-5 dark:bg-dark-surface-elevated"
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                      isAmber
                        ? "bg-[#FFF4E6] text-[#B45309] dark:bg-[#2A1F14] dark:text-[#FBBF24]"
                        : "bg-[#F2ECFF] text-[#5409DA] dark:bg-[#22193D] dark:text-[#C4B5FD]"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-headline text-base font-semibold text-light-on-surface dark:text-white">
                      {uc.title}
                    </h3>
                    <p className="mt-1 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {uc.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 19+ Supported Subfield Types */}
          <div className="mt-12">
            <div className="mb-6 flex flex-col gap-2">
              <SectionEyebrow label="19+ Subfield Types" tone="amber" />
              <h2 className="font-headline text-2xl font-semibold text-light-on-surface sm:text-3xl dark:text-white">
                Supported Field Types &amp; Options
              </h2>
              <p className="font-body text-sm text-light-on-surface-muted sm:text-base dark:text-dark-on-surface-muted">
                Per-type runtime validation and formatting including character
                limits, textarea line breaks, return formats, oEmbed sizing,
                color transparency, and conditional logic.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {SUBFIELD_GROUPS.map((group) => {
                const isAmber = group.tone === "amber";
                return (
                  <div
                    key={group.group}
                    className="soft-card bg-[#FAF9FE] p-5 dark:bg-dark-surface-elevated"
                  >
                    <h3
                      className={`mb-3 font-label text-xs font-semibold uppercase tracking-wider ${
                        isAmber
                          ? "text-[#B45309] dark:text-[#FBBF24]"
                          : "text-[#5409DA] dark:text-[#C4B5FD]"
                      }`}
                    >
                      {group.group}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-black/[0.06] bg-white px-2.5 py-1 font-label text-xs font-medium text-light-on-surface dark:border-white/10 dark:bg-dark-surface-secondary dark:text-dark-on-surface"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* How to Install & Quick Start Guide */}
      <section className="relative overflow-hidden bg-[#F4F0FA] py-8 md:py-10 lg:py-[60px] dark:bg-[#120E1D]">
        <MosaicHexOverlay className="opacity-50" />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col gap-2">
            <SectionEyebrow label="How to Use" tone="violet" />
            <h2 className="font-headline text-2xl font-semibold text-light-on-surface sm:text-3xl dark:text-white">
              Installation &amp; Quick Start Guide
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Install & Requirements */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              <div className="soft-card bg-white p-6 dark:bg-dark-surface-elevated">
                <div className="mb-3 flex items-center gap-2 text-[#5409DA] dark:text-[#C4B5FD]">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <h3 className="font-label text-xs font-semibold uppercase tracking-wider">
                    Automatic Installation
                  </h3>
                </div>
                <ol className="flex flex-col gap-2 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  <li>1. In WP Admin, open <strong>Plugins → Add New Plugin</strong>.</li>
                  <li>2. Search for <strong>RepeaterKit</strong>.</li>
                  <li>3. Click <strong>Install Now</strong>, then <strong>Activate</strong>.</li>
                </ol>
                <p className="mt-4 border-t border-black/[0.06] pt-3 font-body text-xs text-light-on-surface-muted dark:border-white/10 dark:text-dark-on-surface-muted">
                  Or upload <code>repeaterkit.zip</code> manually via{" "}
                  <strong>Plugins → Add New Plugin → Upload Plugin</strong>.
                </p>
              </div>

              <div className="soft-card bg-white p-6 dark:bg-dark-surface-elevated">
                <div className="mb-3 flex items-center gap-2 text-[#B45309] dark:text-[#FBBF24]">
                  <PackageCheck className="h-4 w-4" aria-hidden="true" />
                  <h3 className="font-label text-xs font-semibold uppercase tracking-wider">
                    Requirements
                  </h3>
                </div>
                <ul className="flex flex-col gap-2 font-body text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5409DA] dark:text-[#C4B5FD]" />
                    <span>WordPress 6.2 or higher</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D97706] dark:text-[#FBBF24]" />
                    <span>PHP 7.4+ (compatible with PHP 8.0, 8.1, 8.2, 8.3+)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5409DA] dark:text-[#C4B5FD]" />
                    <span>ACF Free 6.0+ or Secure Custom Fields (SCF)</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* 6-Step Setup Walkthrough */}
            <div className="soft-card bg-white p-6 lg:col-span-7 dark:bg-dark-surface-elevated">
              <div className="mb-4 flex items-center gap-2 text-[#5409DA] dark:text-[#C4B5FD]">
                <ListChecks className="h-4 w-4" aria-hidden="true" />
                <h3 className="font-label text-xs font-semibold uppercase tracking-wider">
                  Build Your First Repeater in 6 Steps
                </h3>
              </div>
              <ol className="flex flex-col gap-4">
                {QUICK_START_STEPS.map((step, i) => (
                  <li key={step} className="flex items-start gap-3.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F2ECFF] font-headline text-xs font-bold text-[#5409DA] dark:bg-[#22193D] dark:text-[#C4B5FD]">
                      {i + 1}
                    </span>
                    <p className="pt-0.5 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Developer Template API & Shortcode */}
      <section className="bg-white py-8 md:py-10 lg:py-[60px] dark:bg-[#0D0A16]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col gap-2">
            <SectionEyebrow label="Developer API" tone="amber" />
            <h2 className="font-headline text-2xl font-semibold text-light-on-surface sm:text-3xl dark:text-white">
              Clean PHP Loop Helpers &amp; No-Code Shortcodes
            </h2>
            <p className="font-body text-sm text-light-on-surface-muted sm:text-base dark:text-dark-on-surface-muted">
              Includes a built-in <strong>Get Code</strong> snippet generator in
              the Sub Fields builder for instant copy-paste integration.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {CODE_EXAMPLES.map((ex, idx) => (
              <div
                key={ex.title}
                className="soft-card flex h-full flex-col overflow-hidden bg-[#FAF9FE] p-5 dark:bg-dark-surface-elevated"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {idx === 3 ? (
                      <Terminal
                        className="h-4 w-4 text-[#D97706] dark:text-[#FBBF24]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Code2
                        className="h-4 w-4 text-[#5409DA] dark:text-[#C4B5FD]"
                        aria-hidden="true"
                      />
                    )}
                    <h3 className="font-headline text-sm font-semibold text-light-on-surface dark:text-white">
                      {ex.title}
                    </h3>
                  </div>
                  <span className="rounded-md bg-white px-2.5 py-0.5 font-mono text-[11px] text-light-on-surface-muted dark:bg-white/10 dark:text-dark-on-surface-muted">
                    {ex.label}
                  </span>
                </div>
                <pre className="flex-1 !overflow-x-auto !rounded-lg !border !border-white/10 !bg-[#161124] !p-4 font-mono text-[12px] leading-relaxed text-[#E9E1FF] !whitespace-pre-wrap break-words sm:!whitespace-pre sm:break-normal">
                  <code className="!text-[12px] !leading-relaxed">{ex.code}</code>
                </pre>
              </div>
            ))}
          </div>

          {/* What's New in v1.3.0 */}
          <div className="soft-card mt-8 flex flex-col items-start justify-between gap-4 bg-gradient-to-br from-[#F2ECFF] via-[#FAF7F2] to-[#FFF4E8] p-6 sm:flex-row sm:items-center dark:from-[#1D1636] dark:via-[#171226] dark:to-[#221916]">
            <div className="flex flex-col gap-1.5">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/90 px-3 py-0.5 font-label text-[11px] font-semibold uppercase tracking-wider text-[#5409DA] dark:bg-white/10 dark:text-[#FBBF24]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Latest Release · v1.3.0
              </span>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-white/85">
                Wired every per-type subfield option into runtime sanitization
                and frontend formatting, and added an{" "}
                <strong>ACF Pro Repeater JSON Converter</strong> inside{" "}
                <code>Tools → RepeaterKit Migrator</code>.
              </p>
            </div>
            <ActionButton
              href="https://wordpress.org/plugins/repeaterkit/#developers"
              variant="violet"
              external
              className="shrink-0"
            >
              Full Changelog
            </ActionButton>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="relative overflow-hidden bg-[#FAF9FE] py-8 md:py-10 lg:py-[60px] dark:bg-[#120E1D]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col gap-2">
            <SectionEyebrow label="FAQ" tone="violet" />
            <h2 className="font-headline text-2xl font-semibold text-light-on-surface sm:text-3xl dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 items-start gap-3 lg:grid-cols-2">
            {FAQS.map((faq) => (
              <details
                key={faq.q}
                className="soft-card group bg-white p-5 dark:bg-dark-surface-elevated"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-headline text-sm font-semibold text-light-on-surface dark:text-white [&::-webkit-details-marker]:hidden">
                  <span>{faq.q}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-[#5409DA] transition-transform duration-200 group-open:rotate-180 dark:text-[#C4B5FD]"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 border-t border-black/[0.06] pt-3 font-body text-sm leading-relaxed text-light-on-surface-muted dark:border-white/10 dark:text-dark-on-surface-muted">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>

          <p className="mt-8 text-center font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
            RepeaterKit is an independent open-source plugin and is not
            affiliated with, sponsored by, or endorsed by Advanced Custom Fields
            (ACF), WP Engine, or WordPress.org.
          </p>
        </div>
      </section>
    </main>
  );
}
