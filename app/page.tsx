import type { Metadata } from "next";
import { AboutSection } from "@/components/home/AboutSection";
import { BlogPreviewSection } from "@/components/home/BlogPreviewSection";
import { ContactSection } from "@/components/home/ContactSection";
import { EducationEventsSection } from "@/components/home/EducationEventsSection";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { HeroSection } from "@/components/home/HeroSection";
import { MemoriesSection } from "@/components/home/MemoriesSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { ToolkitSection } from "@/components/home/ToolkitSection";
import { SITE_CONFIG } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  path: "/",
});

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ToolkitSection />
      <ExperienceSection />
      <BlogPreviewSection />
      <EducationEventsSection />
      <MemoriesSection />
      <ContactSection />
    </main>
  );
}
