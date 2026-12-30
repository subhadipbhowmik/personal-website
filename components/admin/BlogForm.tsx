"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  FolderOpen,
  Globe,
  Loader2,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { BLOG_CATEGORIES, sanitizeSlug, truncateSeo } from "@/lib/blogs/blog-utils";
import { MediaPickerModal } from "./MediaPickerModal";
import { TiptapEditor } from "./TiptapEditor";
import { CustomDatePicker } from "./ui/CustomDatePicker";
import { CustomSelect } from "./ui/CustomSelect";

export interface BlogFormInitial {
  id?: string;
  title: string;
  slug: string;
  summary: string;
  content_html: string;
  cover_image: string;
  category: string;
  tags: string[];
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
  status: "Draft" | "Published";
  published_at: string;
  author: string;
}

export function BlogForm({
  mode,
  initial,
}: {
  mode: "create" | "edit";
  initial?: BlogFormInitial;
}) {
  const router = useRouter();
  const today = new Date().toISOString().slice(0, 10);

  const [title, setTitle] = useState(initial?.title || "");
  const [slug, setSlug] = useState(initial?.slug || "");
  const [slugEditedManually, setSlugEditedManually] = useState(mode === "edit");
  const [summary, setSummary] = useState(initial?.summary || "");
  const [contentHtml, setContentHtml] = useState(initial?.content_html || "<p></p>");
  const [coverImage, setCoverImage] = useState(initial?.cover_image || "");
  const [category, setCategory] = useState(initial?.category || BLOG_CATEGORIES[0]);
  const [categories, setCategories] = useState<string[]>(() => {
    const initialList = [...BLOG_CATEGORIES] as string[];
    if (initial?.category && !initialList.includes(initial.category)) {
      initialList.push(initial.category);
    }
    return initialList;
  });
  const [creatingCategory, setCreatingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [savingCategory, setSavingCategory] = useState(false);

  const [tagsInput, setTagsInput] = useState((initial?.tags || []).join(", "));
  const [metaTitle, setMetaTitle] = useState(initial?.meta_title || "");
  const [metaDescription, setMetaDescription] = useState(
    initial?.meta_description || ""
  );
  const [metaKeywords, setMetaKeywords] = useState(initial?.meta_keywords || "");
  const [status, setStatus] = useState<"Draft" | "Published">(
    initial?.status || "Draft"
  );
  const [publishedAt, setPublishedAt] = useState(initial?.published_at || today);
  const [author, setAuthor] = useState(initial?.author || "Shubhadip Bhowmik");

  const [pickerOpen, setPickerOpen] = useState(false);
  const [coverUploading, setCoverUploading] = useState(false);
  const [coverDragOver, setCoverDragOver] = useState(false);
  const [copiedSlug, setCopiedSlug] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  useEffect(() => {
    let active = true;
    fetch("/api/admin/categories/", { credentials: "include" })
      .then((res) =>
        res.ok
          ? (res.json() as Promise<{ categories?: Array<{ name: string }> }>)
          : null
      )
      .then((data) => {
        if (!active || !data?.categories) return;
        const names = data.categories.map((c) => c.name);
        if (initial?.category && !names.includes(initial.category)) {
          names.push(initial.category);
        }
        setCategories(names);
      })
      .catch(() => {
        // fallback to default list
      });
    return () => {
      active = false;
    };
  }, [initial?.category]);

  const handleTitleChange = (nextTitle: string) => {
    setTitle(nextTitle);
    if (!slugEditedManually) {
      setSlug(sanitizeSlug(nextTitle));
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newCategoryName.trim();
    if (trimmed.length < 2) return;
    setSavingCategory(true);
    try {
      const res = await fetch("/api/admin/categories/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed }),
        credentials: "include",
      });
      const data = (await res.json()) as {
        category?: { name: string };
        error?: string;
      };
      if (!res.ok || !data.category) {
        setMessage({
          type: "err",
          text: data.error || "Failed to create category.",
        });
      } else {
        const createdName = data.category.name;
        setCategories((prev) =>
          prev.some((c) => c.toLowerCase() === createdName.toLowerCase())
            ? prev
            : [...prev, createdName].sort((a, b) => a.localeCompare(b))
        );
        setCategory(createdName);
        setNewCategoryName("");
        setCreatingCategory(false);
      }
    } finally {
      setSavingCategory(false);
    }
  };

  const handleSyncSeo = () => {
    if (title.trim()) setMetaTitle(truncateSeo(title, 60));
    if (summary.trim() || title.trim()) {
      setMetaDescription(truncateSeo(summary || title, 150));
    }
    const tagList = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    const merged = Array.from(new Set([...tagList, category])).join(", ");
    if (merged) setMetaKeywords(merged);
  };

  const handleCopyUrl = () => {
    const url = `https://shubhadipbhowmik.in/blog/${slug || "your-slug"}/`;
    void navigator.clipboard.writeText(url);
    setCopiedSlug(true);
    setTimeout(() => setCopiedSlug(false), 1800);
  };

  const handleCoverUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setCoverUploading(true);
    setMessage(null);
    try {
      const fd = new FormData();
      fd.append("folder", "blogs");
      fd.append("file", files[0]);
      const res = await fetch("/api/admin/media/", {
        method: "POST",
        body: fd,
        credentials: "include",
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setMessage({ type: "err", text: data.error || "Cover upload failed." });
      } else {
        setCoverImage(data.url);
      }
    } catch {
      setMessage({ type: "err", text: "Network error uploading cover image." });
    } finally {
      setCoverUploading(false);
    }
  };

  const saveArticle = async (targetStatus?: "Draft" | "Published") => {
    setSaving(true);
    setMessage(null);
    const nextStatus = targetStatus || status;

    const payload = {
      title,
      slug: sanitizeSlug(slug || title),
      summary,
      content_html: contentHtml,
      cover_image: coverImage,
      category,
      tags: tagsInput,
      meta_title: metaTitle,
      meta_description: metaDescription,
      meta_keywords: metaKeywords,
      status: nextStatus,
      published_at: publishedAt,
      author,
    };

    try {
      const endpoint =
        mode === "create"
          ? "/api/admin/blogs/"
          : `/api/admin/blogs/${initial?.id}/`;
      const res = await fetch(endpoint, {
        method: mode === "create" ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });
      const data = (await res.json()) as {
        ok?: boolean;
        blog?: { id: string; slug: string; status: "Draft" | "Published" };
        error?: string;
      };
      if (!res.ok) {
        setMessage({ type: "err", text: data.error || "Failed to save blog." });
      } else {
        setStatus(nextStatus);
        if (data.blog?.slug) setSlug(data.blog.slug);
        setMessage({
          type: "ok",
          text:
            nextStatus === "Published"
              ? "Article saved and published live."
              : "Draft saved cleanly.",
        });
        if (mode === "create" && data.blog?.id) {
          router.replace(`/admin/blogs/${data.blog.id}`);
        } else {
          router.refresh();
        }
      }
    } catch {
      setMessage({ type: "err", text: "Network error saving article." });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!initial?.id) return;
    if (!window.confirm("Delete this blog post permanently?")) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/blogs/${initial.id}/`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.ok) {
        router.push("/admin/blogs");
        router.refresh();
      } else {
        setMessage({ type: "err", text: "Could not delete post." });
      }
    } catch {
      setMessage({ type: "err", text: "Network error deleting post." });
    } finally {
      setDeleting(false);
    }
  };

  const effectiveSeoTitle = (metaTitle || title || "Untitled Article").slice(0, 60);
  const effectiveSeoDesc = (
    metaDescription ||
    summary ||
    "Read the full engineering article on shubhadipbhowmik.in."
  ).slice(0, 150);

  return (
    <div className="flex flex-col gap-6">
      {/* Top Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/blogs"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-light-outline bg-light-surface text-label-md hover:border-light-primary dark:border-dark-outline dark:bg-dark-surface-secondary"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Articles</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          {mode === "edit" && slug && status === "Published" && (
            <Link
              href={`/blog/${slug}/`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-light-outline bg-light-surface text-label-md hover:border-light-primary dark:border-dark-outline dark:bg-dark-surface-secondary"
            >
              <ExternalLink className="w-4 h-4" />
              <span>View Live</span>
            </Link>
          )}
          {mode === "edit" && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-red-200 bg-red-50/70 text-label-md text-red-700 hover:bg-red-100 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-300 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>{deleting ? "Deleting..." : "Delete"}</span>
            </button>
          )}
          <button
            type="button"
            disabled={saving}
            onClick={() => void saveArticle("Draft")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-light-outline bg-light-surface text-label-md font-medium hover:border-light-primary dark:border-dark-outline dark:bg-dark-surface-secondary cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Draft</span>
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => void saveArticle("Published")}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-light-primary text-white text-label-md font-semibold hover:bg-light-primary-hover transition-colors disabled:opacity-60 dark:bg-dark-primary dark:text-dark-on-primary cursor-pointer"
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{status === "Published" ? "Update Published" : "Publish Article"}</span>
          </button>
        </div>
      </div>

      {message && (
        <div
          className={`px-4 py-3 rounded-xl text-body-sm border ${
            message.type === "ok"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/30 dark:border-emerald-900/40 dark:text-emerald-300"
              : "bg-red-50 border-red-200 text-red-800 dark:bg-red-950/30 dark:border-red-900/40 dark:text-red-300"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Title + Slug + Summary + TipTap Body */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          <div className="soft-card rounded-2xl p-6 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline flex flex-col gap-4">
            <div>
              <label className="block text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted mb-1.5">
                Article Title
              </label>
              <input
                type="text"
                required
                placeholder="Write a clear, engaging article title..."
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-light-outline bg-light-surface-secondary text-lg font-headline font-semibold focus:outline-none focus:border-light-primary dark:border-dark-outline dark:bg-dark-surface"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  URL Slug
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    /blog/{slug || "your-article-slug"}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyUrl}
                    title="Copy public blog URL"
                    className="p-1 rounded text-light-on-surface-muted hover:text-light-primary cursor-pointer"
                  >
                    {copiedSlug ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
              <input
                type="text"
                value={slug}
                onChange={(e) => {
                  setSlugEditedManually(true);
                  setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"));
                }}
                placeholder="auto-generated-from-title"
                className="w-full px-4 py-2.5 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm font-mono focus:outline-none focus:border-light-primary dark:border-dark-outline dark:bg-dark-surface"
              />
            </div>

            <div>
              <label className="block text-label-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted mb-1.5">
                Excerpt / Summary
              </label>
              <textarea
                rows={3}
                placeholder="2-line article summary shown on blog cards and feeds..."
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm focus:outline-none focus:border-light-primary dark:border-dark-outline dark:bg-dark-surface"
              />
            </div>
          </div>

          <TiptapEditor value={contentHtml} onChange={setContentHtml} />
        </div>

        {/* Right: Publishing, Cover Image (R2), Tags & Google SEO */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          {/* Publishing */}
          <div className="soft-card rounded-2xl p-5 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-sm font-semibold">Publishing</h2>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                  status === "Published"
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                    : "bg-warm-amber-soft text-warm-amber dark:bg-amber-950/40 dark:text-amber-300"
                }`}
              >
                {status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold uppercase text-light-on-surface-muted mb-1.5">
                  Status
                </label>
                <CustomSelect
                  value={status}
                  onChange={(val) => setStatus(val as "Draft" | "Published")}
                  ariaLabel="Article Status"
                  className="w-full"
                  options={[
                    { value: "Published", label: "Published" },
                    { value: "Draft", label: "Draft" },
                  ]}
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase text-light-on-surface-muted mb-1.5">
                  Publish Date
                </label>
                <CustomDatePicker
                  value={publishedAt}
                  onChange={setPublishedAt}
                  ariaLabel="Publish Date"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-[11px] font-semibold uppercase text-light-on-surface-muted">
                  Category
                </label>
                <button
                  type="button"
                  onClick={() => setCreatingCategory((v) => !v)}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-light-primary hover:underline dark:text-dark-primary cursor-pointer"
                >
                  {creatingCategory ? (
                    <>
                      <X className="w-3 h-3" />
                      <span>Cancel</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3 h-3" />
                      <span>New Category</span>
                    </>
                  )}
                </button>
              </div>

              {creatingCategory ? (
                <form onSubmit={handleCreateCategory} className="flex items-center gap-2 mb-2">
                  <input
                    type="text"
                    autoFocus
                    required
                    minLength={2}
                    placeholder="e.g. Cloudflare Workers"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-light-primary bg-light-surface-secondary text-xs focus:outline-none dark:bg-dark-surface"
                  />
                  <button
                    type="submit"
                    disabled={savingCategory}
                    className="shrink-0 px-3.5 py-2 rounded-xl bg-light-primary text-white text-xs font-semibold hover:bg-light-primary-hover disabled:opacity-50 dark:bg-dark-primary dark:text-dark-on-primary cursor-pointer"
                  >
                    {savingCategory ? "..." : "Add"}
                  </button>
                </form>
              ) : null}

              <CustomSelect
                value={category}
                onChange={setCategory}
                searchable
                ariaLabel="Article Category"
                className="w-full"
                options={categories}
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase text-light-on-surface-muted mb-1">
                Tags (comma separated)
              </label>
              <input
                type="text"
                placeholder="nextjs, cloudflare, react"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm dark:border-dark-outline dark:bg-dark-surface"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase text-light-on-surface-muted mb-1">
                Author
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm dark:border-dark-outline dark:bg-dark-surface"
              />
            </div>
          </div>

          {/* Cover Image (R2 with Drag & Drop) */}
          <div className="soft-card rounded-2xl p-5 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline flex flex-col gap-3.5">
            <h2 className="font-headline text-headline-sm font-semibold">
              Featured Cover (R2)
            </h2>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setCoverDragOver(true);
              }}
              onDragLeave={() => setCoverDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setCoverDragOver(false);
                void handleCoverUpload(e.dataTransfer.files);
              }}
              className={`relative aspect-[16/9] rounded-xl overflow-hidden border transition-colors bg-light-surface-secondary dark:bg-dark-surface flex items-center justify-center ${
                coverDragOver
                  ? "border-2 border-dashed border-light-primary bg-accent-soft/40"
                  : coverImage
                    ? "border-light-outline dark:border-dark-outline"
                    : "border-dashed border-light-outline dark:border-dark-outline"
              }`}
            >
              {coverUploading ? (
                <div className="flex flex-col items-center gap-1.5 text-xs text-light-primary">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Uploading to R2...</span>
                </div>
              ) : coverImage ? (
                <img
                  src={coverImage}
                  alt="Cover preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-xs text-light-on-surface-muted px-4 text-center">
                  Drag &amp; drop cover image here, or upload / pick below
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <label className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-accent-soft text-light-primary text-xs font-semibold cursor-pointer hover:opacity-90 dark:bg-dark-surface-elevated dark:text-dark-primary">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload to R2</span>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  disabled={coverUploading}
                  onChange={(e) => {
                    void handleCoverUpload(e.target.files);
                    e.target.value = "";
                  }}
                />
              </label>
              <button
                type="button"
                onClick={() => setPickerOpen(true)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-light-outline bg-light-surface-secondary text-xs font-medium hover:border-light-primary dark:border-dark-outline dark:bg-dark-surface cursor-pointer"
              >
                <FolderOpen className="w-3.5 h-3.5" />
                <span>Browse R2</span>
              </button>
            </div>

            <input
              type="text"
              placeholder="/api/media/blogs/cover.png"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-light-outline bg-light-surface-secondary text-xs font-mono dark:border-dark-outline dark:bg-dark-surface"
            />
          </div>

          {/* Google SEO Panel */}
          <div className="soft-card rounded-2xl p-5 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline flex flex-col gap-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-warm-amber" />
                <h2 className="font-headline text-headline-sm font-semibold">
                  Google SEO
                </h2>
              </div>
              <button
                type="button"
                onClick={handleSyncSeo}
                title="Auto-fill SEO fields from article title, summary, and tags"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-light-surface-secondary text-[11px] font-semibold text-light-primary hover:bg-accent-soft dark:bg-dark-surface dark:text-dark-primary cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Sync</span>
              </button>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-[11px] font-semibold uppercase text-light-on-surface-muted">
                  Meta Title
                </label>
                <span
                  className={`text-[11px] tabular-nums ${
                    metaTitle.length > 60
                      ? "text-red-500 font-semibold"
                      : "text-light-on-surface-muted"
                  }`}
                >
                  {metaTitle.length}/60
                </span>
              </div>
              <input
                type="text"
                maxLength={70}
                placeholder="Defaults to article title (<= 60 chars)"
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm dark:border-dark-outline dark:bg-dark-surface"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-[11px] font-semibold uppercase text-light-on-surface-muted">
                  Meta Description
                </label>
                <span
                  className={`text-[11px] tabular-nums ${
                    metaDescription.length > 150
                      ? "text-red-500 font-semibold"
                      : "text-light-on-surface-muted"
                  }`}
                >
                  {metaDescription.length}/150
                </span>
              </div>
              <textarea
                rows={3}
                maxLength={165}
                placeholder="Defaults to summary (<= 150 chars)"
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm dark:border-dark-outline dark:bg-dark-surface"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase text-light-on-surface-muted mb-1">
                Google Keywords (comma separated)
              </label>
              <input
                type="text"
                placeholder="web development, react hooks, performance"
                value={metaKeywords}
                onChange={(e) => setMetaKeywords(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm dark:border-dark-outline dark:bg-dark-surface"
              />
            </div>

            {/* Live Search Preview */}
            <div className="p-3.5 rounded-xl bg-light-surface-secondary/70 border border-light-outline dark:bg-dark-surface dark:border-dark-outline">
              <p className="text-[11px] uppercase tracking-wider text-light-on-surface-muted mb-1.5">
                Search Snippet Preview
              </p>
              <p className="text-xs text-emerald-700 dark:text-emerald-400 truncate">
                shubhadipbhowmik.in/blog/{slug || "article-slug"}
              </p>
              <p className="text-sm font-semibold text-light-primary dark:text-dark-primary truncate mt-0.5">
                {effectiveSeoTitle}
              </p>
              <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted line-clamp-2 mt-0.5">
                {effectiveSeoDesc}
              </p>
            </div>
          </div>
        </div>
      </div>

      <MediaPickerModal
        open={pickerOpen}
        defaultFolder="blogs"
        onClose={() => setPickerOpen(false)}
        onSelect={(url) => setCoverImage(url)}
      />
    </div>
  );
}
