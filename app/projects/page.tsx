import type { Metadata } from "next";
import { PageHeader } from "@/components/common/PageHeader";
import { ProjectsCatalog } from "@/components/projects/ProjectsCatalog";
import { PROJECTS } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects",
  description:
    "Explore websites, Android apps, developer tools, and open-source projects built by Shubhadip Bhowmik.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main className="bg-[#FAF9FE] dark:bg-[#0D0A16]">
      <PageHeader
        eyebrow="Portfolio Archive"
        title="Creating Projects"
        description="I learn by building diverse projects, exploring ideas, and crafting practical web applications, Android apps, and developer tools."
      />
      <ProjectsCatalog projects={PROJECTS} />
    </main>
  );
}
