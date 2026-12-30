"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Edit3,
  ExternalLink,
  Loader2,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface BlogListItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  tags: string[];
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
  reading_time_minutes: number;
  status: "Draft" | "Published";
  published_at: string;
}

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<BlogListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<"All" | "Published" | "Draft">(
    "All"
  );
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const [refreshTick, setRefreshTick] = useState(0);

  useEffect(() => {
    let active = true;
    const qs = new URLSearchParams();
    if (statusFilter !== "All") qs.set("status", statusFilter);
    if (query.trim()) qs.set("q", query.trim());
    fetch(`/api/admin/blogs/?${qs.toString()}`, {
      credentials: "include",
    })
      .then((res) => res.json() as Promise<{ blogs?: BlogListItem[] }>)
      .then((data) => {
        if (active) setBlogs(data.blogs || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [statusFilter, query, refreshTick]);

  const reloadBlogs = () => {
    setLoading(true);
    setRefreshTick((t) => t + 1);
  };

  const handleToggleStatus = async (post: BlogListItem) => {
    const nextStatus = post.status === "Published" ? "Draft" : "Published";
    setBusyId(post.id);
    try {
      const res = await fetch(`/api/admin/blogs/${post.id}/`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
        credentials: "include",
      });
      if (res.ok) {
        setBlogs((prev) =>
          prev.map((b) => (b.id === post.id ? { ...b, status: nextStatus } : b))
        );
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (post: BlogListItem) => {
    if (!window.confirm(`Delete "${post.title}" permanently?`)) return;
    setBusyId(post.id);
    try {
      const res = await fetch(`/api/admin/blogs/${post.id}/`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.ok) {
        reloadBlogs();
      }
    } finally {
      setBusyId(null);
    }
  };

  return (
    <AdminShell
      title="Blog Articles"
      subtitle="Write with TipTap, configure Google meta tags and keywords, and publish straight to D1."
      actions={
        <Link
          href="/admin/blogs/new"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-light-primary text-white text-label-md font-medium hover:bg-light-primary-hover dark:bg-dark-primary dark:text-dark-on-primary"
        >
          <Plus className="w-4 h-4" />
          <span>New Article</span>
        </Link>
      }
    >
      <div className="flex flex-col gap-5">
        {/* Filter + Search Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            {(["All", "Published", "Draft"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`px-3.5 py-1.5 rounded-xl text-label-md transition-colors cursor-pointer ${
                  statusFilter === tab
                    ? "bg-light-primary text-white dark:bg-dark-primary dark:text-dark-on-primary"
                    : "border border-light-outline bg-light-surface text-light-on-surface-muted hover:text-light-on-surface dark:border-dark-outline dark:bg-dark-surface-secondary dark:text-dark-on-surface-muted"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-light-on-surface-muted" />
            <input
              type="text"
              placeholder="Search title, slug, keywords..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-light-outline bg-light-surface text-body-sm focus:outline-none focus:border-light-primary dark:border-dark-outline dark:bg-dark-surface-secondary"
            />
          </div>
        </div>

        {/* Articles List */}
        {loading ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-light-primary dark:text-dark-primary" />
          </div>
        ) : blogs.length === 0 ? (
          <div className="soft-card rounded-2xl p-12 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline text-center">
            <p className="font-headline text-lg font-semibold">No articles matched</p>
            <p className="text-body-sm text-light-on-surface-muted mt-1">
              Adjust your filters or create a new article.
            </p>
          </div>
        ) : (
          <div className="soft-card rounded-2xl bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline dark:border-dark-outline bg-light-surface-secondary/60 dark:bg-dark-surface/60 text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    <th className="py-3.5 px-5">Article</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4">SEO</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4">Date</th>
                    <th className="py-3.5 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline dark:divide-dark-outline">
                  {blogs.map((post) => {
                    const hasSeo = Boolean(
                      post.meta_title && post.meta_description && post.meta_keywords
                    );
                    return (
                      <tr
                        key={post.id}
                        className="hover:bg-light-surface-secondary/40 dark:hover:bg-dark-surface/40 transition-colors"
                      >
                        <td className="py-3.5 px-5 max-w-md">
                          <Link
                            href={`/admin/blogs/${post.id}`}
                            className="font-headline font-semibold text-body-md text-light-on-surface hover:text-light-primary dark:text-dark-on-surface dark:hover:text-dark-primary block truncate"
                          >
                            {post.title}
                          </Link>
                          <span className="text-xs font-mono text-light-on-surface-muted dark:text-dark-on-surface-muted block truncate">
                            /blog/{post.slug}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted whitespace-nowrap">
                          {post.category}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span
                            className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                              hasSeo
                                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                                : "bg-warm-amber-soft text-warm-amber"
                            }`}
                          >
                            {hasSeo ? "SEO Ready" : "Incomplete"}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <button
                            type="button"
                            disabled={busyId === post.id}
                            onClick={() => void handleToggleStatus(post)}
                            title="Click to toggle Published / Draft"
                            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold cursor-pointer transition-opacity hover:opacity-80 ${
                              post.status === "Published"
                                ? "bg-accent-soft text-light-primary dark:bg-dark-surface-elevated dark:text-dark-primary"
                                : "bg-warm-amber-soft text-warm-amber"
                            }`}
                          >
                            {post.status}
                          </button>
                        </td>
                        <td className="py-3.5 px-4 text-xs tabular-nums text-light-on-surface-muted dark:text-dark-on-surface-muted whitespace-nowrap">
                          {post.published_at}
                        </td>
                        <td className="py-3.5 px-5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <Link
                              href={`/admin/blogs/${post.id}`}
                              title="Edit article"
                              className="p-2 rounded-lg border border-light-outline hover:border-light-primary dark:border-dark-outline dark:hover:border-dark-primary"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </Link>
                            {post.status === "Published" && (
                              <Link
                                href={`/blog/${post.slug}/`}
                                target="_blank"
                                title="View live"
                                className="p-2 rounded-lg border border-light-outline hover:border-light-primary dark:border-dark-outline dark:hover:border-dark-primary"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </Link>
                            )}
                            <button
                              type="button"
                              disabled={busyId === post.id}
                              onClick={() => void handleDelete(post)}
                              title="Delete article"
                              className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900/40 dark:text-red-400 dark:hover:bg-red-950/30 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
