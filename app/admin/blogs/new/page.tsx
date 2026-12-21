"use client";

import { AdminShell } from "@/components/admin/AdminShell";
import { BlogForm } from "@/components/admin/BlogForm";

export default function NewBlogPage() {
  return (
    <AdminShell
      title="New Article"
      subtitle="Write your article in TipTap with R2 images and Google SEO metadata."
    >
      <BlogForm mode="create" />
    </AdminShell>
  );
}
