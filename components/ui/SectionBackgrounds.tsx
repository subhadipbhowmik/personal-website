import { useId } from "react";
import { cn } from "@/lib/utils";

export function DotPattern({
  className,
  size = 22,
  radius = 1.15,
}: {
  className?: string;
  size?: number;
  radius?: number;
}) {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full fill-[#5409DA]/14 dark:fill-[#C4B5FD]/14",
        className
      )}
    >
      <defs>
        <pattern
          id={id}
          width={size}
          height={size}
          patternUnits="userSpaceOnUse"
          patternContentUnits="userSpaceOnUse"
        >
          <circle cx={size / 2} cy={size / 2} r={radius} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
    </svg>
  );
}

export function GridPattern({
  className,
  size = 44,
}: {
  className?: string;
  size?: number;
}) {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full stroke-[#5409DA]/[0.055] dark:stroke-[#C4B5FD]/[0.045]",
        className
      )}
    >
      <defs>
        <pattern
          id={id}
          width={size}
          height={size}
          patternUnits="userSpaceOnUse"
        >
          <path d={`M ${size} 0 L 0 0 0 ${size}`} fill="none" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
    </svg>
  );
}

export function DiagonalPattern({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full stroke-electric-violet/[0.05] dark:stroke-white/[0.035]",
        className
      )}
    >
      <defs>
        <pattern
          id={id}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(35)"
        >
          <line x1="0" y1="0" x2="0" y2="24" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
    </svg>
  );
}

/**
 * Inspired by the Scrimba mosaic artwork:
 * Fine film grain + subtle multi-directional scratch hairlines + floating crisp hexagon outlines.
 */
export function MosaicHexOverlay({ className }: { className?: string }) {
  const hexId = useId();
  const grainId = useId();
  const scratchId = useId();

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {/* Crisp geometric hexagon outlines */}
      <svg className="absolute inset-0 h-full w-full stroke-white/60 dark:stroke-white/12">
        <defs>
          <pattern
            id={hexId}
            width="280"
            height="242"
            patternUnits="userSpaceOnUse"
          >
            <polygon
              points="70,12 122,42 122,102 70,132 18,102 18,42"
              fill="none"
              strokeWidth="1.2"
            />
            <polygon
              points="210,74 252,98 252,146 210,170 168,146 168,98"
              fill="none"
              strokeWidth="1"
            />
            <polygon
              points="136,154 166,171 166,205 136,222 106,205 106,171"
              fill="none"
              strokeWidth="0.9"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${hexId})`} />
      </svg>

      {/* Ultra-fine micro scratches */}
      <svg className="absolute inset-0 h-full w-full stroke-slate-900/[0.04] dark:stroke-white/[0.035]">
        <defs>
          <pattern
            id={scratchId}
            width="160"
            height="160"
            patternUnits="userSpaceOnUse"
          >
            <path d="M12 28 L44 16" strokeWidth="0.6" />
            <path d="M98 42 L134 54" strokeWidth="0.5" />
            <path d="M38 118 L74 102" strokeWidth="0.5" />
            <path d="M112 132 L148 112" strokeWidth="0.6" />
            <path d="M64 62 L82 88" strokeWidth="0.45" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${scratchId})`} />
      </svg>

      {/* Subtle tactile film grain */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.045] mix-blend-multiply dark:opacity-[0.07] dark:mix-blend-screen">
        <filter id={grainId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${grainId})`} />
      </svg>
    </div>
  );
}

/**
 * Tactile warm-paper scratch & noise texture for neutral / cream editorial bands.
 */
export function PaperScratchOverlay({ className }: { className?: string }) {
  const scratchId = useId();
  const grainId = useId();

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <svg className="absolute inset-0 h-full w-full stroke-amber-900/[0.045] dark:stroke-white/[0.03]">
        <defs>
          <pattern
            id={scratchId}
            width="140"
            height="140"
            patternUnits="userSpaceOnUse"
          >
            <path d="M10 20 L38 14" strokeWidth="0.55" />
            <path d="M84 32 L120 46" strokeWidth="0.5" />
            <path d="M25 96 L58 84" strokeWidth="0.5" />
            <path d="M96 118 L128 98" strokeWidth="0.55" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${scratchId})`} />
      </svg>
      <svg className="absolute inset-0 h-full w-full opacity-[0.03] dark:opacity-[0.05]">
        <filter id={grainId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${grainId})`} />
      </svg>
    </div>
  );
}

/**
 * Clean isometric diamond & hairline lattice background for technical toolkit sections.
 */
export function TechMeshOverlay({ className }: { className?: string }) {
  const meshId = useId();
  const dotId = useId();

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <svg className="absolute inset-0 h-full w-full stroke-[#D97706]/[0.07] dark:stroke-[#FBBF24]/[0.06]">
        <defs>
          <pattern
            id={meshId}
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path d="M32 0 L64 32 L32 64 L0 32 Z" fill="none" strokeWidth="0.9" />
            <circle cx="32" cy="32" r="1.4" fill="currentColor" stroke="none" className="text-[#5409DA]/[0.12] dark:text-[#C4B5FD]/[0.12]" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${meshId})`} />
      </svg>
      <svg className="absolute inset-0 h-full w-full fill-[#5409DA]/[0.06] dark:fill-[#C4B5FD]/[0.05]">
        <defs>
          <pattern
            id={dotId}
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="16" cy="16" r="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${dotId})`} />
      </svg>
    </div>
  );
}

/**
 * Sweeping diagonal rounded ribbons & ambient geometry for the standout footer.
 */
export function FooterBackdropOverlay({ className }: { className?: string }) {
  const gridId = useId();

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <svg className="absolute inset-0 h-full w-full stroke-[#5409DA]/[0.035] dark:stroke-[#C4B5FD]/[0.04]">
        <defs>
          <pattern
            id={gridId}
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path d="M48 0 L0 0 0 48" fill="none" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${gridId})`} />
      </svg>

      {/* Diagonal rounded pill & wave bands flowing top-left -> bottom-right */}
      <svg
        viewBox="0 0 1280 440"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M-120 -60 C 260 60, 420 260, 820 340 C 1060 388, 1210 430, 1400 500"
          className="stroke-[#5409DA]/[0.10] dark:stroke-[#C4B5FD]/[0.12]"
          strokeWidth="64"
          strokeLinecap="round"
        />
        <path
          d="M-60 -110 C 340 20, 520 210, 920 290 C 1150 336, 1270 380, 1440 440"
          className="stroke-[#D97706]/[0.085] dark:stroke-[#FBBF24]/[0.10]"
          strokeWidth="42"
          strokeLinecap="round"
        />
        <rect
          x="-90"
          y="-30"
          width="520"
          height="130"
          rx="65"
          transform="rotate(18 -90 -30)"
          className="fill-[#5409DA]/[0.05] dark:fill-[#C4B5FD]/[0.06]"
        />
        <rect
          x="780"
          y="210"
          width="620"
          height="150"
          rx="75"
          transform="rotate(18 780 210)"
          className="fill-[#D97706]/[0.06] dark:fill-[#FBBF24]/[0.065]"
        />
      </svg>
    </div>
  );
}
