import { AboutSection } from "@/components/home/AboutSection";
import { BlogPreviewSection } from "@/components/home/BlogPreviewSection";
import { ContactSection } from "@/components/home/ContactSection";
import { EducationEventsSection } from "@/components/home/EducationEventsSection";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { HeroSection } from "@/components/home/HeroSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { ToolkitSection } from "@/components/home/ToolkitSection";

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
      <ContactSection />
    </main>
  );
}
