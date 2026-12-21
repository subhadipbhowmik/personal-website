"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { BlogForm, type BlogFormInitial } from "@/components/admin/BlogForm";

export default function EditBlogPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const [blog, setBlog] = useState<BlogFormInitial | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let active = true;
    fetch(`/api/admin/blogs/${id}/`, { credentials: "include" })
      .then(async (res) => {
        if (!active) return;
        const data = (await res.json()) as {
          blog?: BlogFormInitial;
          error?: string;
        };
        if (!res.ok || !data.blog) {
          setError(data.error || "Article not found.");
        } else {
          setBlog(data.blog);
        }
      })
      .catch(() => {
        if (active) setError("Network error loading article.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  return (
    <AdminShell
      title={blog?.title || "Edit Article"}
      subtitle="Edit content in TipTap, update SEO tags, or toggle publishing status."
    >
      {loading ? (
        <div className="py-20 flex justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-light-primary dark:text-dark-primary" />
        </div>
      ) : error || !blog ? (
        <div className="soft-card rounded-2xl p-10 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline text-center">
          <p className="font-headline text-lg font-semibold text-red-600 dark:text-red-400">
            {error || "Article not found"}
          </p>
        </div>
      ) : (
        <BlogForm mode="edit" initial={blog} />
      )}
    </AdminShell>
  );
}
