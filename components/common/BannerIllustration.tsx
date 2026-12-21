import type { ReactNode } from "react";

export type BannerVariant =
  | "blog"
  | "projects"
  | "book-meeting"
  | "certifications"
  | "memories"
  | "my-journey"
  | "notes"
  | "profiles"
  | "runner"
  | "tutorials";

interface VariantSpec {
  pills: [string, string, string];
  topBadge: string;
  bottomRightBadge: string;
  leftGlyph: string;
  bottomLeftGlyph: string;
  heroVisual: ReactNode;
}

function getVariantSpec(variant: BannerVariant): VariantSpec {
  switch (variant) {
    case "blog":
      return {
        pills: ["Engineering", "Architecture", "Essays"],
        topBadge: "MDX",
        bottomRightBadge: "RSS",
        leftGlyph: "</>",
        bottomLeftGlyph: "{ / }",
        heroVisual: (
          <g>
            {/* Cover landscape card */}
            <rect
              x="18"
              y="18"
              width="76"
              height="48"
              rx="8"
              fill="url(#violetSoftGrad)"
              stroke="#5409DA"
              strokeOpacity="0.22"
            />
            <circle cx="78" cy="31" r="6" fill="#F59E0B" fillOpacity="0.85" />
            <path
              d="M24 60 L44 40 L57 52 L67 44 L88 60 Z"
              fill="#7C3AED"
              fillOpacity="0.35"
            />
            {/* Editorial article lines */}
            <rect x="106" y="21" width="70" height="7" rx="3.5" fill="#5409DA" fillOpacity="0.28" />
            <rect x="106" y="34" width="84" height="5" rx="2.5" fill="#5409DA" fillOpacity="0.14" />
            <rect x="106" y="44" width="64" height="5" rx="2.5" fill="#5409DA" fillOpacity="0.14" />
            <rect x="106" y="54" width="76" height="5" rx="2.5" fill="#D97706" fillOpacity="0.25" />
          </g>
        ),
      };

    case "projects":
      return {
        pills: ["Next.js", "TypeScript", "Workers"],
        topBadge: "UI",
        bottomRightBadge: "LIVE",
        leftGlyph: "< />",
        bottomLeftGlyph: "git",
        heroVisual: (
          <g>
            <rect
              x="18"
              y="18"
              width="174"
              height="48"
              rx="8"
              fill="url(#violetSoftGrad)"
              stroke="#5409DA"
              strokeOpacity="0.22"
            />
            <circle cx="30" cy="30" r="3" fill="#5409DA" fillOpacity="0.55" />
            <circle cx="40" cy="30" r="3" fill="#D97706" fillOpacity="0.7" />
            <circle cx="50" cy="30" r="3" fill="#7C3AED" fillOpacity="0.35" />
            <rect x="28" y="40" width="68" height="6" rx="3" fill="#5409DA" fillOpacity="0.32" />
            <rect x="28" y="51" width="110" height="5" rx="2.5" fill="#5409DA" fillOpacity="0.15" />
            <rect x="148" y="34" width="34" height="22" rx="6" fill="#D97706" fillOpacity="0.18" stroke="#D97706" strokeOpacity="0.45" />
          </g>
        ),
      };

    case "book-meeting":
      return {
        pills: ["15 min", "30 min", "45 min"],
        topBadge: "IST",
        bottomRightBadge: "1:1",
        leftGlyph: "Cal",
        bottomLeftGlyph: "ICS",
        heroVisual: (
          <g>
            {/* Mini calendar grid inside tilted card */}
            <rect
              x="18"
              y="18"
              width="86"
              height="48"
              rx="8"
              fill="url(#violetSoftGrad)"
              stroke="#5409DA"
              strokeOpacity="0.22"
            />
            <rect x="25" y="25" width="14" height="10" rx="3" fill="#5409DA" fillOpacity="0.14" />
            <rect x="43" y="25" width="14" height="10" rx="3" fill="#5409DA" fillOpacity="0.85" />
            <rect x="61" y="25" width="14" height="10" rx="3" fill="#5409DA" fillOpacity="0.14" />
            <rect x="79" y="25" width="14" height="10" rx="3" fill="#D97706" fillOpacity="0.3" />
            <rect x="25" y="40" width="14" height="10" rx="3" fill="#5409DA" fillOpacity="0.14" />
            <rect x="43" y="40" width="14" height="10" rx="3" fill="#5409DA" fillOpacity="0.14" />
            <rect x="61" y="40" width="14" height="10" rx="3" fill="#D97706" fillOpacity="0.75" />
            <rect x="79" y="40" width="14" height="10" rx="3" fill="#5409DA" fillOpacity="0.14" />
            {/* Time slot bars */}
            <rect x="114" y="20" width="76" height="11" rx="5" fill="#5409DA" fillOpacity="0.22" />
            <rect x="114" y="36" width="76" height="11" rx="5" fill="#D97706" fillOpacity="0.22" />
            <rect x="114" y="52" width="56" height="11" rx="5" fill="#5409DA" fillOpacity="0.14" />
          </g>
        ),
      };

    case "certifications":
      return {
        pills: ["Verified", "Full-Stack", "Cloud"],
        topBadge: "A+",
        bottomRightBadge: "ID",
        leftGlyph: "CSS",
        bottomLeftGlyph: "JS",
        heroVisual: (
          <g>
            <rect
              x="18"
              y="18"
              width="174"
              height="48"
              rx="8"
              fill="url(#violetSoftGrad)"
              stroke="#5409DA"
              strokeOpacity="0.22"
            />
            <circle cx="48" cy="42" r="14" fill="#D97706" fillOpacity="0.22" stroke="#D97706" strokeOpacity="0.55" />
            <circle cx="48" cy="42" r="7" fill="#D97706" fillOpacity="0.8" />
            <rect x="74" y="29" width="84" height="7" rx="3.5" fill="#5409DA" fillOpacity="0.3" />
            <rect x="74" y="42" width="102" height="5" rx="2.5" fill="#5409DA" fillOpacity="0.16" />
            <rect x="74" y="52" width="60" height="5" rx="2.5" fill="#D97706" fillOpacity="0.3" />
          </g>
        ),
      };

    case "memories":
      return {
        pills: ["Campus", "Meetups", "Moments"],
        topBadge: "R2",
        bottomRightBadge: "RAW",
        leftGlyph: "IMG",
        bottomLeftGlyph: "35mm",
        heroVisual: (
          <g>
            <rect
              x="18"
              y="18"
              width="80"
              height="48"
              rx="8"
              fill="url(#violetSoftGrad)"
              stroke="#5409DA"
              strokeOpacity="0.22"
            />
            <circle cx="80" cy="31" r="6" fill="#F59E0B" fillOpacity="0.85" />
            <path d="M24 60 L44 38 L58 51 L70 43 L92 60 Z" fill="#5409DA" fillOpacity="0.3" />
            <rect
              x="108"
              y="18"
              width="82"
              height="48"
              rx="8"
              fill="url(#amberSoftGrad)"
              stroke="#D97706"
              strokeOpacity="0.28"
            />
            <circle cx="132" cy="34" r="7" fill="#5409DA" fillOpacity="0.35" />
            <rect x="118" y="49" width="62" height="6" rx="3" fill="#D97706" fillOpacity="0.32" />
          </g>
        ),
      };

    case "my-journey":
      return {
        pills: ["2019", "2025", "Builder"],
        topBadge: "GO",
        bottomRightBadge: "UP",
        leftGlyph: "01",
        bottomLeftGlyph: "->",
        heroVisual: (
          <g>
            <rect
              x="18"
              y="18"
              width="174"
              height="48"
              rx="8"
              fill="url(#violetSoftGrad)"
              stroke="#5409DA"
              strokeOpacity="0.22"
            />
            <path
              d="M34 52 C68 24, 118 58, 174 28"
              fill="none"
              stroke="#5409DA"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="34" cy="52" r="5" fill="#5409DA" />
            <circle cx="104" cy="41" r="5" fill="#D97706" />
            <circle cx="174" cy="28" r="5.5" fill="#5409DA" />
          </g>
        ),
      };

    case "notes":
      return {
        pills: ["HTML", "JavaScript", "Prep"],
        topBadge: "PDF",
        bottomRightBadge: "A+",
        leftGlyph: "##",
        bottomLeftGlyph: "[ ]",
        heroVisual: (
          <g>
            <rect
              x="18"
              y="18"
              width="174"
              height="48"
              rx="8"
              fill="url(#violetSoftGrad)"
              stroke="#5409DA"
              strokeOpacity="0.22"
            />
            <rect x="28" y="27" width="14" height="5" rx="2" fill="#D97706" fillOpacity="0.7" />
            <rect x="48" y="27" width="94" height="5" rx="2.5" fill="#5409DA" fillOpacity="0.3" />
            <rect x="28" y="39" width="14" height="5" rx="2" fill="#5409DA" fillOpacity="0.5" />
            <rect x="48" y="39" width="122" height="5" rx="2.5" fill="#5409DA" fillOpacity="0.16" />
            <rect x="28" y="51" width="14" height="5" rx="2" fill="#D97706" fillOpacity="0.7" />
            <rect x="48" y="51" width="84" height="5" rx="2.5" fill="#5409DA" fillOpacity="0.16" />
          </g>
        ),
      };

    case "profiles":
      return {
        pills: ["GitHub", "LinkedIn", "WP.org"],
        topBadge: "DEV",
        bottomRightBadge: "@",
        leftGlyph: "{ }",
        bottomLeftGlyph: "PR",
        heroVisual: (
          <g>
            <rect
              x="18"
              y="18"
              width="174"
              height="48"
              rx="8"
              fill="url(#violetSoftGrad)"
              stroke="#5409DA"
              strokeOpacity="0.22"
            />
            <circle cx="44" cy="42" r="14" fill="#5409DA" fillOpacity="0.2" stroke="#5409DA" strokeOpacity="0.45" />
            <circle cx="44" cy="39" r="5" fill="#5409DA" fillOpacity="0.75" />
            <rect x="68" y="28" width="80" height="7" rx="3.5" fill="#5409DA" fillOpacity="0.32" />
            <rect x="68" y="40" width="106" height="5" rx="2.5" fill="#5409DA" fillOpacity="0.15" />
            <rect x="68" y="51" width="52" height="5" rx="2.5" fill="#D97706" fillOpacity="0.45" />
          </g>
        ),
      };

    case "runner":
      return {
        pills: ["10 KM", "00:57:52", "5:47 /km"],
        topBadge: "PB",
        bottomRightBadge: "10K",
        leftGlyph: "#783",
        bottomLeftGlyph: "RUN",
        heroVisual: (
          <g>
            <rect
              x="18"
              y="18"
              width="174"
              height="48"
              rx="8"
              fill="url(#violetSoftGrad)"
              stroke="#5409DA"
              strokeOpacity="0.22"
            />
            {/* Pace bars */}
            <rect x="30" y="44" width="12" height="14" rx="3" fill="#5409DA" fillOpacity="0.25" />
            <rect x="48" y="36" width="12" height="22" rx="3" fill="#5409DA" fillOpacity="0.45" />
            <rect x="66" y="30" width="12" height="28" rx="3" fill="#5409DA" fillOpacity="0.75" />
            <rect x="84" y="34" width="12" height="24" rx="3" fill="#D97706" fillOpacity="0.75" />
            <rect x="102" y="26" width="12" height="32" rx="3" fill="#5409DA" fillOpacity="0.85" />
            <rect x="128" y="30" width="52" height="7" rx="3.5" fill="#D97706" fillOpacity="0.55" />
            <rect x="128" y="42" width="44" height="5" rx="2.5" fill="#5409DA" fillOpacity="0.2" />
          </g>
        ),
      };

    case "tutorials":
      return {
        pills: ["Web Dev", "SQL", "C++"],
        topBadge: "HD",
        bottomRightBadge: "YT",
        leftGlyph: "▶",
        bottomLeftGlyph: "16:9",
        heroVisual: (
          <g>
            <rect
              x="18"
              y="18"
              width="104"
              height="48"
              rx="8"
              fill="url(#violetSoftGrad)"
              stroke="#5409DA"
              strokeOpacity="0.24"
            />
            <circle cx="70" cy="42" r="13" fill="#5409DA" fillOpacity="0.85" />
            <path d="M66 36 L77 42 L66 48 Z" fill="#FFFFFF" />
            <rect x="132" y="22" width="58" height="7" rx="3.5" fill="#5409DA" fillOpacity="0.3" />
            <rect x="132" y="35" width="52" height="5" rx="2.5" fill="#5409DA" fillOpacity="0.16" />
            <rect x="132" y="46" width="46" height="5" rx="2.5" fill="#D97706" fillOpacity="0.4" />
          </g>
        ),
      };
  }
}

