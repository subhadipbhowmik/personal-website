"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  FileText,
  FolderOpen,
  Inbox,
  Loader2,
  PenSquare,
  Plus,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface BlogSummary {
  id: string;
  title: string;
  slug: string;
  category: string;
  status: "Draft" | "Published";
  published_at: string;
}

interface SubmissionSummary {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  status: "New" | "Replied" | "Archived";
  created_at: string;
}

export default function AdminOverviewPage() {
  const [loading, setLoading] = useState(true);
  const [blogs, setBlogs] = useState<BlogSummary[]>([]);
  const [submissions, setSubmissions] = useState<SubmissionSummary[]>([]);
  const [submissionCounts, setSubmissionCounts] = useState({
    total: 0,
    newCount: 0,
  });
  const [mediaCount, setMediaCount] = useState(0);
  const [meetingsCount, setMeetingsCount] = useState(0);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch("/api/admin/blogs/", { credentials: "include" }).then((r) => r.json()),
      fetch("/api/admin/submissions/", { credentials: "include" }).then((r) => r.json()),
      fetch("/api/admin/media/", { credentials: "include" }).then((r) => r.json()),
      fetch("/api/admin/bookings/", { credentials: "include" }).then((r) => r.json()),
    ])
      .then(([bRes, sRes, mRes, bkRes]) => {
        if (!active) return;
        const bList = Array.isArray((bRes as { blogs?: BlogSummary[] }).blogs)
          ? (bRes as { blogs: BlogSummary[] }).blogs
          : [];
        const sObj = sRes as {
          submissions?: SubmissionSummary[];
          counts?: { total: number; newCount: number };
        };
        const mList = Array.isArray((mRes as { media?: unknown[] }).media)
          ? (mRes as { media: unknown[] }).media
          : [];
        const bkList = Array.isArray((bkRes as { bookings?: unknown[] }).bookings)
          ? (bkRes as { bookings: unknown[] }).bookings
          : [];

        setBlogs(bList);
        setSubmissions(sObj.submissions || []);
        setSubmissionCounts({
          total: sObj.counts?.total || 0,
          newCount: sObj.counts?.newCount || 0,
        });
        setMediaCount(mList.length);
        setMeetingsCount(bkList.length);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const publishedCount = blogs.filter((b) => b.status === "Published").length;
  const draftCount = blogs.filter((b) => b.status === "Draft").length;

  return (
    <AdminShell
      title="Overview"
      subtitle="Clean snapshot of your articles, contact form inbox, and Cloudflare R2 assets."
      actions={
        <Link
          href="/admin/blogs/new"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-light-primary text-white text-label-md font-medium hover:bg-light-primary-hover dark:bg-dark-primary dark:text-dark-on-primary"
        >
          <Plus className="w-4 h-4" />
          <span>Write Blog</span>
        </Link>
      }
    >
      {loading ? (
        <div className="py-20 flex items-center justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-light-primary dark:text-dark-primary" />
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {/* KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <Link
              href="/admin/blogs"
              className="soft-card rounded-2xl p-5 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline hover:border-light-primary transition-colors"
            >
              <div className="flex items-center justify-between text-light-on-surface-muted dark:text-dark-on-surface-muted">
                <span className="text-label-sm uppercase">Published Blogs</span>
                <FileText className="w-4 h-4 text-light-primary dark:text-dark-primary" />
              </div>
              <p className="font-headline text-3xl font-semibold mt-3 tabular-nums">
                {publishedCount}
              </p>
              <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1">
                Live on /blog
              </p>
            </Link>

            <Link
              href="/admin/blogs?status=Draft"
              className="soft-card rounded-2xl p-5 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline hover:border-warm-amber transition-colors"
            >
              <div className="flex items-center justify-between text-light-on-surface-muted dark:text-dark-on-surface-muted">
                <span className="text-label-sm uppercase">Drafts</span>
                <PenSquare className="w-4 h-4 text-warm-amber" />
              </div>
              <p className="font-headline text-3xl font-semibold mt-3 tabular-nums">
                {draftCount}
              </p>
              <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1">
                Saved in progress
              </p>
            </Link>

            <Link
              href="/admin/submissions"
              className="soft-card rounded-2xl p-5 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline hover:border-light-primary transition-colors"
            >
              <div className="flex items-center justify-between text-light-on-surface-muted dark:text-dark-on-surface-muted">
                <span className="text-label-sm uppercase">Contact Submissions</span>
                <Inbox className="w-4 h-4 text-light-primary dark:text-dark-primary" />
              </div>
              <div className="flex items-baseline gap-2.5 mt-3">
                <p className="font-headline text-3xl font-semibold tabular-nums">
                  {submissionCounts.total}
                </p>
                {submissionCounts.newCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-warm-amber-soft text-warm-amber text-xs font-semibold">
                    {submissionCounts.newCount} new
                  </span>
                )}
              </div>
              <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1">
                From portfolio contact form
              </p>
            </Link>

            <Link
              href="/admin/meetings"
              className="soft-card rounded-2xl p-5 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline hover:border-light-primary transition-colors"
            >
              <div className="flex items-center justify-between text-light-on-surface-muted dark:text-dark-on-surface-muted">
                <span className="text-label-sm uppercase">Meetings</span>
                <Calendar className="w-4 h-4 text-light-primary dark:text-dark-primary" />
              </div>
              <p className="font-headline text-3xl font-semibold mt-3 tabular-nums">
                {meetingsCount}
              </p>
              <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1">
                Scheduled 1:1 calls
              </p>
            </Link>

            <Link
              href="/admin/media"
              className="soft-card rounded-2xl p-5 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline hover:border-warm-amber transition-colors"
            >
              <div className="flex items-center justify-between text-light-on-surface-muted dark:text-dark-on-surface-muted">
                <span className="text-label-sm uppercase">R2 Files</span>
                <FolderOpen className="w-4 h-4 text-warm-amber" />
              </div>
              <p className="font-headline text-3xl font-semibold mt-3 tabular-nums">
                {mediaCount}
              </p>
              <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1">
                Stored on Cloudflare R2
              </p>
            </Link>
          </div>

          {/* Recent Submissions + Recent Articles */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="soft-card rounded-2xl p-6 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-sm font-semibold">
                  Recent Contact Submissions
                </h2>
                <Link
                  href="/admin/submissions"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-light-primary hover:underline dark:text-dark-primary"
                >
                  <span>Open Inbox</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {submissions.length === 0 ? (
                <p className="text-body-sm text-light-on-surface-muted py-6 text-center">
                  No contact submissions yet.
                </p>
              ) : (
                <div className="divide-y divide-light-outline dark:divide-dark-outline">
                  {submissions.slice(0, 5).map((item) => (
                    <Link
                      key={item.id}
                      href="/admin/submissions"
                      className="py-3 flex items-start justify-between gap-3 hover:opacity-85 transition-opacity"
                    >
                      <div className="min-w-0">
                        <p className="text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted truncate">
                          {item.email}
                        </p>
                        <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted line-clamp-1 mt-1">
                          {item.message}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          item.status === "New"
                            ? "bg-warm-amber-soft text-warm-amber"
                            : item.status === "Replied"
                            ? "bg-accent-soft text-light-primary dark:bg-dark-surface-elevated dark:text-dark-primary"
                            : "bg-light-surface-secondary text-light-on-surface-muted dark:bg-dark-surface"
                        }`}
                      >
                        {item.status}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </section>

            <section className="soft-card rounded-2xl p-6 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-sm font-semibold">
                  Recent Articles
                </h2>
                <Link
                  href="/admin/blogs"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-light-primary hover:underline dark:text-dark-primary"
                >
                  <span>Manage All</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {blogs.length === 0 ? (
                <p className="text-body-sm text-light-on-surface-muted py-6 text-center">
                  No articles found.
                </p>
              ) : (
                <div className="divide-y divide-light-outline dark:divide-dark-outline">
                  {blogs.slice(0, 6).map((post) => (
                    <Link
                      key={post.id}
                      href={`/admin/blogs/${post.id}`}
                      className="py-3 flex items-center justify-between gap-3 hover:opacity-85 transition-opacity"
                    >
                      <div className="min-w-0">
                        <p className="text-body-sm font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                          {post.title}
                        </p>
                        <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted mt-0.5">
                          {post.category} - {post.published_at}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          post.status === "Published"
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                            : "bg-warm-amber-soft text-warm-amber"
                        }`}
                      >
                        {post.status}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
