import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Database,
  Download,
  FileSpreadsheet,
  KeyRound,
  Layers,
  ListChecks,
  Lock,
  PackageCheck,
  ScanSearch,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  Warehouse,
} from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import {
  GridPattern,
  MosaicHexOverlay,
} from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Qurexo Stock Sync for WooCommerce - Case Study",
  description:
    "Qurexo Stock Sync v1.0.1: free open-source WooCommerce stock sync plugin for supplier CSV/TSV feeds with shared-warehouse deduplication, HPOS-safe sales protection, checkout conflict guard, and preview-first Review Queue.",
  path: "/projects/qurexo-stock-sync",
  image: "/projects/qurexo-stock-sync-banner.png",
  imageAlt: "Qurexo Stock Sync for WooCommerce WordPress plugin banner",
});

const SAFEGUARDS = [
  {
    icon: ShoppingCart,
    tone: "violet" as const,
    title: "Protects Recent Store Sales",
    description:
      "If a supplier sends an unchanged file still reporting 5 units after you sold 2, stock stays at 3 instead of resetting to 5. Unconfirmed drops trigger one-click sale confirmation.",
  },
  {
    icon: Warehouse,
    tone: "amber" as const,
    title: "Stops Warehouse Double-Counting",
    description:
      "Group distributors sharing the same physical warehouse so 8 units are counted once instead of 16, while accurately summing stock across separate physical warehouses.",
  },
  {
    icon: AlertTriangle,
    tone: "violet" as const,
    title: "Blocks Broken or Partial Files",
    description:
      "Incomplete, truncated, HTML error pages, or suspiciously small CSV uploads are blocked automatically. Products omitted from a feed never default to zero stock.",
  },
  {
    icon: Lock,
    tone: "amber" as const,
    title: "Checkout Conflict Guard",
    description:
      "Customers keep checking out while you review. At approval time, Qurexo Stock Sync acquires a lock, re-reads live WooCommerce stock, and rejects stale updates.",
  },
];

const KEY_FEATURES = [
  {
    icon: FileSpreadsheet,
    tone: "violet" as const,
    title: "Unlimited Supplier Profiles",
    description:
      "Manual CSV/TSV uploads or scheduled HTTPS feed syncs (hourly, twicedaily, or daily) via WooCommerce Action Scheduler with SSRF protection.",
  },
  {
    icon: ScanSearch,
    tone: "amber" as const,
    title: "5-Row Column Auto-Detection",
    description:
      "Preview the first 5 rows of any supplier file or HTTPS feed and visually map SKU and Quantity columns before saving.",
  },
  {
    icon: Layers,
    tone: "violet" as const,
    title: "Exact Identifier Matching",
    description:
      "String-safe matching preserves leading zeros (e.g. 00101-KEY) across SKU, Supplier Code, GTIN/UPC/EAN, and ISBN. Shared parent stock is routed safely to review.",
  },
  {
    icon: Database,
    tone: "amber" as const,
    title: "HPOS-Safe Order Event Ledger",
    description:
      "Tracks local stock reductions, cancellations, and confirmed restocks using WooCommerce CRUD APIs with full custom_order_tables compatibility.",
  },
  {
    icon: SlidersHorizontal,
    tone: "violet" as const,
    title: "Safety Buffers & Anomaly Flags",
    description:
      "Configure per-supplier safety buffers, max feed age, large-change alert percentages, and partial-file row-count thresholds.",
  },
  {
    icon: ClipboardCheck,
    tone: "amber" as const,
    title: "Plain-English Review Queue",
    description:
      "See Current → Proposed stock deltas, calculation reasons, warning filters, bulk Approve/Reject, and Yes/No recent-sale confirmation.",
  },
  {
    icon: ShieldCheck,
    tone: "violet" as const,
    title: "Read-Only Mode & Audit Logs",
    description:
      "Test feeds with zero live writes, inspect redacted Sync History and Stock Change Logs, get failure email alerts, and export formula-safe CSV reports.",
  },
  {
    icon: KeyRound,
    tone: "amber" as const,
    title: "Role-Based Permissions",
    description:
      "Four granular capabilities separate settings, supplier management, review approvals, and audit log viewing for team workflows.",
  },
];

