import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  FolderGit2,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { MosaicHexOverlay } from "@/components/ui/SectionBackgrounds";
import { SITE_CONFIG } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Thank You",
  description:
    "Your message has been received by Shubhadip Bhowmik. Thank you for reaching out - explore projects, blog posts, or book a 1:1 call.",
  path: "/thank-you",
  robots: {
    index: false,
    follow: true,
  },
});

export default function ThankYouPage() {
  return (
    <main className="relative flex min-h-[72vh] items-center overflow-hidden bg-[#F9F7FD] py-8 sm:py-14 md:py-20 dark:bg-[#110D1D]">
      <MosaicHexOverlay />

      <div className="relative z-10 mx-auto w-full max-w-[780px] px-4 sm:px-8">
        <div className="soft-card bg-white p-5 sm:p-8 md:p-11 dark:bg-dark-surface-elevated">
          {/* Status Header */}
          <div className="mb-5 flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-electric-violet/10 text-electric-violet dark:bg-electric-violet/20 dark:text-[#C4B5FD]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <span className="inline-flex items-center rounded-full bg-[#FFF4E6] px-3 py-1 font-label text-[11px] font-semibold tracking-[0.12em] text-[#D97706] uppercase dark:bg-[#2A1D12] dark:text-[#FBBF24]">
              Message Received
            </span>
          </div>

          <h1 className="font-headline text-2xl font-bold tracking-tight text-light-on-surface sm:text-3xl md:text-4xl dark:text-white">
            Thank You for Reaching Out!
          </h1>

          <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-light-on-surface-muted sm:text-base dark:text-dark-on-surface-muted">
            Your inquiry has been saved safely and delivered to me. I usually respond
            within 24 hours. Meanwhile, feel free to schedule a quick call or connect
            directly if your request is time-sensitive.
          </p>

          {/* Direct Actions */}
          <div className="mt-7 grid grid-cols-1 gap-6 border-y border-black/[0.06] py-6 md:grid-cols-2 dark:border-white/10">
            <div className="flex flex-col gap-2.5">
              <span className="font-label text-[11px] font-semibold tracking-[0.12em] text-light-on-surface-muted uppercase dark:text-dark-on-surface-muted">
                Schedule a Meeting
              </span>
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                <ActionButton
                  href={SITE_CONFIG.calBookingUrl}
                  variant="violet"
                  className="w-full sm:w-auto"
                >
                  Book a 1:1 Call
                </ActionButton>
                <ActionButton
                  href={SITE_CONFIG.topmateUrl}
                  variant="light"
                  external
                  className="w-full sm:w-auto"
                >
                  Topmate
                </ActionButton>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="font-label text-[11px] font-semibold tracking-[0.12em] text-light-on-surface-muted uppercase dark:text-dark-on-surface-muted">
                Direct Contact
              </span>
              <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap">
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-violet-200/80 bg-[#F9F7FD] px-3 py-2.5 font-label text-xs font-medium text-light-on-surface transition-colors hover:border-[#5409DA] hover:text-light-primary sm:px-4 sm:py-2 dark:border-white/15 dark:bg-white/10 dark:text-white"
                >
                  <Phone
                    className="h-3.5 w-3.5 shrink-0 text-[#5409DA] dark:text-[#C4B5FD]"
                    aria-hidden="true"
                  />
                  <span>Call</span>
                </a>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-amber-200/80 bg-[#FFF8F1] px-3 py-2.5 font-label text-xs font-medium text-light-on-surface transition-colors hover:border-[#D97706] hover:text-[#B45309] sm:px-4 sm:py-2 dark:border-white/15 dark:bg-white/10 dark:text-white"
                >
                  <MessageCircle
                    className="h-3.5 w-3.5 shrink-0 text-[#D97706] dark:text-[#FBBF24]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-3 py-2.5 font-label text-xs font-medium text-light-on-surface transition-colors hover:border-[#5409DA] hover:text-light-primary sm:px-4 sm:py-2 dark:border-white/15 dark:bg-white/10 dark:text-white"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Return */}
          <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-label text-sm font-medium text-light-primary transition-colors hover:text-[#4F00D1] dark:text-[#C4B5FD]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Homepage</span>
            </Link>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/projects/"
                className="inline-flex items-center gap-1.5 font-label text-sm font-medium text-light-on-surface-muted transition-colors hover:text-light-on-surface dark:text-dark-on-surface-muted dark:hover:text-white"
              >
                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Explore Projects</span>
              </Link>
              <Link
                href="/blog/"
                className="inline-flex items-center gap-1.5 font-label text-sm font-medium text-light-on-surface-muted transition-colors hover:text-light-on-surface dark:text-dark-on-surface-muted dark:hover:text-white"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Read Blog</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
