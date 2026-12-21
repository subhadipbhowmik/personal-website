"use client";

import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  Edit3,
  FolderOpen,
  Loader2,
  Search,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";

interface MediaRecord {
  id: string;
  title: string;
  folder: string;
  r2_key: string;
  url: string;
  file_name: string;
  file_size: number;
  mime_type: string;
  alt_text: string;
  created_at: string;
}

const FOLDERS = [
  "all",
  "blogs",
  "memories",
  "projects",
  "certifications",
  "work",
  "runner",
  "general",
] as const;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function AdminMediaPage() {
  const [items, setItems] = useState<MediaRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [folder, setFolder] = useState<string>("all");
  const [uploadFolder, setUploadFolder] = useState<string>("blogs");
  const [search, setSearch] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<MediaRecord | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAlt, setEditAlt] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const [refreshTick, setRefreshTick] = useState(0);

  const reloadMedia = () => {
    setLoading(true);
    setRefreshTick((t) => t + 1);
  };

  useEffect(() => {
    let active = true;
    const qs = new URLSearchParams();
    if (folder !== "all") qs.set("folder", folder);
    if (search.trim()) qs.set("q", search.trim());
    fetch(`/api/admin/media/?${qs.toString()}`, {
      credentials: "include",
    })
      .then(async (res) => {
        const data = (await res.json()) as { media?: MediaRecord[]; error?: string };
        if (!active) return;
        if (!res.ok) {
          setError(data.error || "Could not load R2 files.");
        } else {
          setError(null);
          setItems(data.media || []);
        }
      })
      .catch(() => {
        if (active) setError("Network error fetching R2 registry.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [folder, search, refreshTick]);

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("folder", uploadFolder);
      Array.from(files).forEach((f) => fd.append("file", f));

      const res = await fetch("/api/admin/media/", {
        method: "POST",
        body: fd,
        credentials: "include",
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setError(data.error || "Upload failed.");
      } else {
        reloadMedia();
      }
    } catch {
      setError("Network error uploading files to R2.");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (item: MediaRecord) => {
    if (!window.confirm(`Delete "${item.file_name}" from Cloudflare R2 permanently?`)) {
      return;
    }
    const res = await fetch(`/api/admin/media/?id=${encodeURIComponent(item.id)}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((x) => x.id !== item.id));
    }
  };

  const handleSaveMeta = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    const res = await fetch("/api/admin/media/", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editingItem.id,
        title: editTitle,
        alt_text: editAlt,
      }),
      credentials: "include",
    });
    if (res.ok) {
      setItems((prev) =>
        prev.map((x) =>
          x.id === editingItem.id
            ? { ...x, title: editTitle, alt_text: editAlt }
            : x
        )
      );
      setEditingItem(null);
    }
  };

  const copyUrl = (item: MediaRecord) => {
    const fullUrl =
      typeof window !== "undefined" ? `${window.location.origin}${item.url}` : item.url;
    void navigator.clipboard.writeText(item.url);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 1800);
    return fullUrl;
  };

  return (
    <AdminShell
      title="R2 File Manager"
      subtitle="Upload, organize, and manage images inside Cloudflare R2 (personal-portfolio-media)."
    >
      <div className="flex flex-col gap-6">
        {/* Upload Zone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            void handleUpload(e.dataTransfer.files);
          }}
          className={`soft-card rounded-2xl p-6 border-2 border-dashed transition-colors ${
            dragOver
              ? "border-light-primary bg-accent-soft/50 dark:border-dark-primary dark:bg-dark-surface-elevated"
              : "border-light-outline bg-light-surface dark:border-dark-outline dark:bg-dark-surface-secondary"
          }`}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-accent-soft text-light-primary flex items-center justify-center shrink-0 dark:bg-dark-surface-elevated dark:text-dark-primary">
                <UploadCloud className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-headline text-headline-sm font-semibold">
                  Upload files to Cloudflare R2
                </h2>
                <p className="text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  Drag and drop PNG, JPG, WebP, SVG, or PDF files (max 15 MB per file).
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
              <select
                value={uploadFolder}
                onChange={(e) => setUploadFolder(e.target.value)}
                aria-label="Target R2 Folder"
                className="px-3 py-2.5 rounded-xl border border-light-outline bg-light-surface-secondary text-xs font-semibold capitalize dark:border-dark-outline dark:bg-dark-surface"
              >
                {FOLDERS.filter((f) => f !== "all").map((f) => (
                  <option key={f} value={f}>
                    /{f}
                  </option>
                ))}
              </select>

              <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-light-primary text-white text-label-md font-semibold hover:bg-light-primary-hover cursor-pointer dark:bg-dark-primary dark:text-dark-on-primary">
                {uploading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <UploadCloud className="w-4 h-4" />
                )}
                <span>{uploading ? "Uploading..." : "Choose Files"}</span>
                <input
                  type="file"
                  multiple
                  accept="image/*,application/pdf"
                  className="sr-only"
                  disabled={uploading}
                  onChange={(e) => {
                    void handleUpload(e.target.files);
                    e.target.value = "";
                  }}
                />
              </label>
            </div>
          </div>
        </div>

        {error && (
          <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-body-sm text-red-700 dark:bg-red-950/30 dark:border-red-900/40 dark:text-red-300">
            {error}
          </div>
        )}

        {/* Filter & Search */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {FOLDERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFolder(f)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize transition-colors cursor-pointer ${
                  folder === f
                    ? "bg-light-primary text-white dark:bg-dark-primary dark:text-dark-on-primary"
                    : "border border-light-outline bg-light-surface text-light-on-surface-muted hover:text-light-on-surface dark:border-dark-outline dark:bg-dark-surface-secondary dark:text-dark-on-surface-muted"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-light-on-surface-muted" />
            <input
              type="text"
              placeholder="Search filename, alt text..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-light-outline bg-light-surface text-body-sm focus:outline-none focus:border-light-primary dark:border-dark-outline dark:bg-dark-surface-secondary"
            />
          </div>
        </div>

        {/* Media Grid */}
        {loading ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-light-primary dark:text-dark-primary" />
          </div>
        ) : items.length === 0 ? (
          <div className="soft-card rounded-2xl p-12 bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline text-center">
            <FolderOpen className="w-8 h-8 mx-auto text-light-on-surface-muted mb-3" />
            <p className="font-headline text-lg font-semibold">No R2 files in this folder</p>
            <p className="text-body-sm text-light-on-surface-muted mt-1">
              Upload new assets above to serve them cleanly over Cloudflare R2.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {items.map((item) => {
              const isImage = item.mime_type.startsWith("image/");
              return (
                <article
                  key={item.id}
                  className="soft-card rounded-2xl bg-light-surface dark:bg-dark-surface-secondary border border-light-outline dark:border-dark-outline overflow-hidden flex flex-col justify-between"
                >
                  <div className="aspect-[16/10] w-full bg-light-surface-secondary dark:bg-dark-surface overflow-hidden flex items-center justify-center">
                    {isImage ? (
                      <img
                        src={item.url}
                        alt={item.alt_text || item.file_name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-xs font-semibold uppercase text-light-on-surface-muted">
                        PDF DOCUMENT
                      </span>
                    )}
                  </div>

                  <div className="p-4 flex flex-col gap-3">
                    <div>
                      <p className="font-headline text-sm font-semibold truncate">
                        {item.title || item.file_name}
                      </p>
                      <div className="flex items-center justify-between text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1">
                        <span>/{item.folder}</span>
                        <span className="tabular-nums">{formatBytes(item.file_size)}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 pt-2 border-t border-light-outline dark:border-dark-outline">
                      <button
                        type="button"
                        onClick={() => copyUrl(item)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-accent-soft text-light-primary text-xs font-semibold hover:opacity-90 dark:bg-dark-surface-elevated dark:text-dark-primary cursor-pointer"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy URL</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        title="Edit title and alt text"
                        onClick={() => {
                          setEditingItem(item);
                          setEditTitle(item.title);
                          setEditAlt(item.alt_text);
                        }}
                        className="p-1.5 rounded-lg border border-light-outline hover:border-light-primary dark:border-dark-outline cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        title="Delete from R2"
                        onClick={() => void handleDelete(item)}
                        className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900/40 dark:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Edit Metadata Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-md soft-card rounded-2xl p-6 bg-light-surface dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-headline text-lg font-semibold">Edit File Details</h2>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="p-1.5 rounded-lg text-light-on-surface-muted"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveMeta} className="flex flex-col gap-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase text-light-on-surface-muted mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm dark:border-dark-outline dark:bg-dark-surface"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase text-light-on-surface-muted mb-1">
                  Alt Text (SEO)
                </label>
                <input
                  type="text"
                  value={editAlt}
                  onChange={(e) => setEditAlt(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm dark:border-dark-outline dark:bg-dark-surface"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 rounded-xl border border-light-outline text-xs font-medium dark:border-dark-outline"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-light-primary text-white text-xs font-semibold hover:bg-light-primary-hover dark:bg-dark-primary dark:text-dark-on-primary"
                >
                  Save Details
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
