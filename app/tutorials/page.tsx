import type { Metadata } from "next";
import { Calendar, Eye } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ALL_VIDEOS } from "@/data/tutorials";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Tutorials",
  description:
    "Video tutorials on Web Development, Software Development, SQL, C++, and Cloud Deployment by Shubhadip Bhowmik.",
  path: "/tutorials",
});

export default function TutorialsPage() {
  const [featuredVideo, ...otherVideos] = ALL_VIDEOS;

  return (
    <main className="bg-white dark:bg-[#0D0A16]">
      <PageHeader
        eyebrow="Video Tutorials"
        title="Sharing Tutorials"
        description="Sharing knowledge and skills through practical YouTube tutorials on Web Development, SQL, C++, and deployment."
      />

      {/* Featured Theater Video */}
      {featuredVideo && (
        <section className="bg-[#FAF7F2] py-8 md:py-10 lg:py-[60px] dark:bg-[#141118]">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <SectionEyebrow label="Featured Walkthrough" />
              <span className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {featuredVideo.vidViews} · {featuredVideo.vidCreated}
              </span>
            </div>
            <div className="soft-card overflow-hidden bg-white p-3 dark:bg-dark-surface-elevated">
              <div className="aspect-video w-full overflow-hidden rounded-md bg-black">
                <iframe
                  className="h-full w-full"
                  src={featuredVideo.vidUrl.replace(
                    "youtu.be",
                    "www.youtube.com/embed"
                  )}
                  title={featuredVideo.vidTitle}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <div className="px-3 pt-4 pb-2">
                <h2 className="font-headline text-xl font-semibold text-light-on-surface dark:text-white">
                  {featuredVideo.vidTitle}
                </h2>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Playlist Grid */}
      <section className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 md:py-10 lg:px-12 lg:py-[60px]">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {otherVideos.map((video) => (
            <article
              key={video.vidId}
              className="soft-card flex flex-col overflow-hidden bg-[#F7F8FC] p-4 dark:bg-dark-surface-elevated"
            >
              <div className="aspect-video w-full overflow-hidden rounded-md bg-black">
                <iframe
                  className="h-full w-full"
                  src={video.vidUrl.replace("youtu.be", "www.youtube.com/embed")}
                  title={video.vidTitle}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 px-2 pt-4 pb-2">
                <h2 className="font-headline text-lg font-semibold text-light-on-surface dark:text-white">
                  {video.vidTitle}
                </h2>
                <div className="flex items-center justify-between border-t border-black/5 pt-3 font-body text-xs text-light-on-surface-muted dark:border-white/10 dark:text-dark-on-surface-muted">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 dark:bg-dark-surface-secondary">
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{video.vidViews}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 dark:bg-dark-surface-secondary">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{video.vidCreated}</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
