import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MosaicHexOverlay } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  backHref = "/",
  backLabel = "Back to Home",
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-black/5 bg-gradient-to-br from-[#F3EEFF] via-[#FAF7F2] to-[#FFF4E8] py-8 md:py-10 lg:py-[56px] dark:border-white/10 dark:from-[#161128] dark:via-[#14101E] dark:to-[#1E1512]">
      <MosaicHexOverlay />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mb-6">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.06] bg-white/90 px-4 py-1.5 font-label text-xs font-medium text-light-on-surface-muted shadow-2xs backdrop-blur-sm transition-colors hover:border-[#5409DA]/30 hover:text-[#5409DA] dark:border-white/10 dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted dark:hover:text-[#C4B5FD]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>
        </div>

        <div className="flex max-w-3xl flex-col gap-3">
          <SectionEyebrow label={eyebrow} />
          <h1 className="font-display text-3xl font-semibold tracking-tight text-balance text-light-on-surface sm:text-4xl lg:text-[42px] lg:leading-[1.15] dark:text-white">
            {title}
          </h1>
          <p className="max-w-2xl font-body text-base leading-relaxed text-pretty text-light-on-surface-muted dark:text-white/80">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
