import Image from "next/image";
import { TechMeshOverlay } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { TOOLKIT_GROUPS } from "@/data/site";

export function ToolkitSection() {
  return (
    <section
      id="toolkit"
      className="relative overflow-hidden bg-[#FAF6EE] py-8 md:py-10 lg:py-[60px] dark:bg-[#171219]"
    >
      <TechMeshOverlay />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex max-w-2xl flex-col gap-2">
          <SectionEyebrow index="04" label="My Toolkit" tone="amber" />
          <h2 className="font-headline text-2xl font-semibold tracking-tight text-light-on-surface sm:text-3xl lg:text-[34px] dark:text-white">
            Technologies &amp; Stack I Build With.
          </h2>
          <p className="font-body text-base text-light-on-surface-muted dark:text-dark-on-surface-muted">
            Core languages, frameworks, databases, and design tools powering my
            production apps and open-source projects.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {TOOLKIT_GROUPS.map((group, idx) => {
            const isAmber = idx % 2 === 1;
            return (
              <div
                key={group.title}
                className="soft-card bg-white/95 p-6 backdrop-blur-sm dark:bg-dark-surface-elevated/95"
              >
                <div className="mb-4 flex items-center justify-between border-b border-black/[0.05] pb-3 dark:border-white/10">
                  <h3 className="font-headline text-base font-semibold text-light-on-surface dark:text-white">
                    {group.title}
                  </h3>
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isAmber
                        ? "text-[#B45309] dark:text-[#FBBF24]"
                        : "text-[#5409DA] dark:text-[#C4B5FD]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:grid-cols-3">
                  {group.items.map((skill) => (
                    <div
                      key={skill.name}
                      className={`flex items-center gap-3 rounded-md border border-black/[0.06] bg-[#FAF8FC] px-3 py-2.5 transition-colors dark:border-white/10 dark:bg-white/[0.04] ${
                        isAmber
                          ? "hover:border-[#D97706]/40 hover:bg-[#FFF9F2] dark:hover:border-[#FBBF24]/40"
                          : "hover:border-[#5409DA]/35 hover:bg-[#F5F1FF] dark:hover:border-[#C4B5FD]/40"
                      }`}
                    >
                      <div className="relative flex h-6 w-6 shrink-0 items-center justify-center">
                        <Image
                          src={skill.icon}
                          alt={skill.name}
                          width={24}
                          height={24}
                          className={`h-6 w-6 object-contain ${
                            skill.invertInDark ? "dark:invert" : ""
                          }`}
                        />
                      </div>
                      <span className="truncate font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                        {skill.name}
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
