import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  BannerIllustration,
  type BannerVariant,
} from "@/components/common/BannerIllustration";
import { MosaicHexOverlay } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
  illustration?: BannerVariant;
}

function inferBannerVariant(
  eyebrow: string,
  title: string,
  explicit?: BannerVariant
): BannerVariant {
  if (explicit) return explicit;
  const hay = `${eyebrow} ${title}`.toLowerCase();
  if (hay.includes("writing") || hay.includes("blog")) return "blog";
  if (hay.includes("project") || hay.includes("portfolio archive")) return "projects";
  if (hay.includes("consultation") || hay.includes("schedule")) return "book-meeting";
  if (hay.includes("credential") || hay.includes("certif")) return "certifications";
  if (hay.includes("photo") || hay.includes("memor")) return "memories";
  if (hay.includes("journey") || hay.includes("story")) return "my-journey";
  if (hay.includes("study") || hay.includes("note")) return "notes";
  if (hay.includes("connect") || hay.includes("social")) return "profiles";
  if (hay.includes("run") || hay.includes("marathon")) return "runner";
  if (hay.includes("tutorial") || hay.includes("video")) return "tutorials";
  return "projects";
}

export function PageHeader({
  eyebrow,
  title,
  description,
  backHref = "/",
  backLabel = "Back to Home",
  illustration,
}: PageHeaderProps) {
  const variant = inferBannerVariant(eyebrow, title, illustration);

  return (
    <section className="relative overflow-hidden border-b border-black/5 bg-gradient-to-br from-[#F3EEFF] via-[#FAF7F2] to-[#FFF4E8] py-8 md:py-10 lg:py-[48px] dark:border-white/10 dark:from-[#161128] dark:via-[#14101E] dark:to-[#1E1512]">
      <MosaicHexOverlay />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-8">
          <div className="flex max-w-2xl flex-col gap-3">
            <div className="mb-3">
              <Link
                href={backHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.06] bg-white/90 px-4 py-1.5 font-label text-xs font-medium text-light-on-surface-muted shadow-2xs backdrop-blur-sm transition-colors hover:border-[#5409DA]/30 hover:text-[#5409DA] dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted dark:hover:text-[#C4B5FD]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{backLabel}</span>
              </Link>
            </div>

            <SectionEyebrow label={eyebrow} />
            <h1 className="font-display text-3xl font-semibold tracking-tight text-balance text-light-on-surface sm:text-4xl lg:text-[42px] lg:leading-[1.15] dark:text-white">
              {title}
            </h1>
            <p className="max-w-xl font-body text-base leading-relaxed text-pretty text-light-on-surface-muted dark:text-white/80">
              {description}
            </p>
          </div>

          <BannerIllustration variant={variant} />
        </div>
      </div>
    </section>
  );
}