const WP_SCREENSHOTS = [
  {
    src: "/projects/qurexo-stock-sync-overview.png",
    title: "Overview & 4-Step Setup Guide",
    caption:
      "Plain-English dashboard explaining inventory safeguards with a guided setup checklist for new stores.",
  },
  {
    src: "/projects/qurexo-stock-sync-suppliers.png",
    title: "Suppliers & Shared Warehouses",
    caption:
      "Manage unlimited supplier profiles, warehouse groups, manual CSV/TSV uploads, and Sample CSV generation.",
  },
  {
    src: "/projects/qurexo-stock-sync-review.png",
    title: "Inventory Review Queue",
    caption:
      "Preview Current → Proposed stock deltas, warning badges, and one-click sale confirmation before publishing.",
  },
  {
    src: "/projects/qurexo-stock-sync-history.png",
    title: "Sync History & Audit Exports",
    caption:
      "Full redacted Sync History, Stock Change Log, blocked runs, and formula-safe CSV reporting.",
  },
];

const SETUP_STEPS = [
  "Install and activate WooCommerce 8.0+ and Qurexo Stock Sync, then open WooCommerce → Qurexo Stock Sync.",
  "In the Suppliers tab, click + Add Supplier, choose manual CSV/TSV upload or scheduled HTTPS feed link, and set whether it uses a separate or shared Warehouse Group.",
  "Map your SKU/Barcode and Quantity columns (or click Auto-Detect Columns with the 5-row preview) and adjust optional safety rules.",
  "Download the Sample CSV (built from your store's SKUs) or upload your supplier CSV/TSV to preview validated updates with zero live writes.",
  "Open the Review Queue tab to inspect deltas and warning badges, confirm any recent sales, and bulk Approve or Reject changes.",
];

const FAQS = [
  {
    q: "Does it support WooCommerce High-Performance Order Storage (HPOS)?",
    a: "Yes. Qurexo Stock Sync uses WooCommerce CRUD and order APIs exclusively and declares full custom_order_tables compatibility.",
  },
  {
    q: "How does it protect recent sales when an old supplier file arrives again?",
    a: "Every file is SHA-256 hashed and compared against the local order event ledger. Unconfirmed sales made after the feed snapshot are automatically subtracted so sold units are never added back.",
  },
  {
    q: "What are Warehouse Groups (Shared Warehouses)?",
    a: "If two distributors pull from the same physical warehouse, assign both to one Warehouse Group so quantities aren't summed twice. Separate physical Warehouse Groups are still summed accurately.",
  },
  {
    q: "Will a partial, broken, or truncated CSV zero out my store?",
    a: "No. File readability, HTML error responses, and historical row-count baselines block suspiciously small or incomplete files automatically, and omitted products never assume zero stock.",
  },
  {
    q: "What happens if a customer checks out while I am reviewing updates?",
    a: "At approval time, the plugin acquires a concurrency lock, re-reads live stock plus new orders, and blocks stale commits as Checkout Conflicts for safe recalculation.",
  },
  {
    q: "Can I match SKUs with leading zeros, GTIN, UPC, EAN, or ISBN?",
    a: "Yes. All identifiers are matched strictly as strings so leading zeros (such as 00101-KEY) are preserved across SKU, custom supplier code, GTIN/UPC/EAN, and ISBN.",
  },
  {
    q: "Can I test feeds safely before changing live WooCommerce stock?",
    a: "Yes. Changes stage in the preview-first Review Queue by default, and Read-Only Mode in Settings lets you test workflows with zero writes to live stock.",
  },
  {
    q: "Are there any paid upgrades, license keys, or cloud accounts?",
    a: "No. Every feature is 100% free and open source under GPLv2 or later and runs locally on your own WordPress hosting — zero telemetry or SKU limits.",
  },
];