export function BannerIllustration({ variant }: { variant: BannerVariant }) {
  const spec = getVariantSpec(variant);

  return (
    <div
      aria-hidden="true"
      className="hidden lg:flex lg:shrink-0 lg:items-center lg:justify-end select-none pointer-events-none"
    >
      <svg
        viewBox="0 0 360 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[190px] w-[320px] xl:h-[210px] xl:w-[355px] overflow-visible"
      >
        <defs>
          <linearGradient id="bannerCardBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#EFE9FF" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="violetSoftGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5409DA" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.22" />
          </linearGradient>
          <linearGradient id="amberSoftGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D97706" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="nodeAmberBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF7EB" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.65" />
          </linearGradient>
          <filter id="isoSoftShadow" x="-15%" y="-15%" width="140%" height="150%">
            <feDropShadow
              dx="0"
              dy="14"
              stdDeviation="12"
              floodColor="#5409DA"
              floodOpacity="0.14"
            />
          </filter>
        </defs>

        {/* Subtle circuit / connection lines behind */}
        <path
          d="M52 54 L95 72 M48 168 L110 152 M248 64 L300 46 M262 152 L310 166"
          stroke="#5409DA"
          strokeOpacity="0.22"
          strokeWidth="1.25"
          strokeLinecap="round"
        />

        {/* Back depth plate under tilted main window */}
        <g transform="translate(88 46) rotate(12) skewX(-18)">
          <rect
            x="8"
            y="14"
            width="206"
            height="104"
            rx="14"
            fill="#5409DA"
            fillOpacity="0.11"
          />
          <rect
            x="0"
            y="0"
            width="210"
            height="104"
            rx="14"
            fill="url(#bannerCardBg)"
            stroke="#5409DA"
            strokeOpacity="0.28"
            strokeWidth="1.3"
            filter="url(#isoSoftShadow)"
          />

          {/* Variant inner visual */}
          {spec.heroVisual}

          {/* Bottom 3 Category Pills inside card */}
          <g transform="translate(18 76)">
            <rect
              x="0"
              y="0"
              width="58"
              height="18"
              rx="9"
              fill="#F2ECFF"
              stroke="#5409DA"
              strokeOpacity="0.28"
            />
            <text
              x="29"
              y="12"
              textAnchor="middle"
              fill="#5409DA"
              fontSize="8.5"
              fontWeight="600"
              fontFamily="Inter, system-ui, sans-serif"
            >
              {spec.pills[0]}
            </text>

            <rect
              x="64"
              y="0"
              width="62"
              height="18"
              rx="9"
              fill="#F2ECFF"
              stroke="#5409DA"
              strokeOpacity="0.28"
            />
            <text
              x="95"
              y="12"
              textAnchor="middle"
              fill="#5409DA"
              fontSize="8.5"
              fontWeight="600"
              fontFamily="Inter, system-ui, sans-serif"
            >
              {spec.pills[1]}
            </text>

            <rect
              x="132"
              y="0"
              width="54"
              height="18"
              rx="9"
              fill="#FFF4E6"
              stroke="#D97706"
              strokeOpacity="0.35"
            />
            <text
              x="159"
              y="12"
              textAnchor="middle"
              fill="#B45309"
              fontSize="8.5"
              fontWeight="600"
              fontFamily="Inter, system-ui, sans-serif"
            >
              {spec.pills[2]}
            </text>
          </g>
        </g>

        {/* Top-left floating micro badge */}
        <g transform="translate(26 30) rotate(-10)">
          <rect
            x="0"
            y="0"
            width="42"
            height="36"
            rx="9"
            fill="url(#bannerCardBg)"
            stroke="#5409DA"
            strokeOpacity="0.28"
            filter="url(#isoSoftShadow)"
          />
          <text
            x="21"
            y="22"
            textAnchor="middle"
            fill="#5409DA"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
          >
            {spec.leftGlyph}
          </text>
        </g>

        {/* Bottom-left stacked floating badge */}
        <g transform="translate(22 146) rotate(11) skewX(-16)">
          <rect
            x="4"
            y="7"
            width="48"
            height="30"
            rx="8"
            fill="#5409DA"
            fillOpacity="0.14"
          />
          <rect
            x="0"
            y="0"
            width="48"
            height="30"
            rx="8"
            fill="url(#bannerCardBg)"
            stroke="#5409DA"
            strokeOpacity="0.28"
          />
          <text
            x="24"
            y="19"
            textAnchor="middle"
            fill="#5409DA"
            fontSize="10"
            fontWeight="700"
            fontFamily="monospace"
          >
            {spec.bottomLeftGlyph}
          </text>
        </g>

        {/* Top-right floating violet badge */}
        <g transform="translate(284 26) rotate(9)">
          <rect
            x="0"
            y="0"
            width="44"
            height="38"
            rx="10"
            fill="url(#bannerCardBg)"
            stroke="#5409DA"
            strokeOpacity="0.28"
            filter="url(#isoSoftShadow)"
          />
          <text
            x="22"
            y="23"
            textAnchor="middle"
            fill="#5409DA"
            fontSize="11"
            fontWeight="700"
            fontFamily="Inter, system-ui, sans-serif"
          >
            {spec.topBadge}
          </text>
        </g>

        {/* Bottom-right floating warm amber badge */}
        <g transform="translate(286 144) rotate(-8)">
          <rect
            x="0"
            y="0"
            width="44"
            height="36"
            rx="10"
            fill="url(#nodeAmberBg)"
            stroke="#D97706"
            strokeOpacity="0.38"
            filter="url(#isoSoftShadow)"
          />
          <text
            x="22"
            y="22"
            textAnchor="middle"
            fill="#B45309"
            fontSize="11"
            fontWeight="700"
            fontFamily="Inter, system-ui, sans-serif"
          >
            {spec.bottomRightBadge}
          </text>
        </g>

        {/* Tiny floating 4-point sparkles */}
        <path
          d="M236 18 L239 25 L246 28 L239 31 L236 38 L233 31 L226 28 L233 25 Z"
          fill="#5409DA"
          fillOpacity="0.45"
        />
        <path
          d="M254 176 L256 181 L261 183 L256 185 L254 190 L252 185 L247 183 L252 181 Z"
          fill="#D97706"
          fillOpacity="0.6"
        />
        <circle cx="118" cy="186" r="4" fill="#5409DA" fillOpacity="0.3" />
        <circle cx="34" cy="108" r="3.5" fill="#D97706" fillOpacity="0.45" />
      </svg>
    </div>
  );
}
