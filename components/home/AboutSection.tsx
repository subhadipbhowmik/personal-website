import { ActionButton } from "@/components/ui/ActionButton";
import { PaperScratchOverlay } from "@/components/ui/SectionBackgrounds";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

const HIGHLIGHTS = [
  { value: "3+", label: "Years shipping web & mobile products" },
  { value: "19+", label: "Technical blogs & developer essays" },
  { value: "07+", label: "Live apps, tools & VS Code extensions" },
  { value: "B.C.A.", label: "Chandigarh University · Class of 2025" },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FAF7F2] py-8 md:py-10 lg:py-[60px] dark:bg-[#141118]"
    >
      <PaperScratchOverlay />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Heading + Quote */}
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            <SectionEyebrow index="02" label="About Me" tone="amber" />

            <h2 className="font-headline text-2xl font-semibold tracking-tight text-balance text-light-on-surface sm:text-3xl lg:text-[34px] dark:text-white">
              Curious by Nature. A Builder by Choice.
            </h2>

            <blockquote className="border-l-2 border-[#D97706]/50 pl-4 font-body text-sm italic leading-relaxed text-light-on-surface-muted dark:border-[#FBBF24]/50 dark:text-dark-on-surface-muted">
              &ldquo;I like building things, solving problems and exploring
              what&apos;s possible.&rdquo;
            </blockquote>
          </div>

          {/* Right Narrative + Typographic Metric Strip */}
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-7">
            <p className="font-body text-base leading-relaxed text-pretty text-light-on-surface sm:text-[17px] dark:text-dark-on-surface">
              I&apos;m a software developer at{" "}
              <span className="font-semibold">NY Softech India</span> and
              founder of <span className="font-semibold">Qurexo</span>,
              building responsive, scalable, and user-focused digital
              experiences across frontend engineering, backend architecture, and
              full-stack systems.
            </p>
            <p className="font-body text-sm leading-relaxed text-pretty text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Beyond client work, I create independent web utilities, publish
              articles on freeCodeCamp and my blog, contribute to open-source
              programs like Hacktoberfest &amp; GirlScript Summer of Code, and
              share interview prep notes for aspiring developers.
            </p>

            {/* Clean Typographic Metric Strip */}
            <div className="grid grid-cols-2 gap-6 border-y border-[#D97706]/15 py-5 sm:grid-cols-4 dark:border-white/10">
              {HIGHLIGHTS.map((item, idx) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <span
                    className={`font-display text-2xl font-semibold tracking-tight ${
                      idx % 2 === 1
                        ? "text-[#B45309] dark:text-[#FBBF24]"
                        : "text-[#5409DA] dark:text-[#C4B5FD]"
                    }`}
                  >
                    {item.value}
                  </span>
                  <span className="font-body text-xs leading-snug text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <ActionButton href="/my-journey/" variant="dark">
                Read My Story
              </ActionButton>
              <ActionButton href="/profiles/" variant="light">
                Coding Profiles
              </ActionButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