export default function QurexoStockSyncPage() {
  return (
    <main className="bg-[#FAF9FE] dark:bg-[#0D0A16]">
      {/* Hero */}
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
                index="03"
                label="WordPress Plugin · v1.0.1 · 2026 - Present"
                tone="violet"
              />

              <h1 className="font-display text-3xl font-semibold tracking-tight text-light-on-surface sm:text-4xl dark:text-white">
                Qurexo Stock Sync for WooCommerce
              </h1>

              <p className="font-body text-base leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                A free, open-source WooCommerce plugin to sync stock from
                multiple supplier CSV and TSV feeds, group shared warehouses so
                inventory isn&apos;t double-counted, protect recent store sales,
                and review every change before publishing live.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ActionButton
                  href="https://wordpress.org/plugins/qurexo-stock-sync/"
                  variant="violet"
                  external
                >
                  WordPress Directory
                </ActionButton>
                <ActionButton href="#demo" variant="dark">
                  Watch Demo
                </ActionButton>
                <ActionButton
                  href="https://github.com/subhadipbhowmik/qurexo-stock-sync"
                  variant="light"
                  external
                >
                  GitHub Repo
                </ActionButton>
              </div>
            </div>

            {/* Banner + Compatibility Strip */}
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
              <div className="soft-card overflow-hidden bg-white p-4 dark:bg-dark-surface-elevated">
                <div className="relative aspect-[1544/500] overflow-hidden rounded-lg bg-[#F4F8FB]">
                  <Image
                    src="/projects/qurexo-stock-sync-banner.png"
                    alt="Qurexo Stock Sync for WooCommerce plugin banner"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    priority
                    className="object-cover"
                  />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  <div className="rounded-md bg-[#F6F4FA] px-3 py-2.5 text-center dark:bg-dark-surface-secondary">
                    <p className="font-headline text-sm font-semibold text-[#5409DA] dark:text-[#C4B5FD]">
                      v1.0.1
                    </p>
                    <p className="text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      Latest Release
                    </p>
                  </div>
                  <div className="rounded-md bg-[#FFF8EE] px-3 py-2.5 text-center dark:bg-[#231A12]">
                    <p className="font-headline text-sm font-semibold text-[#B45309] dark:text-[#FBBF24]">
                      WP 6.4 – 7.2
                    </p>
                    <p className="text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      WC 8.0+ · HPOS
                    </p>
                  </div>
                  <div className="rounded-md bg-[#F6F4FA] px-3 py-2.5 text-center dark:bg-dark-surface-secondary">
                    <p className="font-headline text-sm font-semibold text-[#5409DA] dark:text-[#C4B5FD]">
                      PHP 8.1+
                    </p>
                    <p className="text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      GPLv2 Open Source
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
                Watch the Full Demo
              </h2>
              <p className="font-body text-sm text-light-on-surface-muted sm:text-base dark:text-dark-on-surface-muted">
                See Qurexo Stock Sync in action — adding suppliers, grouping
                shared warehouses, validating CSV/TSV feeds, and reviewing
                updates before publishing live stock.
              </p>
            </div>
            <ActionButton
              href="https://www.youtube.com/watch?v=QC4mv0I-4Nk"
              variant="light"
              external
            >
              Open on YouTube
            </ActionButton>
          </div>

          <div className="soft-card mx-auto max-w-4xl overflow-hidden bg-[#0D0A16] p-2 sm:p-3">
            <div className="relative aspect-video w-full overflow-hidden rounded-lg">
              <iframe
                src="https://www.youtube-nocookie.com/embed/QC4mv0I-4Nk?rel=0"
                title="Free Multi-Supplier Stock Sync for WooCommerce - Qurexo Stock Sync Full Demo"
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

      {/* Why Store Owners Use Qurexo Stock Sync */}
      <section className="border-b border-black/[0.05] bg-[#FAF9FE] py-8 md:py-10 lg:py-[60px] dark:border-white/10 dark:bg-[#120E1D]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col gap-2">
            <SectionEyebrow label="Inventory Safeguards" tone="amber" />
            <h2 className="font-headline text-2xl font-semibold text-light-on-surface sm:text-3xl dark:text-white">
              Why Store Owners Use Qurexo Stock Sync
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {SAFEGUARDS.map((item) => {
              const Icon = item.icon;
              const isAmber = item.tone === "amber";
              return (
                <div
                  key={item.title}
                  className="soft-card flex items-start gap-4 bg-white p-6 dark:bg-dark-surface-elevated"
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
                      isAmber
                        ? "bg-[#FFF4E6] text-[#B45309] dark:bg-[#2A1F14] dark:text-[#FBBF24]"
                        : "bg-[#F2ECFF] text-[#5409DA] dark:bg-[#22193D] dark:text-[#C4B5FD]"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-headline text-base font-semibold text-light-on-surface dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Official Plugin Screenshots */}
      <section className="relative overflow-hidden bg-[#FFF9F2] py-8 md:py-10 lg:py-[60px] dark:bg-[#141020]">
        <MosaicHexOverlay className="opacity-60" />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col gap-2">
            <SectionEyebrow label="Plugin Interface" tone="amber" />
            <h2 className="font-headline text-2xl font-semibold text-light-on-surface sm:text-3xl dark:text-white">
              Inside the WooCommerce Admin Experience
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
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
                    sizes="(max-width: 768px) 100vw, 560px"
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

      {/* Key Features */}
      <section className="relative overflow-hidden bg-[#FAF9FE] py-8 md:py-10 lg:py-[60px] dark:bg-[#120E1D]">
        <GridPattern className="[mask-image:radial-gradient(800px_circle_at_50%_30%,white,transparent)]" />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col gap-2">
            <SectionEyebrow label="Key Features" tone="violet" />
            <h2 className="font-headline text-2xl font-semibold text-light-on-surface sm:text-3xl dark:text-white">
              Built for Multi-Supplier Reliability
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {KEY_FEATURES.map((item) => {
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

      {/* Installation & 5-Step User Guide */}
      <section className="bg-white py-8 md:py-10 lg:py-[60px] dark:bg-[#0D0A16]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col gap-2">
            <SectionEyebrow label="How to Use" tone="violet" />
            <h2 className="font-headline text-2xl font-semibold text-light-on-surface sm:text-3xl dark:text-white">
              Installation &amp; 5-Step Workflow
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-5">
              <div className="soft-card bg-[#FAF9FE] p-6 dark:bg-dark-surface-elevated">
                <div className="mb-3 flex items-center gap-2 text-[#5409DA] dark:text-[#C4B5FD]">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <h3 className="font-label text-xs font-semibold uppercase tracking-wider">
                    Automatic Installation
                  </h3>
                </div>
                <ol className="flex flex-col gap-2 font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  <li>1. In WP Admin, go to <strong>Plugins → Add New</strong>.</li>
                  <li>2. Search for <strong>Qurexo Stock Sync for WooCommerce</strong>.</li>
                  <li>3. Click <strong>Install Now</strong>, then <strong>Activate</strong>.</li>
                </ol>
                <p className="mt-4 border-t border-black/[0.06] pt-3 font-body text-xs text-light-on-surface-muted dark:border-white/10 dark:text-dark-on-surface-muted">
                  Or upload <code>qurexo-stock-sync.zip</code> manually via{" "}
                  <strong>Plugins → Add New → Upload Plugin</strong>.
                </p>
              </div>

              <div className="soft-card bg-[#FAF9FE] p-6 dark:bg-dark-surface-elevated">
                <div className="mb-3 flex items-center gap-2 text-[#B45309] dark:text-[#FBBF24]">
                  <PackageCheck className="h-4 w-4" aria-hidden="true" />
                  <h3 className="font-label text-xs font-semibold uppercase tracking-wider">
                    Requirements
                  </h3>
                </div>
                <ul className="flex flex-col gap-2 font-body text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5409DA] dark:text-[#C4B5FD]" />
                    <span>WordPress 6.4 or higher</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D97706] dark:text-[#FBBF24]" />
                    <span>PHP 8.1 or higher</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5409DA] dark:text-[#C4B5FD]" />
                    <span>WooCommerce 8.0+ (HPOS compatible)</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="soft-card bg-[#FAF9FE] p-6 lg:col-span-7 dark:bg-dark-surface-elevated">
              <div className="mb-4 flex items-center gap-2 text-[#5409DA] dark:text-[#C4B5FD]">
                <ListChecks className="h-4 w-4" aria-hidden="true" />
                <h3 className="font-label text-xs font-semibold uppercase tracking-wider">
                  From First Upload to Verified Live Stock
                </h3>
              </div>
              <ol className="flex flex-col gap-4">
                {SETUP_STEPS.map((step, i) => (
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

          {/* 100% Free & Open Source Banner */}
          <div className="soft-card mt-8 flex flex-col items-start justify-between gap-4 bg-gradient-to-br from-[#F2ECFF] via-[#FAF7F2] to-[#FFF4E8] p-6 sm:flex-row sm:items-center dark:from-[#1D1636] dark:via-[#171226] dark:to-[#221916]">
            <div className="flex flex-col gap-1.5">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/90 px-3 py-0.5 font-label text-[11px] font-semibold uppercase tracking-wider text-[#5409DA] dark:bg-white/10 dark:text-[#FBBF24]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                100% Free &amp; Open Source · GPLv2
              </span>
              <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-white/85">
                Runs completely on your own WordPress hosting — no license keys,
                no SKU limits, no telemetry, and no external cloud accounts
                required.
              </p>
            </div>
            <ActionButton
              href="https://wordpress.org/plugins/qurexo-stock-sync/"
              variant="violet"
              external
              className="shrink-0"
            >
              Get the Plugin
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
        </div>
      </section>
    </main>
  );
}
