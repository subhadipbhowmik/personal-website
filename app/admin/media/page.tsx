"use client";

import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  Edit3,
  FolderOpen,
  FolderPlus,
  Loader2,
  Plus,
  Search,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { CustomSelect } from "@/components/admin/ui/CustomSelect";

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

interface FolderItem {
  slug: string;
  name: string;
  count: number;
}

interface StagedFile {
  localId: string;
  file: File;
  previewUrl: string | null;
  title: string;
  altText: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function AdminMediaPage() {
  const [items, setItems] = useState<MediaRecord[]>([]);
  const [folders, setFolders] = useState<FolderItem[]>([
    { slug: "blogs", name: "Blogs", count: 0 },
    { slug: "memories", name: "Memories", count: 0 },
    { slug: "projects", name: "Projects", count: 0 },
    { slug: "runner", name: "Runner", count: 0 },
    { slug: "general", name: "General", count: 0 },
  ]);
  const [loading, setLoading] = useState(true);
  const [folder, setFolder] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<MediaRecord | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAlt, setEditAlt] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  // New Folder Modal
  const [newFolderOpen, setNewFolderOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [creatingFolder, setCreatingFolder] = useState(false);

  // Professional Upload Staging Modal
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [uploadFolder, setUploadFolder] = useState<string>("blogs");
  const [stagedFiles, setStagedFiles] = useState<StagedFile[]>([]);
  const [uploading, setUploading] = useState(false);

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
        const data = (await res.json()) as {
          media?: MediaRecord[];
          folders?: FolderItem[];
          error?: string;
        };
        if (!active) return;
        if (!res.ok) {
          setError(data.error || "Could not load R2 files.");
        } else {
          setError(null);
          setItems(data.media || []);
          if (data.folders && data.folders.length > 0) {
            setFolders(data.folders);
          }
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

  const stageFilesForUpload = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const next: StagedFile[] = Array.from(fileList).map((f) => {
      const baseTitle = f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
      return {
        localId: `${f.name}-${f.size}-${Math.random().toString(36).slice(2, 7)}`,
        file: f,
        previewUrl: f.type.startsWith("image/") ? URL.createObjectURL(f) : null,
        title: baseTitle || f.name,
        altText: baseTitle || f.name,
      };
    });
    setStagedFiles((prev) => [...prev, ...next]);
    if (folder !== "all") {
      setUploadFolder(folder);
    }
    setUploadModalOpen(true);
  };

  const closeUploadModal = () => {
    stagedFiles.forEach((s) => {
      if (s.previewUrl) URL.revokeObjectURL(s.previewUrl);
    });
    setStagedFiles([]);
    setUploadModalOpen(false);
  };

  const handleConfirmUpload = async () => {
    if (stagedFiles.length === 0) return;
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("folder", uploadFolder);
      stagedFiles.forEach((s) => {
        fd.append("file", s.file);
        fd.append("titles", s.title);
        fd.append("alts", s.altText);
      });

      const res = await fetch("/api/admin/media/", {
        method: "POST",
        body: fd,
        credentials: "include",
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setError(data.error || "Upload failed.");
      } else {
        closeUploadModal();
        reloadMedia();
      }
    } catch {
      setError("Network error uploading files to R2.");
    } finally {
      setUploading(false);
    }
  };

  const handleCreateFolder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    setCreatingFolder(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/media/folders/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newFolderName.trim() }),
        credentials: "include",
      });
      const data = (await res.json()) as {
        folder?: { slug: string; name: string };
        error?: string;
      };
      if (!res.ok || !data.folder) {
        setError(data.error || "Could not create folder.");
      } else {
        const created = data.folder;
        setFolders((prev) =>
          prev.some((f) => f.slug === created.slug)
            ? prev
            : [...prev, { ...created, count: 0 }].sort((a, b) =>
                a.name.localeCompare(b.name)
              )
        );
        setUploadFolder(created.slug);
        setFolder(created.slug);
        setNewFolderName("");
        setNewFolderOpen(false);
      }
    } finally {
      setCreatingFolder(false);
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
    void navigator.clipboard.writeText(item.url);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 1800);
  };

  return (
    <AdminShell
      title="R2 File Manager"
      subtitle="Organize custom folders and manage assets in Cloudflare R2 (personal-portfolio-media)."
      actions={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setNewFolderOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-light-outline bg-light-surface text-xs font-semibold hover:border-light-primary dark:border-dark-outline dark:bg-dark-surface-secondary cursor-pointer"
          >
            <FolderPlus className="w-4 h-4 text-warm-amber" />
            <span>New Folder</span>
          </button>
          <button
            type="button"
            onClick={() => setUploadModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-light-primary text-white text-xs font-semibold hover:bg-light-primary-hover dark:bg-dark-primary dark:text-dark-on-primary cursor-pointer"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Upload Files</span>
          </button>
        </div>
      }
    >
      <div className="flex flex-col gap-6">
        {/* Dropzone Banner */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            stageFilesForUpload(e.dataTransfer.files);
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
                  Drag and drop PNG, JPG, WebP, SVG, or PDF files (max 15 MB per file) to review before uploading.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end shrink-0">
              <div className="w-44">
                <CustomSelect
                  value={uploadFolder}
                  onChange={setUploadFolder}
                  ariaLabel="Target R2 Folder"
                  options={folders.map((f) => ({
                    value: f.slug,
                    label: `/${f.name}`,
                  }))}
                />
              </div>

              <label className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-light-primary text-white text-label-md font-semibold hover:bg-light-primary-hover cursor-pointer dark:bg-dark-primary dark:text-dark-on-primary shrink-0">
                <Plus className="w-4 h-4" />
                <span>Select Files</span>
                <input
                  type="file"
                  multiple
                  accept="image/*,application/pdf"
                  className="sr-only"
                  onChange={(e) => {
                    stageFilesForUpload(e.target.files);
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

        {/* Folder Pills & Search (non-overlapping layout) */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFolder("all")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                folder === "all"
                  ? "bg-light-primary text-white dark:bg-dark-primary dark:text-dark-on-primary"
                  : "border border-light-outline bg-light-surface text-light-on-surface-muted hover:text-light-on-surface dark:border-dark-outline dark:bg-dark-surface-secondary dark:text-dark-on-surface-muted"
              }`}
            >
              All
            </button>
            {folders.map((f) => (
              <button
                key={f.slug}
                type="button"
                onClick={() => setFolder(f.slug)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  folder === f.slug
                    ? "bg-light-primary text-white dark:bg-dark-primary dark:text-dark-on-primary"
                    : "border border-light-outline bg-light-surface text-light-on-surface-muted hover:text-light-on-surface dark:border-dark-outline dark:bg-dark-surface-secondary dark:text-dark-on-surface-muted"
                }`}
              >
                <span>{f.name}</span>
                {f.count > 0 && (
                  <span className="opacity-70 text-[10px]">({f.count})</span>
                )}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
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
              Select files above to stage and upload into /{folder === "all" ? uploadFolder : folder}.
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

      {/* Create Custom R2 Folder Modal */}
      {newFolderOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-md soft-card rounded-2xl p-6 bg-light-surface dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-headline text-lg font-semibold">Create R2 Folder</h2>
              <button
                type="button"
                onClick={() => setNewFolderOpen(false)}
                className="p-1.5 rounded-lg text-light-on-surface-muted"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateFolder} className="flex flex-col gap-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase text-light-on-surface-muted mb-1.5">
                  Folder Name
                </label>
                <input
                  type="text"
                  autoFocus
                  required
                  minLength={2}
                  placeholder="e.g. Case Studies or Avatars"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm focus:outline-none focus:border-light-primary dark:border-dark-outline dark:bg-dark-surface"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setNewFolderOpen(false)}
                  className="px-4 py-2 rounded-xl border border-light-outline text-xs font-medium dark:border-dark-outline"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creatingFolder}
                  className="px-5 py-2 rounded-xl bg-light-primary text-white text-xs font-semibold hover:bg-light-primary-hover disabled:opacity-60 dark:bg-dark-primary dark:text-dark-on-primary cursor-pointer"
                >
                  {creatingFolder ? "Creating..." : "Create Folder"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Professional File Upload Staging Queue Modal */}
      {uploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
          <div className="w-full max-w-2xl max-h-[88vh] flex flex-col soft-card rounded-2xl bg-light-surface dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-light-outline dark:border-dark-outline flex items-center justify-between">
              <div>
                <h2 className="font-headline text-lg font-semibold">
                  Upload Assets to Cloudflare R2
                </h2>
                <p className="text-xs text-light-on-surface-muted">
                  Review target folder, file titles, and SEO alt text before uploading.
                </p>
              </div>
              <button
                type="button"
                onClick={closeUploadModal}
                className="p-1.5 rounded-lg text-light-on-surface-muted hover:text-light-on-surface"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-[11px] font-semibold uppercase text-light-on-surface-muted mb-1.5">
                    Destination R2 Folder
                  </label>
                  <CustomSelect
                    value={uploadFolder}
                    onChange={setUploadFolder}
                    ariaLabel="Destination R2 Folder"
                    className="w-full"
                    options={folders.map((f) => ({
                      value: f.slug,
                      label: `/${f.name}`,
                    }))}
                  />
                </div>

                <div className="pt-5">
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-light-outline bg-light-surface-secondary text-xs font-semibold hover:border-light-primary dark:border-dark-outline dark:bg-dark-surface cursor-pointer">
                    <Plus className="w-4 h-4" />
                    <span>Add Files</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*,application/pdf"
                      className="sr-only"
                      onChange={(e) => {
                        stageFilesForUpload(e.target.files);
                        e.target.value = "";
                      }}
                    />
                  </label>
                </div>
              </div>

              {stagedFiles.length === 0 ? (
                <label className="border-2 border-dashed border-light-outline dark:border-dark-outline rounded-2xl p-10 text-center flex flex-col items-center gap-2 cursor-pointer hover:border-light-primary transition-colors">
                  <UploadCloud className="w-8 h-8 text-light-primary dark:text-dark-primary" />
                  <p className="font-headline text-sm font-semibold">
                    Click to pick images or PDFs
                  </p>
                  <p className="text-xs text-light-on-surface-muted">
                    PNG, JPG, WebP, SVG, or PDF up to 15 MB each
                  </p>
                  <input
                    type="file"
                    multiple
                    accept="image/*,application/pdf"
                    className="sr-only"
                    onChange={(e) => {
                      stageFilesForUpload(e.target.files);
                      e.target.value = "";
                    }}
                  />
                </label>
              ) : (
                <div className="flex flex-col gap-3">
                  {stagedFiles.map((item) => (
                    <div
                      key={item.localId}
                      className="flex flex-col sm:flex-row gap-3.5 p-3.5 rounded-2xl border border-light-outline bg-light-surface-secondary/50 dark:border-dark-outline dark:bg-dark-surface"
                    >
                      <div className="w-full sm:w-28 aspect-[16/10] sm:aspect-square rounded-xl overflow-hidden bg-light-surface dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline flex items-center justify-center shrink-0">
                        {item.previewUrl ? (
                          <img
                            src={item.previewUrl}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-xs font-semibold text-light-on-surface-muted">
                            PDF
                          </span>
                        )}
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono text-light-on-surface-muted truncate">
                            {item.file.name} ({formatBytes(item.file.size)})
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
                              setStagedFiles((prev) =>
                                prev.filter((x) => x.localId !== item.localId)
                              );
                            }}
                            className="p-1 rounded text-red-600 hover:bg-red-50 dark:text-red-400 cursor-pointer"
                            aria-label="Remove staged file"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            placeholder="Title"
                            value={item.title}
                            onChange={(e) =>
                              setStagedFiles((prev) =>
                                prev.map((x) =>
                                  x.localId === item.localId
                                    ? { ...x, title: e.target.value }
                                    : x
                                )
                              )
                            }
                            className="px-3 py-1.5 rounded-lg border border-light-outline bg-light-surface text-xs dark:border-dark-outline dark:bg-dark-surface-elevated"
                          />
                          <input
                            type="text"
                            placeholder="Alt Text (SEO)"
                            value={item.altText}
                            onChange={(e) =>
                              setStagedFiles((prev) =>
                                prev.map((x) =>
                                  x.localId === item.localId
                                    ? { ...x, altText: e.target.value }
                                    : x
                                )
                              )
                            }
                            className="px-3 py-1.5 rounded-lg border border-light-outline bg-light-surface text-xs dark:border-dark-outline dark:bg-dark-surface-elevated"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-light-outline dark:border-dark-outline flex items-center justify-between gap-3 bg-light-surface-secondary/50 dark:bg-dark-surface/60">
              <span className="text-xs text-light-on-surface-muted">
                {stagedFiles.length} file{stagedFiles.length === 1 ? "" : "s"} queued
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={closeUploadModal}
                  className="px-4 py-2 rounded-xl border border-light-outline text-xs font-medium dark:border-dark-outline cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={uploading || stagedFiles.length === 0}
                  onClick={() => void handleConfirmUpload()}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-light-primary text-white text-xs font-semibold hover:bg-light-primary-hover disabled:opacity-50 dark:bg-dark-primary dark:text-dark-on-primary cursor-pointer"
                >
                  {uploading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>
                    {uploading
                      ? "Uploading to R2..."
                      : `Upload ${stagedFiles.length || ""} File${stagedFiles.length === 1 ? "" : "s"}`}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
                  className="px-5 py-2 rounded-xl bg-light-primary text-white text-xs font-semibold hover:bg-light-primary-hover dark:bg-dark-primary dark:text-dark-on-primary cursor-pointer"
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
