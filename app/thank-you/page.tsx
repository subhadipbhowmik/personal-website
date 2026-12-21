import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, CheckCircle2, Mail, MessageCircle, Phone } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { MosaicHexOverlay } from "@/components/ui/SectionBackgrounds";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Thank You",
  description:
    "Your message has been received by Shubhadip Bhowmik. Thank you for reaching out - explore projects, blog posts, or book a 1:1 call.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function ThankYouPage() {
  return (
    <main className="relative overflow-hidden bg-[#F9F7FD] py-16 md:py-24 dark:bg-[#110D1D]">
      <MosaicHexOverlay />

      <div className="relative z-10 mx-auto max-w-[820px] px-4 sm:px-8">
        <div className="soft-card bg-white p-6 sm:p-10 md:p-12 dark:bg-dark-surface-elevated">
          <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-electric-violet/10 text-electric-violet dark:bg-electric-violet/20 dark:text-[#C4B5FD]">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>

          <span className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-[#D97706] dark:text-[#FBBF24]">
            Message Received
          </span>

          <h1 className="mt-2 font-headline text-3xl font-bold tracking-tight text-light-on-surface sm:text-4xl dark:text-white">
            Thank You for Reaching Out!
          </h1>

          <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
            Your inquiry has been saved safely and delivered to me. I usually respond within
            24 hours. Meanwhile, feel free to schedule a quick call or connect directly if your
            request is time-sensitive.
          </p>

          {/* Direct Actions */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-y border-black/[0.06] py-6 sm:grid-cols-2 dark:border-white/10">
            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-semibold uppercase tracking-[0.1em] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Schedule a Meeting
              </span>
              <div className="flex flex-wrap gap-2.5">
                <ActionButton href={SITE_CONFIG.calBookingUrl} variant="violet" external>
                  Book a 1:1 Call
                </ActionButton>
                <ActionButton href={SITE_CONFIG.topmateUrl} variant="light" external>
                  Topmate
                </ActionButton>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-semibold uppercase tracking-[0.1em] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Direct Contact
              </span>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-violet-200/80 bg-[#F9F7FD] px-4 py-2 font-label text-xs font-medium text-light-on-surface transition-colors hover:border-[#5409DA] hover:text-light-primary dark:border-white/15 dark:bg-white/10 dark:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-[#5409DA] dark:text-[#C4B5FD]" aria-hidden="true" />
                  <span>Call</span>
                </a>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/80 bg-[#FFF8F1] px-4 py-2 font-label text-xs font-medium text-light-on-surface transition-colors hover:border-[#D97706] hover:text-[#B45309] dark:border-white/15 dark:bg-white/10 dark:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#D97706] dark:text-[#FBBF24]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-4 py-2 font-label text-xs font-medium text-light-on-surface transition-colors hover:border-[#5409DA] hover:text-light-primary dark:border-white/15 dark:bg-white/10 dark:text-white"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Return */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-label text-sm font-medium text-light-primary transition-colors hover:text-[#4F00D1] dark:text-[#C4B5FD]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Homepage</span>
            </Link>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/my-projects/"
                className="inline-flex items-center gap-1.5 font-label text-sm font-medium text-light-on-surface-muted transition-colors hover:text-light-on-surface dark:text-dark-on-surface-muted dark:hover:text-white"
              >
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Explore Projects</span>
              </Link>
              <Link
                href="/blog/"
                className="font-label text-sm font-medium text-light-on-surface-muted transition-colors hover:text-light-on-surface dark:text-dark-on-surface-muted dark:hover:text-white"
              >
                Read Blog
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
