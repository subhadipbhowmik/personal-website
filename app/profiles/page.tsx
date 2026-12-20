import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/common/PageHeader";
import { ActionButton } from "@/components/ui/ActionButton";
import { MosaicHexOverlay } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { PROFILES, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Profiles",
  description:
    "Connect with Shubhadip Bhowmik across GitHub, LinkedIn, X, freeCodeCamp, LeetCode, YouTube, and book a meeting.",
};

export default function ProfilesPage() {
  return (
    <main className="bg-[#FAF9FE] dark:bg-[#0D0A16]">
      <PageHeader
        eyebrow="Connect & Socials"
        title="Let's Connect"
        description="Join me across platforms where we share ideas, collaborate on open source, learn together, and inspire each other."
        action={
          <ActionButton href={SITE_CONFIG.calBookingUrl} variant="violet" external>
            Book a Call
          </ActionButton>
        }
      />

      <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 md:py-10 lg:px-12 lg:py-[60px]">
        {/* Cal.com Meeting Banner */}
        <div className="soft-card relative mb-10 flex flex-col items-start justify-between gap-6 overflow-hidden bg-gradient-to-br from-[#F2ECFF] via-[#FAF7F2] to-[#FFF4E8] p-7 sm:flex-row sm:items-center sm:p-9 dark:from-[#1D1636] dark:via-[#171226] dark:to-[#221916]">
          <MosaicHexOverlay />
          <div className="relative max-w-xl">
            <SectionEyebrow label="1:1 Consultation" />
            <h2 className="mt-2 font-headline text-2xl font-semibold text-light-on-surface dark:text-white">
              Schedule a Meeting on Cal.com
            </h2>
            <p className="mt-1 font-body text-sm text-light-on-surface-muted dark:text-white/85">
              Want to discuss a web project, freelance collaboration, or tech
              mentorship? Pick a slot that works for you.
            </p>
          </div>
          <ActionButton
            href={SITE_CONFIG.calBookingUrl}
            variant="violet"
            external
            className="relative shrink-0"
          >
            Book Meeting
          </ActionButton>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROFILES.map((profile) => (
            <article
              key={profile.id}
              className="soft-card flex flex-col justify-between gap-5 bg-white p-6 dark:bg-dark-surface-elevated"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#F6F4FA] p-2.5 dark:bg-dark-surface-secondary">
                    <Image
                      src={profile.icon}
                      alt={profile.platform}
                      width={32}
                      height={32}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-label text-[11px] font-semibold uppercase tracking-wider text-light-primary dark:text-dark-primary">
                      {profile.platform}
                    </p>
                    <h2 className="truncate font-headline text-lg font-semibold text-light-on-surface dark:text-white">
                      {profile.handle}
                    </h2>
                  </div>
                </div>

                <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {profile.about}
                </p>
              </div>

              <ActionButton
                href={profile.link}
                variant="light"
                external
                className="w-fit"
              >
                {profile.btnText}
              </ActionButton>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
