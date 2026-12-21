"use client";

import { usePathname } from "next/navigation";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

interface BlogSearchItem {
  slug: string;
  title: string;
  summary: string;
  category: string;
  readingTimeMinutes: number;
}

export function SiteFrame({
  blogSearchItems,
  children,
}: {
  blogSearchItems: BlogSearchItem[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");

  if (isAdminRoute) {
    return <div className="min-h-screen flex-1">{children}</div>;
  }

  return (
    <>
      <SiteHeader blogSearchItems={blogSearchItems} />
      <div className="flex-1">{children}</div>
      <SiteFooter />
    </>
  );
}
