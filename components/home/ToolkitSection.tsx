import Image from "next/image";
import { TechMeshOverlay } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { TOOLKIT_GROUPS } from "@/data/site";

export function ToolkitSection() {
  return (
    <section
      id="toolkit"
      className="relative overflow-hidden bg-[#FFF9F2] py-8 md:py-10 lg:py-[60px] dark:bg-[#141020]"
    >
      <TechMeshOverlay />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col gap-2">
          <SectionEyebrow index="04" label="My Toolkit" tone="amber" />
          <h2 className="font-headline text-2xl font-semibold tracking-tight text-light-on-surface sm:text-3xl lg:text-[34px] dark:text-white">
            Tools I Use to Bring Ideas to Life.
          </h2>
          <p className="max-w-xl font-body text-base text-light-on-surface-muted dark:text-dark-on-surface-muted">
            Core technologies, developer tooling, and engineering mindsets I rely
            on to ship production software.
          </p>
        </div>

        {/* 2x2 Technical Grid + Full-Width Soft Skills Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {TOOLKIT_GROUPS.map((group, idx) => {
            const isFullWidth =
              TOOLKIT_GROUPS.length % 2 === 1 && idx === TOOLKIT_GROUPS.length - 1;
            const isAmberAccent = idx % 2 === 1;

            return (
              <div
                key={group.title}
                className={`soft-card bg-white/95 p-5 backdrop-blur-sm sm:p-6 dark:bg-dark-surface-elevated ${
                  isFullWidth ? "lg:col-span-2" : ""
                }`}
              >
                <div className="mb-5 flex items-center gap-3 border-b border-black/[0.06] pb-3.5 dark:border-white/10">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${
                      isAmberAccent
                        ? "bg-[#FFF4E6] dark:bg-[#2A1F14]"
                        : "bg-[#F3EEFF] dark:bg-[#22193D]"
                    }`}
                  >
                    <Image
                      src={group.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5 object-contain"
                    />
                  </span>
                  <h3 className="font-headline text-lg font-semibold text-light-on-surface dark:text-white">
                    {group.title}
                  </h3>
                </div>

                {/* Natural variable-width flex-wrap chips */}
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="inline-flex items-center gap-2 rounded-md border border-black/[0.06] bg-[#FAF9FE] px-3.5 py-2 transition-colors hover:border-[#5409DA]/35 hover:bg-white dark:border-white/10 dark:bg-dark-surface-secondary dark:hover:border-[#C4B5FD]/35"
                    >
                      <Image
                        src={tech.icon}
                        alt={tech.name}
                        width={20}
                        height={20}
                        className={`h-5 w-5 shrink-0 object-contain ${
                          tech.invertInDark ? "dark:invert" : ""
                        }`}
                      />
                      <span className="font-label text-[13px] font-medium whitespace-nowrap text-light-on-surface dark:text-white">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
