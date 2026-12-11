"use client";

import { useEffect, useRef, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import Highlight from "@tiptap/extension-highlight";
import Subscript from "@tiptap/extension-subscript";
import Superscript from "@tiptap/extension-superscript";
import { Table } from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableHeader from "@tiptap/extension-table-header";
import TableCell from "@tiptap/extension-table-cell";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";
import Youtube from "@tiptap/extension-youtube";
import { common, createLowlight } from "lowlight";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { addDoc, collection } from "firebase/firestore";
import { db, storage } from "../../lib/firebase";
import { compressImageFile } from "../../lib/image-compress";
import { useAdminDialog } from "../AdminDialog";

const lowlight = createLowlight(common);

const COLOR_PRESETS = [
  "#020617",
  "#475569",
  "#DC4A20",
  "#263BBF",
  "#143728",
  "#D97706",
  "#DC2626",
  "#7C3AED",
];

interface TipTapEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export default function TipTapEditor({
  value,
  onChange,
  placeholder = "Start writing your editorial content...",
}: TipTapEditorProps) {
  const { prompt, notify } = useAdminDialog();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        codeBlock: false,
        heading: { levels: [1, 2, 3, 4] },
      }),
      Underline,
      TextStyle,
      Color,
      Highlight.configure({ multicolor: true }),
      Subscript,
      Superscript,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          rel: "noopener noreferrer",
          target: "_blank",
        },
      }),
      Image.configure({
        inline: false,
        allowBase64: true,
      }),
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
      CodeBlockLowlight.configure({ lowlight }),
      TaskList,
      TaskItem.configure({ nested: true }),
      Youtube.configure({
        controls: true,
        nocookie: true,
      }),
    ],
    content: value,
    editorProps: {
      attributes: {
        class:
          "dnc-prose min-h-[300px] px-5 py-4 focus:outline-none text-slate-900",
        "data-placeholder": placeholder,
      },
    },
    onUpdate: ({ editor: ed }) => {
      onChange(ed.getHTML());
    },
  });

  useEffect(() => {
    if (!editor) return;
    const current = editor.getHTML();
    if (value !== current) {
      editor.commands.setContent(value || "", { emitUpdate: false });
    }
  }, [value, editor]);

  const handleImageUpload = async (file: File) => {
    if (!editor) return;
    setUploadingImage(true);
    try {
      const compressed = await compressImageFile(file, 1200, 0.78);
      const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const storagePath = `editor-images/${Date.now()}-${cleanName}.jpg`;
      const storageRef = ref(storage, storagePath);
      await uploadBytes(storageRef, compressed, { contentType: "image/jpeg" });
      const url = await getDownloadURL(storageRef);

      await addDoc(collection(db, "blog_images"), {
        url,
        path: storagePath,
        filename: cleanName,
      }).catch(() => {});

      editor.chain().focus().setImage({ src: url, alt: cleanName }).run();
    } catch (err) {
      console.error("Editor image upload failed:", err);
      await notify({
        title: "Image Upload Failed",
        message: "Could not upload image. Please check Firebase Storage rules.",
        tone: "error",
      });
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSetLink = async () => {
    if (!editor) return;
    const prev = editor.getAttributes("link").href || "";
    const url = await prompt({
      title: "Insert Link",
      message: "Enter the destination URL (leave empty to remove link):",
      placeholder: "https://example.com",
      defaultValue: prev,
      confirmLabel: "Apply Link",
    });
    if (url === null) return;
    if (url.trim() === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url.trim() })
      .run();
  };

  const handleAddYoutube = async () => {
    if (!editor) return;
    const url = await prompt({
      title: "Embed YouTube Video",
      message: "Paste a YouTube video URL to embed in the article:",
      placeholder: "https://www.youtube.com/watch?v=...",
      confirmLabel: "Embed Video",
    });
    if (!url || !url.trim()) return;
    editor.commands.setYoutubeVideo({ src: url.trim() });
  };

  if (!editor) {
    return (
      <div className="min-h-[340px] rounded-xl border border-slate-200 bg-[#F9F8F6] p-4 text-xs text-slate-400">
        Loading editor...
      </div>
    );
  }

  const btnCls = (active: boolean) =>
    `cursor-pointer rounded-md px-2 py-1 text-xs font-semibold transition ${
      active
        ? "bg-[#DC4A20] text-white"
        : "text-slate-700 hover:bg-slate-200/80 hover:text-slate-950"
    }`;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-[#F9F8F6] px-2.5 py-2">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={btnCls(editor.isActive("bold"))}
          title="Bold"
        >
          B
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`${btnCls(editor.isActive("italic"))} italic`}
          title="Italic"
        >
          I
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={`${btnCls(editor.isActive("underline"))} underline`}
          title="Underline"
        >
          U
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={`${btnCls(editor.isActive("strike"))} line-through`}
          title="Strikethrough"
        >
          S
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleSubscript().run()}
          className={btnCls(editor.isActive("subscript"))}
          title="Subscript"
        >
          X₂
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleSuperscript().run()}
          className={btnCls(editor.isActive("superscript"))}
          title="Superscript"
        >
          X²
        </button>

        <span className="mx-1 h-4 w-px bg-slate-300" />

        <button
          type="button"
          onClick={() => editor.chain().focus().setParagraph().run()}
          className={btnCls(editor.isActive("paragraph"))}
        >
          P
        </button>
        <button
          type="button"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 1 }).run()
          }
          className={btnCls(editor.isActive("heading", { level: 1 }))}
        >
          H1
        </button>
        <button
          type="button"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          className={btnCls(editor.isActive("heading", { level: 2 }))}
        >
          H2
        </button>
        <button
          type="button"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
          className={btnCls(editor.isActive("heading", { level: 3 }))}
        >
          H3
        </button>

        <span className="mx-1 h-4 w-px bg-slate-300" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={btnCls(editor.isActive("bulletList"))}
        >
          • List
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={btnCls(editor.isActive("orderedList"))}
        >
          1. List
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleTaskList().run()}
          className={btnCls(editor.isActive("taskList"))}
        >
          ☑ Tasks
        </button>

        <span className="mx-1 h-4 w-px bg-slate-300" />

        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
          className={btnCls(editor.isActive({ textAlign: "left" }))}
        >
          Left
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
          className={btnCls(editor.isActive({ textAlign: "center" }))}
        >
          Center
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
          className={btnCls(editor.isActive({ textAlign: "right" }))}
        >
          Right
        </button>

        <span className="mx-1 h-4 w-px bg-slate-300" />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={btnCls(editor.isActive("blockquote"))}
        >
          Quote
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          className={btnCls(editor.isActive("codeBlock"))}
        >
          Code
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          className={btnCls(false)}
        >
          HR
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHighlight().run()}
          className={btnCls(editor.isActive("highlight"))}
        >
          Highlight
        </button>

        <span className="mx-1 h-4 w-px bg-slate-300" />

        <button
          type="button"
          onClick={handleSetLink}
          className={btnCls(editor.isActive("link"))}
        >
          Link
        </button>
        <button
          type="button"
          disabled={uploadingImage}
          onClick={() => fileInputRef.current?.click()}
          className={btnCls(false)}
        >
          {uploadingImage ? "Uploading..." : "+ Image"}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleImageUpload(file);
            e.target.value = "";
          }}
        />
        <button
          type="button"
          onClick={handleAddYoutube}
          className={btnCls(false)}
        >
          YouTube
        </button>
        <button
          type="button"
          onClick={() =>
            editor
              .chain()
              .focus()
              .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
              .run()
          }
          className={btnCls(editor.isActive("table"))}
        >
          + Table
        </button>
        {editor.isActive("table") && (
          <button
            type="button"
            onClick={() => editor.chain().focus().deleteTable().run()}
            className="cursor-pointer rounded-md bg-red-50 px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-100"
          >
            Del Table
          </button>
        )}

        <span className="mx-1 h-4 w-px bg-slate-300" />

        {/* Text color swatches */}
        <div className="flex items-center gap-1 px-1">
          {COLOR_PRESETS.map((hex) => (
            <button
              key={hex}
              type="button"
              onClick={() => editor.chain().focus().setColor(hex).run()}
              title={`Color ${hex}`}
              className="h-4 w-4 cursor-pointer rounded-full border border-slate-300 transition hover:scale-110"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>

        <span className="mx-1 h-4 w-px bg-slate-300" />

        <button
          type="button"
          onClick={() => editor.chain().focus().undo().run()}
          className={btnCls(false)}
          title="Undo"
        >
          ↶
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().redo().run()}
          className={btnCls(false)}
          title="Redo"
        >
          ↷
        </button>
        <button
          type="button"
          onClick={() =>
            editor.chain().focus().clearNodes().unsetAllMarks().run()
          }
          className={btnCls(false)}
          title="Clear Formatting"
        >
          Clear
        </button>
      </div>

      {/* Editor Body */}
      <EditorContent editor={editor} />
    </div>
  );
}
