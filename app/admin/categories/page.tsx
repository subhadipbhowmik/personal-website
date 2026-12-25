"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Check,
  Edit3,
  FileText,
  Loader2,
  Plus,
  Search,
  Tags,
  Trash2,
  X,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { CustomSelect } from "@/components/admin/ui/CustomSelect";
import { sanitizeSlug } from "@/lib/blogs/blog-utils";

interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  articleCount: number;
  created_at: string | null;
  inDb: boolean;
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshTick, setRefreshTick] = useState(0);
  const [query, setQuery] = useState("");

  // Create form state
  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);

  // Rename modal state
  const [editingCat, setEditingCat] = useState<CategoryItem | null>(null);
  const [editName, setEditName] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  // Delete modal state
  const [deletingCat, setDeletingCat] = useState<CategoryItem | null>(null);
  const [reassignTo, setReassignTo] = useState("");
  const [deletingBusy, setDeletingBusy] = useState(false);

  // Feedback banner
  const [notice, setNotice] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/categories/", { credentials: "include" })
      .then((res) =>
        res.ok
          ? (res.json() as Promise<{ categories?: CategoryItem[] }>)
          : { categories: [] }
      )
      .then((data) => {
        if (active) setCategories(data.categories || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [refreshTick]);

  const reloadCategories = () => {
    setLoading(true);
    setRefreshTick((t) => t + 1);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter(
      (c) =>
        c.name.toLowerCase().includes(q) || c.slug.toLowerCase().includes(q)
    );
  }, [categories, query]);

  const totalArticles = useMemo(
    () => categories.reduce((sum, c) => sum + c.articleCount, 0),
    [categories]
  );

  const newSlugPreview = useMemo(() => sanitizeSlug(newName), [newName]);
  const editSlugPreview = useMemo(() => sanitizeSlug(editName), [editName]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newName.trim();
    if (clean.length < 2) {
      setNotice({
        type: "err",
        text: "Category name must be at least 2 characters.",
      });
      return;
    }

    setCreating(true);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/categories/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: clean }),
        credentials: "include",
      });
      const data = (await res.json()) as {
        ok?: boolean;
        alreadyExists?: boolean;
        category?: CategoryItem;
        error?: string;
      };
      if (!res.ok) {
        setNotice({
          type: "err",
          text: data.error || "Could not create category.",
        });
        return;
      }
      if (data.alreadyExists) {
        setNotice({
          type: "err",
          text: `Category "${data.category?.name || clean}" already exists.`,
        });
        return;
      }
      setNewName("");
      setNotice({
        type: "ok",
        text: `Created category "${data.category?.name || clean}".`,
      });
      reloadCategories();
    } catch {
      setNotice({ type: "err", text: "Network error while creating category." });
    } finally {
      setCreating(false);
    }
  };

  const openRenameModal = (cat: CategoryItem) => {
    setEditingCat(cat);
    setEditName(cat.name);
    setNotice(null);
  };

  const handleRenameSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCat) return;
    const clean = editName.trim();
    if (clean.length < 2) {
      setNotice({
        type: "err",
        text: "Category name must be at least 2 characters.",
      });
      return;
    }

    setSavingEdit(true);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/categories/", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingCat.id,
          previousName: editingCat.name,
          name: clean,
        }),
        credentials: "include",
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setNotice({
          type: "err",
          text: data.error || "Failed to rename category.",
        });
        return;
      }
      setNotice({
        type: "ok",
        text: `Renamed "${editingCat.name}" to "${clean}".`,
      });
      setEditingCat(null);
      reloadCategories();
    } catch {
      setNotice({ type: "err", text: "Network error while renaming category." });
    } finally {
      setSavingEdit(false);
    }
  };

  const openDeleteModal = (cat: CategoryItem) => {
    setDeletingCat(cat);
    const fallbackTarget =
      categories.find((c) => c.id !== cat.id && c.name !== cat.name)?.name || "";
    setReassignTo(fallbackTarget);
    setNotice(null);
  };

  const handleConfirmDelete = async () => {
    if (!deletingCat) return;
    setDeletingBusy(true);
    setNotice(null);
    try {
      const qs = new URLSearchParams({
        id: deletingCat.id,
        name: deletingCat.name,
      });
      if (deletingCat.articleCount > 0 && reassignTo) {
        qs.set("reassignTo", reassignTo);
      }
      const res = await fetch(`/api/admin/categories/?${qs.toString()}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = (await res.json()) as {
        ok?: boolean;
        reassignedCount?: number;
        error?: string;
      };
      if (!res.ok) {
        setNotice({
          type: "err",
          text: data.error || "Could not delete category.",
        });
        return;
      }
      setNotice({
        type: "ok",
        text:
          deletingCat.articleCount > 0
            ? `Deleted "${deletingCat.name}" and reassigned ${deletingCat.articleCount} article(s) to "${reassignTo}".`
            : `Deleted category "${deletingCat.name}".`,
      });
      setDeletingCat(null);
      reloadCategories();
    } catch {
      setNotice({ type: "err", text: "Network error while deleting category." });
    } finally {
      setDeletingBusy(false);
    }
  };

  const reassignOptions = useMemo(() => {
    if (!deletingCat) return [];
    return categories
      .filter((c) => c.id !== deletingCat.id && c.name !== deletingCat.name)
      .map((c) => ({
        value: c.name,
        label: c.name,
        description: `${c.articleCount} article${c.articleCount === 1 ? "" : "s"}`,
      }));
  }, [categories, deletingCat]);

  return (
    <AdminShell
      title="Categories"
      subtitle="Create, rename, and organize blog categories across your articles."
      actions={
        <Link
          href="/admin/blogs"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-light-outline bg-light-surface text-label-md font-medium hover:border-light-primary dark:border-dark-outline dark:bg-dark-surface-secondary"
        >
          <FileText className="w-4 h-4 text-light-primary dark:text-dark-primary" />
          <span>View Blogs</span>
        </Link>
      }
    >
      <div className="flex flex-col gap-6">
        {notice && (
          <div
            className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-body-sm border ${
              notice.type === "ok"
                ? "bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800/50 dark:text-emerald-200"
                : "bg-red-50 border-red-200 text-red-700 dark:bg-red-950/40 dark:border-red-800/50 dark:text-red-200"
            }`}
          >
            <span>{notice.text}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Dismiss message"
              className="p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Create New Category Card */}
        <form
          onSubmit={handleCreate}
          className="soft-card rounded-2xl p-5 sm:p-6 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline flex flex-col gap-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-accent-soft text-light-primary flex items-center justify-center dark:bg-dark-surface-elevated dark:text-dark-primary">
                <Tags className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-headline text-base font-semibold">
                  Create New Category
                </h2>
                <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  New categories immediately appear in the blog editor and public
                  blog filters.
                </p>
              </div>
            </div>

            {newSlugPreview && (
              <span className="px-2.5 py-1 rounded-lg bg-light-surface-secondary text-[11px] font-mono text-light-on-surface-muted dark:bg-dark-surface dark:text-dark-on-surface-muted">
                slug: {newSlugPreview}
              </span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="e.g. System Design, DevOps, Career Growth"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              maxLength={50}
              className="flex-1 px-4 py-2.5 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm focus:border-light-primary focus:outline-none dark:border-dark-outline dark:bg-dark-surface"
            />
            <button
              type="submit"
              disabled={creating || newName.trim().length < 2}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-light-primary text-white text-label-md font-medium hover:bg-light-primary-hover disabled:opacity-50 dark:bg-dark-primary dark:text-dark-on-primary cursor-pointer shrink-0"
            >
              {creating ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
              <span>Create Category</span>
            </button>
          </div>
        </form>

        {/* Summary + Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-light-surface border border-light-outline text-xs font-medium dark:bg-dark-surface-secondary dark:border-dark-outline">
              <Tags className="w-3.5 h-3.5 text-light-primary dark:text-dark-primary" />
              <span>{categories.length} Categories</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-light-surface border border-light-outline text-xs font-medium dark:bg-dark-surface-secondary dark:border-dark-outline">
              <FileText className="w-3.5 h-3.5 text-warm-amber" />
              <span>{totalArticles} Categorized Articles</span>
            </span>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-light-on-surface-muted" />
            <input
              type="text"
              placeholder="Search categories..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-light-outline bg-light-surface text-body-sm focus:border-light-primary focus:outline-none dark:border-dark-outline dark:bg-dark-surface-secondary"
            />
          </div>
        </div>

        {/* Categories List */}
        <div className="soft-card rounded-2xl overflow-hidden bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline">
          {loading ? (
            <div className="p-10 flex items-center justify-center gap-2 text-body-sm text-light-on-surface-muted">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Loading categories...</span>
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-body-sm text-light-on-surface-muted">
              No categories match your search.
            </div>
          ) : (
            <div className="divide-y divide-light-outline dark:divide-dark-outline">
              {filtered.map((cat) => (
                <div
                  key={cat.id}
                  className="p-4 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-light-surface-secondary/40 dark:hover:bg-dark-surface/40 transition-colors"
                >
                  <div className="min-w-0 flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-headline text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                        {cat.name}
                      </span>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          cat.articleCount > 0
                            ? "bg-accent-soft text-light-primary dark:bg-dark-surface-elevated dark:text-dark-primary"
                            : "bg-light-surface-secondary text-light-on-surface-muted dark:bg-dark-surface dark:text-dark-on-surface-muted"
                        }`}
                      >
                        {cat.articleCount}{" "}
                        {cat.articleCount === 1 ? "article" : "articles"}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      <span className="font-mono">/{cat.slug}</span>
                      {cat.created_at && (
                        <span>
                          Added{" "}
                          {new Date(cat.created_at).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }
                          )}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openRenameModal(cat)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-light-outline bg-light-surface text-xs font-medium hover:border-light-primary hover:text-light-primary dark:border-dark-outline dark:bg-dark-surface dark:hover:text-dark-primary cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Rename</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openDeleteModal(cat)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-red-200 bg-red-50/70 text-xs font-medium text-red-600 hover:bg-red-100 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300 dark:hover:bg-red-950/60 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Rename Modal */}
      {editingCat && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4">
          <form
            onSubmit={handleRenameSubmit}
            className="w-full max-w-md rounded-2xl bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline shadow-2xl p-6 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-lg font-semibold">
                Rename Category
              </h2>
              <button
                type="button"
                onClick={() => setEditingCat(null)}
                aria-label="Close rename dialog"
                className="p-1.5 rounded-xl hover:bg-light-surface-secondary dark:hover:bg-dark-surface cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-semibold uppercase text-light-on-surface-muted">
                Category Name
              </label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                maxLength={50}
                autoFocus
                className="w-full px-3.5 py-2.5 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm focus:border-light-primary focus:outline-none dark:border-dark-outline dark:bg-dark-surface"
              />
              {editSlugPreview && (
                <span className="text-[11px] font-mono text-light-on-surface-muted">
                  slug: {editSlugPreview}
                </span>
              )}
            </div>

            {editingCat.articleCount > 0 && (
              <p className="text-xs text-light-on-surface-muted bg-light-surface-secondary dark:bg-dark-surface rounded-xl px-3.5 py-2.5">
                Renaming will automatically update{" "}
                <strong>{editingCat.articleCount}</strong> existing{" "}
                {editingCat.articleCount === 1 ? "article" : "articles"}.
              </p>
            )}

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setEditingCat(null)}
                className="px-4 py-2 rounded-xl border border-light-outline text-xs font-medium hover:bg-light-surface-secondary dark:border-dark-outline dark:hover:bg-dark-surface cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingEdit || editName.trim().length < 2}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-light-primary text-white text-xs font-medium hover:bg-light-primary-hover disabled:opacity-50 dark:bg-dark-primary dark:text-dark-on-primary cursor-pointer"
              >
                {savingEdit ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Check className="w-3.5 h-3.5" />
                )}
                <span>Save Name</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Modal */}
      {deletingCat && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline shadow-2xl p-6 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center dark:bg-red-950/40 dark:text-red-300 shrink-0">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-headline text-lg font-semibold">
                    Delete &ldquo;{deletingCat.name}&rdquo;?
                  </h2>
                  <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {deletingCat.articleCount === 0
                      ? "No articles use this category. It can be deleted safely."
                      : `${deletingCat.articleCount} article(s) currently belong to this category.`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setDeletingCat(null)}
                aria-label="Close delete dialog"
                className="p-1.5 rounded-xl hover:bg-light-surface-secondary dark:hover:bg-dark-surface cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {deletingCat.articleCount > 0 && (
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-semibold uppercase text-light-on-surface-muted">
                  Reassign Articles To
                </label>
                {reassignOptions.length > 0 ? (
                  <CustomSelect
                    value={reassignTo}
                    onChange={setReassignTo}
                    options={reassignOptions}
                    placeholder="Select replacement category"
                  />
                ) : (
                  <p className="text-xs text-red-600 dark:text-red-300">
                    Create another category first before deleting the last
                    remaining category.
                  </p>
                )}
              </div>
            )}

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setDeletingCat(null)}
                className="px-4 py-2 rounded-xl border border-light-outline text-xs font-medium hover:bg-light-surface-secondary dark:border-dark-outline dark:hover:bg-dark-surface cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={
                  deletingBusy ||
                  (deletingCat.articleCount > 0 && !reassignTo)
                }
                onClick={handleConfirmDelete}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-medium hover:bg-red-700 disabled:opacity-50 cursor-pointer"
              >
                {deletingBusy ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Trash2 className="w-3.5 h-3.5" />
                )}
                <span>
                  {deletingCat.articleCount > 0
                    ? "Reassign & Delete"
                    : "Delete Category"}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
