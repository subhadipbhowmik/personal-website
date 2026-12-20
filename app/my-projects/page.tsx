import type { Metadata } from "next";
import { PageHeader } from "@/components/common/PageHeader";
import { ProjectsCatalog } from "@/components/projects/ProjectsCatalog";
import { PROJECTS } from "@/data/site";

export const metadata: Metadata = {
  title: "My Projects",
  description:
    "Explore websites, Android apps, developer tools, and open-source projects built by Shubhadip Bhowmik.",
};

export default function MyProjectsPage() {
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
