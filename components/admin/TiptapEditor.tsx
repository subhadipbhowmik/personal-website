"use client";

import { useEffect, useRef, useState } from "react";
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
  FolderOpen,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo2,
  Strikethrough,
  Table as TableIcon,
  Underline as UnderlineIcon,
  Undo2,
  Unlink,
} from "lucide-react";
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
          "prose prose-neutral dark:prose-invert max-w-none min-h-[420px] px-5 py-4 focus:outline-none prose-headings:font-headline prose-a:text-light-primary dark:prose-a:text-dark-primary prose-img:rounded-xl",
      },
    },
  });

  // Sync external initial load only when switching posts or empty reset
  useEffect(() => {
    if (!editor) return;
    if (value && editor.getHTML() !== value && !editor.isFocused) {
      editor.commands.setContent(value, { emitUpdate: false });
    }
  }, [editor, value]);

  if (!editor) {
    return (
      <div className="min-h-[480px] rounded-2xl border border-light-outline bg-light-surface-secondary/50 animate-pulse dark:border-dark-outline dark:bg-dark-surface-secondary" />
    );
  }

  const handleSetLink = () => {
    const previousUrl = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Enter link URL:", previousUrl || "https://");
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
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

  const toolbarBtn = (active: boolean) =>
    `p-2 rounded-lg text-xs transition-colors ${
      active
        ? "bg-light-primary text-white dark:bg-dark-primary dark:text-dark-on-primary"
        : "text-light-on-surface-muted hover:bg-light-surface-secondary hover:text-light-on-surface dark:text-dark-on-surface-muted dark:hover:bg-dark-surface-elevated dark:hover:text-dark-on-surface"
    }`;

  return (
    <div className="rounded-2xl border border-light-outline bg-light-surface overflow-hidden dark:border-dark-outline dark:bg-dark-surface-secondary">
      {/* Toolbar */}
      <div className="px-3 py-2 border-b border-light-outline bg-light-surface-secondary/70 dark:border-dark-outline dark:bg-dark-surface/60 flex flex-wrap items-center gap-1 sticky top-0 z-10">
        <button
          type="button"
          title="Heading 2"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={toolbarBtn(editor.isActive("heading", { level: 2 }))}
        >
          <Heading2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Heading 3"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={toolbarBtn(editor.isActive("heading", { level: 3 }))}
        >
          <Heading3 className="w-4 h-4" />
        </button>

        <span className="w-px h-5 bg-light-outline dark:bg-dark-outline mx-1" />

        <button
          type="button"
          title="Bold"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={toolbarBtn(editor.isActive("bold"))}
        >
          <Bold className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Italic"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={toolbarBtn(editor.isActive("italic"))}
        >
          <Italic className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Underline"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={toolbarBtn(editor.isActive("underline"))}
        >
          <UnderlineIcon className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Strikethrough"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={toolbarBtn(editor.isActive("strike"))}
        >
          <Strikethrough className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Inline / Block Code"
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          className={toolbarBtn(editor.isActive("codeBlock"))}
        >
          <Code className="w-4 h-4" />
        </button>

        <span className="w-px h-5 bg-light-outline dark:bg-dark-outline mx-1" />

        <button
          type="button"
          title="Bullet List"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={toolbarBtn(editor.isActive("bulletList"))}
        >
          <List className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Numbered List"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={toolbarBtn(editor.isActive("orderedList"))}
        >
          <ListOrdered className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Blockquote"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={toolbarBtn(editor.isActive("blockquote"))}
        >
          <Quote className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Divider"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          className={toolbarBtn(false)}
        >
          <Minus className="w-4 h-4" />
        </button>

        <span className="w-px h-5 bg-light-outline dark:bg-dark-outline mx-1" />

        <button
          type="button"
          title="Add Link"
          onClick={handleSetLink}
          className={toolbarBtn(editor.isActive("link"))}
        >
          <Link2 className="w-4 h-4" />
        </button>
        {editor.isActive("link") && (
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
          disabled={uploadingImage}
          onClick={() => fileInputRef.current?.click()}
          className={toolbarBtn(false)}
        >
          <ImagePlus className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Browse R2 Media Library"
          onClick={() => setPickerOpen(true)}
          className={toolbarBtn(false)}
        >
          <FolderOpen className="w-4 h-4" />
        </button>

        <button
          type="button"
          title="Insert 3x3 Table"
          onClick={() =>
            editor
              .chain()
              .focus()
              .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
              .run()
          }
          className={toolbarBtn(editor.isActive("table"))}
        >
          <TableIcon className="w-4 h-4" />
        </button>

        <span className="w-px h-5 bg-light-outline dark:bg-dark-outline mx-1" />

        <button
          type="button"
          title="Undo"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          className={`${toolbarBtn(false)} disabled:opacity-40`}
        >
          <Undo2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          title="Redo"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          className={`${toolbarBtn(false)} disabled:opacity-40`}
        >
          <Redo2 className="w-4 h-4" />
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

      <EditorContent editor={editor} />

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
