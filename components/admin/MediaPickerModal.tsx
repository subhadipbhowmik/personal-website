"use client";

import { useEffect, useState } from "react";
import { Check, FolderOpen, Loader2, Search, Upload, X } from "lucide-react";

interface MediaItem {
  id: string;
  title: string;
  folder: string;
  r2_key: string;
  url: string;
  file_name: string;
  file_size: number;
  mime_type: string;
  alt_text: string;
}

interface FolderItem {
  slug: string;
  name: string;
  count: number;
}

export function MediaPickerModal({
  open,
  defaultFolder = "blogs",
  onClose,
  onSelect,
}: {
  open: boolean;
  defaultFolder?: string;
  onClose: () => void;
  onSelect: (url: string, item?: MediaItem) => void;
}) {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [folders, setFolders] = useState<FolderItem[]>([
    { slug: "blogs", name: "Blogs", count: 0 },
    { slug: "memories", name: "Memories", count: 0 },
    { slug: "projects", name: "Projects", count: 0 },
    { slug: "runner", name: "Runner", count: 0 },
    { slug: "general", name: "General", count: 0 },
  ]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [folder, setFolder] = useState<string>(defaultFolder || "all");
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    let active = true;
    const qs = new URLSearchParams();
    if (folder !== "all") qs.set("folder", folder);
    if (search.trim()) qs.set("q", search.trim());
    fetch(`/api/admin/media/?${qs.toString()}`, {
      credentials: "include",
    })
      .then(async (res) => {
        const data = (await res.json()) as {
          media?: MediaItem[];
          folders?: FolderItem[];
          error?: string;
        };
        if (!active) return;
        if (!res.ok) {
          setError(data.error || "Failed to load media library.");
        } else {
          setError(null);
          setItems(data.media || []);
          if (data.folders && data.folders.length > 0) {
            setFolders(data.folders);
          }
        }
      })
      .catch(() => {
        if (active) setError("Network error while loading R2 files.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [open, folder, search]);

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("folder", folder === "all" ? defaultFolder : folder);
      Array.from(files).forEach((file) => formData.append("file", file));

      const res = await fetch("/api/admin/media/", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      const data = (await res.json()) as {
        ok?: boolean;
        url?: string;
        item?: MediaItem;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Upload failed.");
      } else if (data.url) {
        onSelect(data.url, data.item);
        onClose();
      }
    } catch {
      setError("Upload failed due to a network error.");
    } finally {
      setUploading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
      <div className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-2xl border border-light-outline bg-light-surface text-light-on-surface shadow-2xl dark:border-dark-outline dark:bg-dark-surface-elevated dark:text-dark-on-surface">
        {/* Header */}
        <div className="px-6 py-4 border-b border-light-outline dark:border-dark-outline flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <FolderOpen className="w-5 h-5 text-light-primary dark:text-dark-primary" />
            <div>
              <h2 className="font-headline text-lg font-semibold">
                Select or Upload Media (R2)
              </h2>
              <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Files are stored on Cloudflare R2 and served from /api/media/
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-light-on-surface-muted hover:text-light-on-surface dark:text-dark-on-surface-muted"
            aria-label="Close media picker"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar */}
        <div className="px-6 py-3.5 border-b border-light-outline dark:border-dark-outline flex flex-wrap items-center justify-between gap-3 bg-light-surface-secondary/70 dark:bg-dark-surface/60">
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setFolder("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                folder === "all"
                  ? "bg-light-primary text-white dark:bg-dark-primary dark:text-dark-on-primary"
                  : "bg-light-surface text-light-on-surface-muted hover:text-light-on-surface border border-light-outline dark:bg-dark-surface-elevated dark:border-dark-outline dark:text-dark-on-surface-muted"
              }`}
            >
              All
            </button>
            {folders.map((f) => (
              <button
                key={f.slug}
                type="button"
                onClick={() => setFolder(f.slug)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  folder === f.slug
                    ? "bg-light-primary text-white dark:bg-dark-primary dark:text-dark-on-primary"
                    : "bg-light-surface text-light-on-surface-muted hover:text-light-on-surface border border-light-outline dark:bg-dark-surface-elevated dark:border-dark-outline dark:text-dark-on-surface-muted"
                }`}
              >
                {f.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-52">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-muted" />
              <input
                type="text"
                placeholder="Filter files..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-light-outline bg-light-surface text-xs focus:outline-none focus:border-light-primary dark:border-dark-outline dark:bg-dark-surface"
              />
            </div>

            <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-warm-amber text-white text-xs font-semibold hover:opacity-90 cursor-pointer shrink-0">
              {uploading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5" />
              )}
              <span>{uploading ? "Uploading..." : "Upload New"}</span>
              <input
                type="file"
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

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          {error && (
            <div className="mb-4 px-4 py-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 dark:bg-red-950/30 dark:border-red-900/40 dark:text-red-300">
              {error}
            </div>
          )}

          {loading ? (
            <div className="py-16 flex flex-col items-center justify-center gap-2 text-light-on-surface-muted">
              <Loader2 className="w-6 h-6 animate-spin text-light-primary dark:text-dark-primary" />
              <span className="text-xs">Loading R2 assets...</span>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <p className="text-body-md font-medium">No files found in this folder.</p>
              <p className="text-xs mt-1">Click &quot;Upload New&quot; above to add an image to Cloudflare R2.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
              {items.map((item) => {
                const isImage = item.mime_type.startsWith("image/");
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelect(item.url, item);
                      onClose();
                    }}
                    className="group relative text-left rounded-xl border border-light-outline bg-light-surface-secondary/50 hover:border-light-primary overflow-hidden transition-all dark:border-dark-outline dark:bg-dark-surface dark:hover:border-dark-primary cursor-pointer"
                  >
                    <div className="aspect-[16/10] w-full bg-light-surface-secondary dark:bg-dark-surface-secondary flex items-center justify-center overflow-hidden">
                      {isImage ? (
                        <img
                          src={item.url}
                          alt={item.alt_text || item.file_name}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform"
                        />
                      ) : (
                        <span className="text-xs font-semibold uppercase text-light-on-surface-muted">
                          PDF / FILE
                        </span>
                      )}
                    </div>
                    <div className="p-2.5">
                      <p className="text-xs font-medium truncate text-light-on-surface dark:text-dark-on-surface">
                        {item.title || item.file_name}
                      </p>
                      <p className="text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted truncate">
                        /{item.folder}
                      </p>
                    </div>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute top-2 right-2 w-6 h-6 rounded-full bg-light-primary text-white flex items-center justify-center shadow-sm">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
