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
  Footprints,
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
    case "/runner":
      return Footprints;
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
    },
    {
      label: "LinkedIn",
      href: SITE_CONFIG.social.linkedin,
      icon: Briefcase,
    },
    {
      label: "X (Twitter)",
      href: SITE_CONFIG.social.x,
      icon: Globe,
    },
    {
      label: "freeCodeCamp",
      href: SITE_CONFIG.social.freecodecamp,
      icon: Terminal,
    },
    {
      label: "WhatsApp",
      href: SITE_CONFIG.whatsappUrl,
      icon: MessageCircle,
    },
    {
      label: "Email",
      href: `mailto:${SITE_CONFIG.email}`,
      icon: Mail,
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-black/[0.06] bg-[#FAF9FE] dark:border-white/10 dark:bg-[#0D0A16]">
      <FooterBackdropOverlay />

      <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col gap-10 px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
        {/* Top Brand + Minimal Actions */}
        <div className="flex flex-col items-start justify-between gap-5 border-b border-black/[0.06] pb-8 md:flex-row md:items-center dark:border-white/10">
          <div className="flex max-w-md flex-col gap-1.5">
            <span className="font-headline text-lg font-bold tracking-tight text-light-on-surface dark:text-white">
              {SITE_CONFIG.wordmark}
            </span>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Web developer and designer building clean digital products from{" "}
              {SITE_CONFIG.location}.
            </p>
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

        {/* Minimal Unboxed 4-Column Navigation (clean text + icon hover, zero boxy highlight bars) */}
        <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-4">
          <nav aria-label="Footer Sections" className="flex flex-col gap-3">
            <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Explore
            </span>
            <div className="flex flex-col gap-2">
              {PRIMARY_NAV.map((item) => {
                const Icon = getExploreIcon(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group inline-flex w-fit items-center gap-2 font-body text-sm text-light-on-surface-muted transition-colors hover:text-[#5409DA] dark:text-dark-on-surface-muted dark:hover:text-[#C4B5FD]"
                  >
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 opacity-65 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>

          <nav aria-label="Footer Resources" className="flex flex-col gap-3">
            <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Resources
            </span>
            <div className="flex flex-col gap-2">
              {EXPLORE_ROUTES.filter(
                (r) => r.href !== "/projects" && r.href !== "/blog"
              ).map((item) => {
                const Icon = getResourceIcon(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group inline-flex w-fit items-center gap-2 font-body text-sm text-light-on-surface-muted transition-colors hover:text-[#5409DA] dark:text-dark-on-surface-muted dark:hover:text-[#C4B5FD]"
                  >
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 opacity-65 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>

          <nav
            aria-label="Footer Featured Projects"
            className="flex flex-col gap-3"
          >
            <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Projects
            </span>
            <div className="flex flex-col gap-2">
              {PROJECTS.slice(0, 5).map((project) => (
                <Link
                  key={project.id}
                  href={project.detailHref}
                  className="group inline-flex w-fit items-center gap-2 font-body text-sm text-light-on-surface-muted transition-colors hover:text-[#5409DA] dark:text-dark-on-surface-muted dark:hover:text-[#C4B5FD]"
                >
                  <Code2
                    className="h-3.5 w-3.5 shrink-0 opacity-65 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span>{project.title}</span>
                </Link>
              ))}
            </div>
          </nav>

          <div className="flex flex-col gap-3">
            <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Connect
            </span>
            <div className="flex flex-col gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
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
                    className="group inline-flex w-fit items-center gap-2 font-body text-sm text-light-on-surface-muted transition-colors hover:text-[#5409DA] dark:text-dark-on-surface-muted dark:hover:text-[#C4B5FD]"
                  >
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 opacity-65 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    <span>{social.label}</span>
                    <ArrowUpRight
                      className="h-3 w-3 shrink-0 opacity-40 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clean Bottom Strip */}
        <div className="flex flex-col items-start justify-between gap-2 border-t border-black/[0.06] pt-6 sm:flex-row sm:items-center dark:border-white/10">
          <p className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {SITE_CONFIG.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
