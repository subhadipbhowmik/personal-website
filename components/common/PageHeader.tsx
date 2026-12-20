import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MosaicHexOverlay } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { SITE_CONFIG } from "@/data/site";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
  action?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  backHref = "/",
  backLabel = "Back to Home",
  action,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-black/5 bg-gradient-to-br from-[#F3EEFF] via-[#FAF7F2] to-[#FFF4E8] py-8 md:py-10 lg:py-[60px] dark:border-white/10 dark:from-[#161128] dark:via-[#14101E] dark:to-[#1E1512]">
      <MosaicHexOverlay />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mb-7 flex items-center justify-between gap-4">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-1.5 font-label text-xs font-medium text-light-on-surface-muted shadow-2xs backdrop-blur-sm transition-colors hover:text-[#5409DA] dark:bg-dark-surface-elevated dark:text-dark-on-surface-muted dark:hover:text-[#C4B5FD]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>
          {action}
        </div>

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex max-w-2xl flex-col gap-3">
            <SectionEyebrow label={eyebrow} />
            <h1 className="font-display text-3xl font-semibold tracking-tight text-balance text-light-on-surface sm:text-4xl dark:text-white">
              {title}
            </h1>
            <p className="max-w-prose font-body text-base leading-relaxed text-pretty text-light-on-surface-muted dark:text-white/80">
              {description}
            </p>
          </div>

          <div className="hidden shrink-0 items-center gap-3.5 rounded-lg border border-black/[0.06] bg-white/90 px-5 py-3.5 shadow-xs backdrop-blur-sm md:flex dark:border-white/10 dark:bg-dark-surface-elevated/90">
            <div className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-violet-100 dark:ring-white/10">
              <Image
                src={SITE_CONFIG.avatarUrl}
                alt={SITE_CONFIG.name}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-headline text-sm font-semibold text-light-on-surface dark:text-white">
                {SITE_CONFIG.name}
              </p>
              <p className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {SITE_CONFIG.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
