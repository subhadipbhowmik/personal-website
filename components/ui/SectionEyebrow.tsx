import { cn } from "@/lib/utils";

export function SectionEyebrow({
  index,
  label,
  tone = "violet",
  className,
}: {
  index?: string;
  label: string;
  tone?: "violet" | "amber";
  className?: string;
}) {
  const toneClasses =
    tone === "amber"
      ? "text-[#B45309] dark:text-[#FBBF24]"
      : "text-[#5409DA] dark:text-[#C4B5FD]";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 font-label text-[11px] font-semibold uppercase tracking-[0.16em]",
        toneClasses,
        className
      )}
    >
      <span
        aria-hidden="true"
        className="h-[2px] w-5 rounded-full bg-current opacity-85"
      />
      {index && (
        <span className="font-mono text-[11px] opacity-65">{index}</span>
      )}
      <span>{label}</span>
    </div>
  );
}
