import type { Metadata } from "next";
import Image from "next/image";
import { Building2, Calendar } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { ActionButton } from "@/components/ui/ActionButton";
import { PaperScratchOverlay } from "@/components/ui/SectionBackgrounds";
import { ALL_COURSES } from "@/data/courses";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Certifications",
  description:
    "Verified certifications and technical achievements by Shubhadip Bhowmik.",
  path: "/certifications",
});

export default function CertificationsPage() {
  return (
    <main className="relative overflow-hidden bg-[#FAF7F2] dark:bg-[#0D0A16]">
      <PageHeader
        eyebrow="Credentials"
        title="Certifications"
        description="Verified courses, engineering tracks, and certifications completed to stay sharp with modern software tools."
      />

      <section className="relative py-8 md:py-10 lg:py-[60px]">
        <PaperScratchOverlay />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {ALL_COURSES.map((course) => (
              <article
                key={course.id}
                className="soft-card group flex flex-col justify-between overflow-hidden bg-white p-5 dark:bg-dark-surface-elevated"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md bg-[#F6F4FA] dark:bg-dark-surface-secondary">
                    <Image
                      src={course.certificateImage}
                      alt={`Certificate for ${course.courseTitle}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-cover transition-transform duration-image-hover group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-col gap-3.5 px-1 pt-5">
                    <div className="flex items-center gap-3.5">
                      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[#F5F5F7] p-1.5 dark:bg-dark-surface-secondary">
                        <Image
                          src={course.organisationLogo}
                          alt={course.organisationName}
                          fill
                          sizes="44px"
                          className="object-contain p-1"
                        />
                      </div>
                      <h2 className="font-headline text-lg font-semibold text-light-on-surface dark:text-white">
                        {course.courseTitle}
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3 py-1 dark:bg-dark-surface-secondary">
                        <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{course.organisationName}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3 py-1 dark:bg-dark-surface-secondary">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Issued: {course.issueDate}</span>
                      </span>
                    </div>

                    {course.skillsGained.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {course.skillsGained.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full bg-accent-soft px-3 py-1 font-label text-xs font-medium text-light-primary dark:bg-white/10 dark:text-dark-primary"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-5 border-t border-black/5 px-1 pt-4 pb-1 dark:border-white/10">
                  <ActionButton
                    href={course.credentialUrl}
                    variant="dark"
                    external
                    className="w-full justify-center"
                  >
                    View Credential
                  </ActionButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
