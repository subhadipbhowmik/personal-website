import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Code2,
  Compass,
  FileText,
  FolderGit2,
  GitBranch,
  Globe,
  Home,
  Images,
  Layers,
  Mail,
  MessageCircle,
  PlayCircle,
  Terminal,
  User,
  Users,
} from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { FooterBackdropOverlay } from "@/components/ui/SectionBackgrounds";
import {
  EXPLORE_ROUTES,
  PRIMARY_NAV,
  PROJECTS,
  SITE_CONFIG,
} from "@/data/site";

function getExploreIcon(href: string) {
  switch (href) {
    case "/":
      return Home;
    case "/#about":
      return User;
    case "/projects":
      return FolderGit2;
    case "/#experience":
      return Briefcase;
    case "/blog":
      return BookOpen;
    default:
      return Layers;
  }
}

function getResourceIcon(href: string) {
  switch (href) {
    case "/my-journey":
      return Compass;
    case "/tutorials":
      return PlayCircle;
    case "/notes":
      return FileText;
    case "/certifications":
      return Award;
    case "/memories":
      return Images;
    case "/profiles":
      return Users;
    default:
      return Layers;
  }
}

export function SiteFooter() {
  const socialLinks = [
    {
      label: "GitHub",
      href: SITE_CONFIG.social.github,
      icon: GitBranch,
      accent: "violet" as const,
    },
    {
      label: "LinkedIn",
      href: SITE_CONFIG.social.linkedin,
      icon: Briefcase,
      accent: "violet" as const,
    },
    {
      label: "X (Twitter)",
      href: SITE_CONFIG.social.x,
      icon: Globe,
      accent: "amber" as const,
    },
    {
      label: "freeCodeCamp",
      href: SITE_CONFIG.social.freecodecamp,
      icon: Terminal,
      accent: "amber" as const,
    },
    {
      label: "WhatsApp",
      href: SITE_CONFIG.whatsappUrl,
      icon: MessageCircle,
      accent: "amber" as const,
    },
    {
      label: "Email",
      href: `mailto:${SITE_CONFIG.email}`,
      icon: Mail,
      accent: "violet" as const,
    },
  ];

  return (
    <footer className="bg-white px-3 pt-4 pb-6 sm:px-6 lg:px-8 dark:bg-[#0D0A16]">
      <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-tl-[44px] rounded-tr-2xl rounded-br-[44px] rounded-bl-2xl border border-[#5409DA]/12 bg-gradient-to-br from-[#F3ECFF] via-[#FAF7F2] to-[#FFF4E6] px-6 py-9 shadow-[0_18px_50px_-24px_rgba(84,9,218,0.22)] sm:rounded-tl-[64px] sm:rounded-br-[64px] sm:px-10 sm:py-12 lg:px-12 dark:border-white/10 dark:from-[#17122B] dark:via-[#141020] dark:to-[#1E1614]">
        <FooterBackdropOverlay />

        <div className="relative z-10 flex flex-col gap-9">
          {/* Top Brand + Action Banner */}
          <div className="flex flex-col items-start justify-between gap-6 border-b border-black/[0.07] pb-8 md:flex-row md:items-center dark:border-white/10">
            <div className="flex items-start gap-4">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-[#5409DA]/20 dark:ring-[#C4B5FD]/30">
                <Image
                  src={SITE_CONFIG.avatarUrl}
                  alt={SITE_CONFIG.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="flex max-w-md flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-headline text-xl font-bold tracking-tight text-light-on-surface dark:text-white">
                    {SITE_CONFIG.wordmark}
                  </span>
                  <span className="rounded-md bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#5409DA] shadow-2xs dark:bg-white/10 dark:text-[#C4B5FD]">
                    {SITE_CONFIG.timezone}
                  </span>
                </div>
                <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  Web developer, UI designer, and builder crafting thoughtful digital
                  products from {SITE_CONFIG.location}.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ActionButton
                href={SITE_CONFIG.calBookingUrl}
                variant="violet"
                size="sm"
                external
              >
                Book a 1:1 Call
              </ActionButton>
              <ActionButton
                href={SITE_CONFIG.resumeUrl}
                variant="light"
                size="sm"
                external
              >
                View Resume
              </ActionButton>
            </div>
          </div>

          {/* 4-Column Rounded Card Navigation with Icons */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Explore */}
            <nav
              aria-label="Footer Sections"
              className="flex flex-col gap-3 rounded-2xl border border-black/[0.05] bg-white/80 p-5 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.04]"
            >
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-[#5409DA] dark:text-[#C4B5FD]">
                Explore
              </span>
              <div className="flex flex-col gap-1.5">
                {PRIMARY_NAV.map((item) => {
                  const Icon = getExploreIcon(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group flex items-center gap-2.5 rounded-lg px-2 py-1.5 font-body text-sm text-light-on-surface-muted transition-colors hover:bg-[#F3EEFF] hover:text-[#5409DA] dark:text-dark-on-surface-muted dark:hover:bg-white/10 dark:hover:text-[#C4B5FD]"
                    >
                      <Icon
                        className="h-4 w-4 shrink-0 text-[#5409DA]/75 transition-colors group-hover:text-[#5409DA] dark:text-[#C4B5FD]/75 dark:group-hover:text-[#C4B5FD]"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </nav>

            {/* Resources */}
            <nav
              aria-label="Footer Resources"
              className="flex flex-col gap-3 rounded-2xl border border-black/[0.05] bg-white/80 p-5 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.04]"
            >
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">
                Resources
              </span>
              <div className="flex flex-col gap-1.5">
                {EXPLORE_ROUTES.filter(
                  (r) => r.href !== "/projects" && r.href !== "/blog"
                ).map((item) => {
                  const Icon = getResourceIcon(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group flex items-center gap-2.5 rounded-lg px-2 py-1.5 font-body text-sm text-light-on-surface-muted transition-colors hover:bg-[#FFF4E6] hover:text-[#B45309] dark:text-dark-on-surface-muted dark:hover:bg-white/10 dark:hover:text-[#FBBF24]"
                    >
                      <Icon
                        className="h-4 w-4 shrink-0 text-[#D97706]/80 transition-colors group-hover:text-[#B45309] dark:text-[#FBBF24]/80 dark:group-hover:text-[#FBBF24]"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </nav>

            {/* Case Studies */}
            <nav
              aria-label="Footer Featured Projects"
              className="flex flex-col gap-3 rounded-2xl border border-black/[0.05] bg-white/80 p-5 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.04]"
            >
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-[#5409DA] dark:text-[#C4B5FD]">
                Case Studies
              </span>
              <div className="flex flex-col gap-1.5">
                {PROJECTS.slice(0, 6).map((project) => (
                  <Link
                    key={project.id}
                    href={project.detailHref}
                    className="group flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 font-body text-sm text-light-on-surface-muted transition-colors hover:bg-[#F3EEFF] hover:text-[#5409DA] dark:text-dark-on-surface-muted dark:hover:bg-white/10 dark:hover:text-[#C4B5FD]"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <Code2
                        className="h-4 w-4 shrink-0 text-[#5409DA]/75 transition-colors group-hover:text-[#5409DA] dark:text-[#C4B5FD]/75 dark:group-hover:text-[#C4B5FD]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{project.title}</span>
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </nav>

            {/* Connect */}
            <div className="flex flex-col gap-3 rounded-2xl border border-black/[0.05] bg-white/80 p-5 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.04]">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">
                Connect
              </span>
              <div className="flex flex-col gap-1.5">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  const isAmber = social.accent === "amber";
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={
                        social.href.startsWith("mailto:")
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className={`group flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 font-body text-sm text-light-on-surface-muted transition-colors dark:text-dark-on-surface-muted ${
                        isAmber
                          ? "hover:bg-[#FFF4E6] hover:text-[#B45309] dark:hover:bg-white/10 dark:hover:text-[#FBBF24]"
                          : "hover:bg-[#F3EEFF] hover:text-[#5409DA] dark:hover:bg-white/10 dark:hover:text-[#C4B5FD]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isAmber
                              ? "text-[#D97706]/80 dark:text-[#FBBF24]/80"
                              : "text-[#5409DA]/75 dark:text-[#C4B5FD]/75"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{social.label}</span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 opacity-50 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Clean Bottom Bar (No Back-to-Top Button) */}
          <div className="flex flex-col items-start justify-between gap-3 border-t border-black/[0.07] pt-6 sm:flex-row sm:items-center dark:border-white/10">
            <p className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              © {new Date().getFullYear()} {SITE_CONFIG.name}. Crafted with Next.js &amp; Tailwind CSS.
            </p>
            <p className="font-mono text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {SITE_CONFIG.location} · Open to thoughtful collaborations
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
