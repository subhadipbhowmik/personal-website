"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { Table } from "@tiptap/extension-table";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import TableRow from "@tiptap/extension-table-row";
import Underline from "@tiptap/extension-underline";
import StarterKit from "@tiptap/starter-kit";
import {
  Bold,
  Code,
  FileCode2,
  FolderOpen,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  Minus,
  Quote,
  Redo2,
  Strikethrough,
  Table as TableIcon,
  Underline as UnderlineIcon,
  Undo2,
  Unlink,
  X,
} from "lucide-react";
import { stripHtmlTags } from "@/lib/blogs/blog-utils";
import { MediaPickerModal } from "./MediaPickerModal";

export function TiptapEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (html: string) => void;
}) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [sourceMode, setSourceMode] = useState(false);
  const [linkModalOpen, setLinkModalOpen] = useState(false);
  const [linkUrlInput, setLinkUrlInput] = useState("https://");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [2, 3, 4],
        },
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          rel: "noopener noreferrer nofollow",
        },
      }),
      Image.configure({
        HTMLAttributes: {
          class: "rounded-xl my-6 max-w-full h-auto",
        },
      }),
      Table.configure({
        resizable: false,
      }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: value || "<p></p>",
    onUpdate: ({ editor: instance }) => {
      onChange(instance.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          "prose prose-neutral dark:prose-invert max-w-none min-h-[440px] px-5 py-4 focus:outline-none prose-headings:font-headline prose-a:text-light-primary dark:prose-a:text-dark-primary prose-img:rounded-xl",
      },
    },
  });

  useEffect(() => {
    if (!editor) return;
    if (value && editor.getHTML() !== value && !editor.isFocused) {
      editor.commands.setContent(value, { emitUpdate: false });
    }
  }, [editor, value]);

  const stats = useMemo(() => {
    const plain = stripHtmlTags(value || "");
    const words = plain ? plain.split(/\s+/).filter(Boolean).length : 0;
    const readMin = Math.max(1, Math.ceil(words / 200));
    return { words, chars: plain.length, readMin };
  }, [value]);

  if (!editor) {
    return (
      <div className="min-h-[480px] rounded-2xl border border-light-outline bg-light-surface-secondary/50 animate-pulse dark:border-dark-outline dark:bg-dark-surface-secondary" />
    );
  }

  const openLinkModal = () => {
    const previousUrl = editor.getAttributes("link").href as string | undefined;
    setLinkUrlInput(previousUrl || "https://");
    setLinkModalOpen(true);
  };

  const applyLinkModal = (e: React.FormEvent) => {
    e.preventDefault();
    const url = linkUrlInput.trim();
    if (!url) {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
    } else {
      editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
    }
    setLinkModalOpen(false);
  };

  const handleDirectUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("folder", "blogs");
      formData.append("file", files[0]);
      const res = await fetch("/api/admin/media/", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (res.ok && data.url) {
        editor.chain().focus().setImage({ src: data.url, alt: files[0].name }).run();
      } else {
        window.alert(data.error || "Image upload failed.");
      }
    } catch {
      window.alert("Network error uploading image to R2.");
    } finally {
      setUploadingImage(false);
    }
  };

  const toggleSourceMode = () => {
    if (sourceMode && editor) {
      editor.commands.setContent(value || "<p></p>", { emitUpdate: false });
    }
    setSourceMode((v) => !v);
  };

  const toolbarBtn = (active: boolean) =>
    `p-2 rounded-lg text-xs transition-colors cursor-pointer ${
      active
        ? "bg-light-primary text-white dark:bg-dark-primary dark:text-dark-on-primary"
        : "text-light-on-surface-muted hover:bg-light-surface-secondary hover:text-light-on-surface dark:text-dark-on-surface-muted dark:hover:bg-dark-surface-elevated dark:hover:text-dark-on-surface"
    }`;

  return (
    <div className="rounded-2xl border border-light-outline bg-light-surface overflow-hidden dark:border-dark-outline dark:bg-dark-surface-secondary">
      {/* Toolbar */}
      <div className="px-3 py-2 border-b border-light-outline bg-light-surface-secondary/70 dark:border-dark-outline dark:bg-dark-surface/60 flex flex-wrap items-center justify-between gap-2 sticky top-0 z-10">
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            title="Heading 2"
            disabled={sourceMode}
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            className={`${toolbarBtn(!sourceMode && editor.isActive("heading", { level: 2 }))} disabled:opacity-40`}
          >
            <Heading2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Heading 3"
            disabled={sourceMode}
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            className={`${toolbarBtn(!sourceMode && editor.isActive("heading", { level: 3 }))} disabled:opacity-40`}
          >
            <Heading3 className="w-4 h-4" />
          </button>

          <span className="w-px h-5 bg-light-outline dark:bg-dark-outline mx-1" />

          <button
            type="button"
            title="Bold"
            disabled={sourceMode}
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={`${toolbarBtn(!sourceMode && editor.isActive("bold"))} disabled:opacity-40`}
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Italic"
            disabled={sourceMode}
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={`${toolbarBtn(!sourceMode && editor.isActive("italic"))} disabled:opacity-40`}
          >
            <Italic className="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Underline"
            disabled={sourceMode}
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            className={`${toolbarBtn(!sourceMode && editor.isActive("underline"))} disabled:opacity-40`}
          >
            <UnderlineIcon className="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Strikethrough"
            disabled={sourceMode}
            onClick={() => editor.chain().focus().toggleStrike().run()}
            className={`${toolbarBtn(!sourceMode && editor.isActive("strike"))} disabled:opacity-40`}
          >
            <Strikethrough className="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Code Block"
            disabled={sourceMode}
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
            className={`${toolbarBtn(!sourceMode && editor.isActive("codeBlock"))} disabled:opacity-40`}
          >
            <Code className="w-4 h-4" />
          </button>

          <span className="w-px h-5 bg-light-outline dark:bg-dark-outline mx-1" />

          <button
            type="button"
            title="Bullet List"
            disabled={sourceMode}
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={`${toolbarBtn(!sourceMode && editor.isActive("bulletList"))} disabled:opacity-40`}
          >
            <List className="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Numbered List"
            disabled={sourceMode}
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={`${toolbarBtn(!sourceMode && editor.isActive("orderedList"))} disabled:opacity-40`}
          >
            <ListOrdered className="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Blockquote"
            disabled={sourceMode}
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            className={`${toolbarBtn(!sourceMode && editor.isActive("blockquote"))} disabled:opacity-40`}
          >
            <Quote className="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Divider"
            disabled={sourceMode}
            onClick={() => editor.chain().focus().setHorizontalRule().run()}
            className={`${toolbarBtn(false)} disabled:opacity-40`}
          >
            <Minus className="w-4 h-4" />
          </button>

          <span className="w-px h-5 bg-light-outline dark:bg-dark-outline mx-1" />

          <button
            type="button"
            title="Add or Edit Link"
            disabled={sourceMode}
            onClick={openLinkModal}
            className={`${toolbarBtn(!sourceMode && editor.isActive("link"))} disabled:opacity-40`}
          >
            <Link2 className="w-4 h-4" />
          </button>
          {editor.isActive("link") && !sourceMode && (
            <button
              type="button"
              title="Remove Link"
              onClick={() => editor.chain().focus().unsetLink().run()}
              className={toolbarBtn(false)}
            >
              <Unlink className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            title="Upload image straight to R2"
            disabled={uploadingImage || sourceMode}
            onClick={() => fileInputRef.current?.click()}
            className={`${toolbarBtn(false)} disabled:opacity-40`}
          >
            {uploadingImage ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <ImagePlus className="w-4 h-4" />
            )}
          </button>
          <button
            type="button"
            title="Browse R2 Media Library"
            disabled={sourceMode}
            onClick={() => setPickerOpen(true)}
            className={`${toolbarBtn(false)} disabled:opacity-40`}
          >
            <FolderOpen className="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Insert 3x3 Table"
            disabled={sourceMode}
            onClick={() =>
              editor
                .chain()
                .focus()
                .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
                .run()
            }
            className={`${toolbarBtn(!sourceMode && editor.isActive("table"))} disabled:opacity-40`}
          >
            <TableIcon className="w-4 h-4" />
          </button>

          <span className="w-px h-5 bg-light-outline dark:bg-dark-outline mx-1" />

          <button
            type="button"
            title="Undo"
            onClick={() => editor.chain().focus().undo().run()}
            disabled={sourceMode || !editor.can().undo()}
            className={`${toolbarBtn(false)} disabled:opacity-40`}
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Redo"
            onClick={() => editor.chain().focus().redo().run()}
            disabled={sourceMode || !editor.can().redo()}
            className={`${toolbarBtn(false)} disabled:opacity-40`}
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={toggleSourceMode}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            sourceMode
              ? "bg-warm-amber text-white"
              : "border border-light-outline bg-light-surface text-light-on-surface-muted hover:text-light-on-surface dark:border-dark-outline dark:bg-dark-surface-elevated"
          }`}
        >
          <FileCode2 className="w-3.5 h-3.5" />
          <span>{sourceMode ? "Visual" : "HTML"}</span>
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(e) => {
          void handleDirectUpload(e.target.files);
          e.target.value = "";
        }}
      />

      {sourceMode ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full min-h-[440px] p-5 font-mono text-xs bg-light-surface text-light-on-surface focus:outline-none dark:bg-dark-surface dark:text-dark-on-surface"
          spellCheck={false}
        />
      ) : (
        <EditorContent editor={editor} />
      )}

      {/* Word & Read-Time Status Footer */}
      <div className="px-4 py-2.5 border-t border-light-outline bg-light-surface-secondary/50 dark:border-dark-outline dark:bg-dark-surface/60 flex flex-wrap items-center justify-between gap-2 text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
        <div className="flex items-center gap-4 tabular-nums">
          <span>{stats.words} words</span>
          <span>{stats.chars} chars</span>
          <span>{stats.readMin} min read</span>
        </div>
        <span>Headings automatically build Table of Contents anchors</span>
      </div>

      {/* Inline Link Modal */}
      {linkModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-light-outline bg-light-surface p-5 shadow-2xl dark:border-dark-outline dark:bg-dark-surface-elevated">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-headline text-base font-semibold">Insert / Edit Link</h3>
              <button
                type="button"
                onClick={() => setLinkModalOpen(false)}
                className="p-1 rounded-lg text-light-on-surface-muted hover:text-light-on-surface"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={applyLinkModal} className="flex flex-col gap-3">
              <input
                type="url"
                autoFocus
                placeholder="https://example.com or /projects/"
                value={linkUrlInput}
                onChange={(e) => setLinkUrlInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-light-outline bg-light-surface-secondary text-body-sm dark:border-dark-outline dark:bg-dark-surface focus:outline-none focus:border-light-primary"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    editor.chain().focus().extendMarkRange("link").unsetLink().run();
                    setLinkModalOpen(false);
                  }}
                  className="px-3.5 py-2 rounded-xl border border-light-outline text-xs font-medium dark:border-dark-outline"
                >
                  Unlink
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-light-primary text-white text-xs font-semibold hover:bg-light-primary-hover dark:bg-dark-primary dark:text-dark-on-primary cursor-pointer"
                >
                  Apply Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <MediaPickerModal
        open={pickerOpen}
        defaultFolder="blogs"
        onClose={() => setPickerOpen(false)}
        onSelect={(url, item) => {
          editor
            .chain()
            .focus()
            .setImage({ src: url, alt: item?.alt_text || item?.title || "Article image" })
            .run();
        }}
      />
    </div>
  );
}
