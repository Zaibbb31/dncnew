"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  ArrowLeft02Icon,
  ArrowUpRight01Icon,
  Cancel01Icon,
  Delete02Icon,
  Edit02Icon,
  ImageUploadIcon,
  Search01Icon,
} from "@hugeicons/core-free-icons";
import { db, storage } from "../../lib/firebase";
import { slugify } from "../../lib/seo-utils";
import { compressImageFile } from "../../lib/image-compress";
import { useAdminDialog } from "../AdminDialog";

const TipTapEditor = dynamic(() => import("../blogs/TipTapEditor"), {
  ssr: false,
});

interface AdminProjectRecord {
  id: string;
  num: string;
  slug: string;
  title: string;
  tag: string;
  tagline: string;
  description: string;
  timeline: string;
  client: string;
  websiteUrl: string;
  tags: string[];
  image: string;
  gallery: string[];
  overview: string[];
  highlightsTitle: string;
  highlights: string[];
  closingNote: string;
  content: string;
  status: "published" | "draft";
  created: number;
}

interface ProjectFormState {
  num: string;
  title: string;
  slug: string;
  tag: string;
  tagline: string;
  description: string;
  timeline: string;
  client: string;
  websiteUrl: string;
  tags: string[];
  image: string;
  gallery: string[];
  overviewText: string;
  highlightsTitle: string;
  highlights: string[];
  closingNote: string;
  content: string;
  status: "published" | "draft";
}

const PRIMARY_TAG_PRESETS = [
  "DIGITAL FLAGSHIP",
  "COMMERCE & UI",
  "BRAND & WEB",
  "HOSPITALITY WEB",
  "CUSTOM CODE",
  "DIGITAL STOREFRONT",
  "AGENCY & STRATEGY",
  "BRAND STORYTELLING",
  "SHOPIFY STORE",
];

const MULTI_TAG_PRESETS = [
  "WEB DESIGN",
  "BRANDING",
  "CUSTOM CODE",
  "ECOMMERCE",
  "SHOPIFY",
  "UI/UX",
  "NEXT.JS",
  "MOTION",
  "CONVERSION",
  "STRATEGY",
  "STORYTELLING",
  "SEO",
];

const EMPTY_FORM: ProjectFormState = {
  num: "01",
  title: "",
  slug: "",
  tag: "DIGITAL FLAGSHIP",
  tagline: "",
  description: "",
  timeline: "3 WEEK BUILD",
  client: "",
  websiteUrl: "",
  tags: ["WEB DESIGN", "CUSTOM CODE"],
  image: "",
  gallery: [],
  overviewText: "",
  highlightsTitle: "Project highlights",
  highlights: [""],
  closingNote: "",
  content: "",
  status: "published",
};

const PAGE_SIZE = 8;

export default function AdminProjectsPage() {
  const { confirm, prompt, notify } = useAdminDialog();
  const [projects, setProjects] = useState<AdminProjectRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [tagFilter, setTagFilter] = useState("all");
  const [page, setPage] = useState(1);

  const [mode, setMode] = useState<"list" | "create" | "edit">("list");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [customTagInput, setCustomTagInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingGalleryText, setUploadingGalleryText] = useState("");
  const [draftAvailable, setDraftAvailable] = useState(false);

  const coverInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const autosaveKey =
    mode === "edit" && editingId
      ? `dnc_autosave_project_${editingId}`
      : "dnc_autosave_project_new";

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "projects"), orderBy("created", "desc"));
      const snap = await getDocs(q);
      const list: AdminProjectRecord[] = snap.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          num: String(d.num ?? "01"),
          slug: String(d.slug ?? docSnap.id),
          title: String(d.title ?? "Untitled"),
          tag: String(d.tag ?? "DIGITAL FLAGSHIP"),
          tagline: String(d.tagline ?? ""),
          description: String(d.description ?? ""),
          timeline: String(d.timeline ?? "3 WEEK BUILD"),
          client: String(d.client ?? ""),
          websiteUrl: String(d.websiteUrl ?? ""),
          tags: Array.isArray(d.tags) ? d.tags.map(String) : [],
          image: String(d.image ?? "/hero.jpg"),
          gallery: Array.isArray(d.gallery) ? d.gallery.map(String) : [],
          overview: Array.isArray(d.overview) ? d.overview.map(String) : [],
          highlightsTitle: String(d.highlightsTitle ?? "Project highlights"),
          highlights: Array.isArray(d.highlights)
            ? d.highlights.map(String)
            : [],
          closingNote: String(d.closingNote ?? ""),
          content: String(d.content ?? ""),
          status: d.status === "draft" ? "draft" : "published",
          created: typeof d.created === "number" ? d.created : 0,
        };
      });
      setProjects(list);
    } catch (err) {
      console.error("Failed to load projects:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  useEffect(() => {
    if (mode === "list") return;
    if (!form.title && !form.description) return;
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(autosaveKey, JSON.stringify(form));
      } catch {
        // ignore
      }
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [form, mode, autosaveKey]);

  const openCreate = () => {
    const nextNum = String(projects.length + 1).padStart(2, "0");
    setEditingId(null);
    setSlugTouched(false);
    setForm({ ...EMPTY_FORM, num: nextNum });
    setDraftAvailable(
      Boolean(localStorage.getItem("dnc_autosave_project_new"))
    );
    setMode("create");
  };

  const openEdit = (project: AdminProjectRecord) => {
    setEditingId(project.id);
    setSlugTouched(true);
    setForm({
      num: project.num,
      title: project.title,
      slug: project.slug,
      tag: project.tag,
      tagline: project.tagline,
      description: project.description,
      timeline: project.timeline,
      client: project.client,
      websiteUrl: project.websiteUrl,
      tags: project.tags,
      image: project.image,
      gallery: project.gallery,
      overviewText: project.overview.join("\n\n"),
      highlightsTitle: project.highlightsTitle || "Project highlights",
      highlights: project.highlights.length > 0 ? project.highlights : [""],
      closingNote: project.closingNote,
      content: project.content,
      status: project.status,
    });
    setDraftAvailable(
      Boolean(localStorage.getItem(`dnc_autosave_project_${project.id}`))
    );
    setMode("edit");
  };

  const restoreDraft = () => {
    try {
      const saved = localStorage.getItem(autosaveKey);
      if (saved) {
        setForm(JSON.parse(saved));
        setDraftAvailable(false);
      }
    } catch {
      // ignore
    }
  };

  const handleCoverUpload = async (file: File) => {
    if (file.size > 15 * 1024 * 1024) {
      await notify({
        title: "File Too Large",
        message: "Cover image must be under 15MB.",
        tone: "error",
      });
      return;
    }
    setUploadingCover(true);
    try {
      const compressed = await compressImageFile(file, 1800, 0.85);
      const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const storageRef = ref(
        storage,
        `project-images/${Date.now()}_${cleanName}.jpg`
      );
      await uploadBytes(storageRef, compressed, { contentType: "image/jpeg" });
      const url = await getDownloadURL(storageRef);
      setForm((prev) => ({ ...prev, image: url }));
    } catch (err) {
      console.error("Project cover upload failed:", err);
      await notify({
        title: "Upload Failed",
        message: "Upload failed. Check Firebase Storage rules.",
        tone: "error",
      });
    } finally {
      setUploadingCover(false);
    }
  };

  const handleGalleryUpload = async (files: FileList) => {
    const arr = Array.from(files);
    if (arr.length === 0) return;

    const uploadedUrls: string[] = [];
    for (let i = 0; i < arr.length; i++) {
      const file = arr[i];
      setUploadingGalleryText(`Uploading ${i + 1} of ${arr.length}...`);
      try {
        const compressed = await compressImageFile(file, 1800, 0.85);
        const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const storageRef = ref(
          storage,
          `project-gallery/${Date.now()}_${i}_${cleanName}.jpg`
        );
        await uploadBytes(storageRef, compressed, {
          contentType: "image/jpeg",
        });
        const url = await getDownloadURL(storageRef);
        uploadedUrls.push(url);
      } catch (err) {
        console.error("Gallery upload error:", err);
      }
    }

    if (uploadedUrls.length > 0) {
      setForm((prev) => ({
        ...prev,
        gallery: [...prev.gallery, ...uploadedUrls],
      }));
    }
    setUploadingGalleryText("");
  };

  const handleAddGalleryUrl = async () => {
    const url = await prompt({
      title: "Add Gallery Image URL",
      message: "Paste an image URL or /public path to add to the Bento Gallery:",
      placeholder: "https://... or /projects%208/ouza.png",
      confirmLabel: "Add Image",
    });
    if (!url || !url.trim()) return;
    setForm((prev) => ({ ...prev, gallery: [...prev.gallery, url.trim()] }));
  };

  const toggleTag = (tag: string) => {
    const upper = tag.toUpperCase();
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.includes(upper)
        ? prev.tags.filter((t) => t !== upper)
        : [...prev.tags, upper],
    }));
  };

  const handleAddCustomTag = () => {
    const clean = customTagInput.trim().toUpperCase();
    if (!clean) return;
    if (!form.tags.includes(clean)) {
      setForm((prev) => ({ ...prev, tags: [...prev.tags, clean] }));
    }
    setCustomTagInput("");
  };

  const handleSave = async () => {
    if (!form.title.trim()) {
      await notify({
        title: "Missing Title",
        message: "Project title is required.",
        tone: "error",
      });
      return;
    }
    const finalSlug = slugify(form.slug || form.title);
    if (!finalSlug) {
      await notify({
        title: "Invalid Slug",
        message: "A valid URL slug is required.",
        tone: "error",
      });
      return;
    }

    setSaving(true);
    try {
      const collisionQ = query(
        collection(db, "projects"),
        where("slug", "==", finalSlug)
      );
      const collisionSnap = await getDocs(collisionQ);
      if (collisionSnap.docs.some((d) => d.id !== editingId)) {
        await notify({
          title: "Slug Already In Use",
          message: `Slug "${finalSlug}" is already used by another project.`,
          tone: "error",
        });
        setSaving(false);
        return;
      }

      const overview = form.overviewText
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);

      const highlights = form.highlights.map((h) => h.trim()).filter(Boolean);

      const payload = {
        num: form.num.trim() || "01",
        title: form.title.trim(),
        slug: finalSlug,
        tag: (form.tag.trim() || "DIGITAL FLAGSHIP").toUpperCase(),
        tagline: form.tagline.trim() || form.description.trim(),
        description: form.description.trim(),
        timeline: (form.timeline.trim() || "3 WEEK BUILD").toUpperCase(),
        client: form.client.trim(),
        websiteUrl: form.websiteUrl.trim(),
        tags: form.tags,
        image: form.image.trim() || "/hero.jpg",
        gallery: form.gallery,
        overview,
        highlightsTitle: form.highlightsTitle.trim() || "Project highlights",
        highlights,
        closingNote: form.closingNote.trim(),
        content: form.content,
        status: form.status,
        updatedAt: Date.now(),
      };

      if (mode === "edit" && editingId) {
        await updateDoc(doc(db, "projects", editingId), payload);
      } else {
        await addDoc(collection(db, "projects"), {
          ...payload,
          created: Date.now(),
        });
      }

      localStorage.removeItem(autosaveKey);
      setMode("list");
      setEditingId(null);
      await fetchProjects();
    } catch (err) {
      console.error("Save project failed:", err);
      await notify({
        title: "Save Failed",
        message: "Could not save project. Check Firestore rules.",
        tone: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (project: AdminProjectRecord) => {
    const ok = await confirm({
      title: "Delete Project",
      message: `Delete project "${project.title}" permanently? This action cannot be undone.`,
      confirmLabel: "Delete Project",
      destructive: true,
    });
    if (!ok) return;
    try {
      await deleteDoc(doc(db, "projects", project.id));
      setProjects((prev) => prev.filter((p) => p.id !== project.id));
    } catch (err) {
      console.error("Delete project failed:", err);
      await notify({
        title: "Delete Failed",
        message: "Could not delete project. Check Firestore permissions.",
        tone: "error",
      });
    }
  };

  const availableTags = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => {
      if (p.tag) set.add(p.tag);
    });
    return Array.from(set);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const qText = search.trim().toLowerCase();
    return projects.filter((p) => {
      if (tagFilter !== "all" && p.tag !== tagFilter) return false;
      if (qText) {
        const hay = [
          p.title,
          p.slug,
          p.tag,
          p.client,
          p.timeline,
          p.tags.join(" "),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(qText)) return false;
      }
      return true;
    });
  }, [projects, search, tagFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / PAGE_SIZE)
  );
  const paginated = filteredProjects.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const metrics = useMemo(
    () => ({
      total: projects.length,
      published: projects.filter((p) => p.status === "published").length,
      withGallery: projects.filter((p) => p.gallery.length > 0).length,
      withLiveUrl: projects.filter((p) => Boolean(p.websiteUrl)).length,
    }),
    [projects]
  );

  // Create / Edit View
  if (mode !== "list") {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMode("list")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 uppercase transition hover:border-slate-950 hover:text-slate-950"
            >
              <HugeiconsIcon icon={ArrowLeft02Icon} size={14} strokeWidth={2} />
              <span>Back to Projects</span>
            </button>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.14em] text-[#DC4A20] uppercase">
                {mode === "edit" ? "Edit Portfolio Work" : "New Portfolio Work"}
              </p>
              <h1 className="text-xl font-semibold tracking-[-0.02em] text-slate-950 uppercase">
                {form.title || "Untitled Project"}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {draftAvailable && (
              <button
                type="button"
                onClick={restoreDraft}
                className="cursor-pointer rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 uppercase hover:bg-amber-100"
              >
                Restore Draft
              </button>
            )}
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="cursor-pointer rounded-lg bg-[#DC4A20] px-5 py-2.5 text-xs font-semibold tracking-[0.06em] text-white uppercase transition hover:bg-[#C63F18] disabled:opacity-60"
            >
              {saving
                ? "Saving..."
                : mode === "edit"
                  ? "Update Project"
                  : "Publish Project"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Main Column */}
          <div className="space-y-6 lg:col-span-8">
            {/* Section 1: Identity */}
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                1 · Project Identity
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
                <div className="sm:col-span-1">
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Num
                  </label>
                  <input
                    type="text"
                    value={form.num}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, num: e.target.value }))
                    }
                    placeholder="01"
                    className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3 py-2.5 text-sm font-semibold text-slate-950 focus:border-[#DC4A20] focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => {
                      const nextTitle = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        title: nextTitle,
                        slug: slugTouched ? prev.slug : slugify(nextTitle),
                      }));
                    }}
                    placeholder="e.g. Ouza"
                    className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3.5 py-2.5 text-sm font-medium text-slate-950 focus:border-[#DC4A20] focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    URL Slug *
                  </label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setForm((prev) => ({
                        ...prev,
                        slug: slugify(e.target.value),
                      }));
                    }}
                    placeholder="ouza"
                    className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#DC4A20] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Primary Category Badge
                </label>
                <input
                  type="text"
                  value={form.tag}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, tag: e.target.value }))
                  }
                  placeholder="DIGITAL FLAGSHIP"
                  className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3.5 py-2.5 text-sm text-slate-950 uppercase focus:border-[#DC4A20] focus:bg-white focus:outline-none"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {PRIMARY_TAG_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, tag: preset }))
                      }
                      className={`cursor-pointer rounded-md px-2 py-1 text-[10px] font-semibold uppercase transition ${
                        form.tag === preset
                          ? "bg-[#DC4A20] text-white"
                          : "bg-[#F3F1EC] text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Hero Tagline (Displayed on Case Study Hero)
                </label>
                <input
                  type="text"
                  value={form.tagline}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, tagline: e.target.value }))
                  }
                  placeholder="A bold, story-driven brand flagship crafted for immediate recognition."
                  className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#DC4A20] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Card Summary Description (Displayed on /work grid)
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Bespoke web architecture and refined visual storytelling..."
                  className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#DC4A20] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Section 2: Case Study Narrative & Highlights */}
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                2 · Case Study Story &amp; Highlights
              </p>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Overview Paragraphs (separate paragraphs with a blank line)
                </label>
                <textarea
                  rows={4}
                  value={form.overviewText}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      overviewText: e.target.value,
                    }))
                  }
                  placeholder="First paragraph about the client challenge...&#10;&#10;Second paragraph about the solution..."
                  className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#DC4A20] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">
                    Highlights Bullet List
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        highlights: [...prev.highlights, ""],
                      }))
                    }
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#DC4A20] hover:underline"
                  >
                    <HugeiconsIcon icon={Add01Icon} size={13} />
                    <span>Add highlight</span>
                  </button>
                </div>
                <div className="space-y-2">
                  {form.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={item}
                        onChange={(e) => {
                          const next = [...form.highlights];
                          next[idx] = e.target.value;
                          setForm((prev) => ({ ...prev, highlights: next }));
                        }}
                        placeholder={`Highlight #${idx + 1}`}
                        className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3 py-2 text-sm text-slate-950 focus:border-[#DC4A20] focus:bg-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            highlights: prev.highlights.filter(
                              (_, i) => i !== idx
                            ),
                          }))
                        }
                        className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-red-500 hover:text-red-600"
                      >
                        <HugeiconsIcon icon={Cancel01Icon} size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Closing Callout Note
                </label>
                <input
                  type="text"
                  value={form.closingNote}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      closingNote: e.target.value,
                    }))
                  }
                  placeholder="Launched on schedule in a 3-week sprint..."
                  className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#DC4A20] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Section 3: Bento Gallery */}
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                  3 · Bento Gallery ({form.gallery.length} images)
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleAddGalleryUrl}
                    className="cursor-pointer rounded-lg border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-slate-700 uppercase hover:border-slate-950"
                  >
                    + Add URL
                  </button>
                  <button
                    type="button"
                    disabled={Boolean(uploadingGalleryText)}
                    onClick={() => galleryInputRef.current?.click()}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#141619] px-3 py-1.5 text-[11px] font-semibold text-white uppercase hover:bg-[#DC4A20] disabled:opacity-50"
                  >
                    <HugeiconsIcon icon={ImageUploadIcon} size={13} />
                    <span>
                      {uploadingGalleryText || "Upload Gallery Images"}
                    </span>
                  </button>
                  <input
                    ref={galleryInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files) handleGalleryUpload(e.target.files);
                      e.target.value = "";
                    }}
                  />
                </div>
              </div>

              {form.gallery.length === 0 ? (
                <p className="rounded-lg border border-dashed border-slate-200 p-6 text-center text-xs text-slate-400">
                  Upload 2–6 showcase screenshots to render a Bento Gallery on
                  the case study page.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {form.gallery.map((imgUrl, idx) => (
                    <div
                      key={`${imgUrl}-${idx}`}
                      className="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imgUrl}
                        alt={`Gallery ${idx + 1}`}
                        className="aspect-[16/10] w-full object-cover"
                      />
                      <span className="absolute top-2 left-2 rounded bg-[#141619]/80 px-2 py-0.5 text-[10px] font-semibold text-white">
                        #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            gallery: prev.gallery.filter((_, i) => i !== idx),
                          }))
                        }
                        className="absolute top-2 right-2 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md bg-red-600 text-white opacity-90 hover:opacity-100"
                      >
                        <HugeiconsIcon icon={Cancel01Icon} size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Section 4: Deep Case Study TipTap */}
            <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                4 · Deep Case Study Body (Optional Rich Text)
              </p>
              <TipTapEditor
                value={form.content}
                onChange={(html) =>
                  setForm((prev) => ({ ...prev, content: html }))
                }
                placeholder="Write an extended architecture or design breakdown (optional)..."
              />
            </div>
          </div>

          {/* Right Sidebar Column */}
          <div className="space-y-6 lg:col-span-4">
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                Deliverables &amp; Links
              </p>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      status:
                        e.target.value === "draft" ? "draft" : "published",
                    }))
                  }
                  className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-[#DC4A20] focus:outline-none"
                >
                  <option value="published">Published (Live on /work)</option>
                  <option value="draft">Draft (Hidden)</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Timeline
                </label>
                <input
                  type="text"
                  value={form.timeline}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, timeline: e.target.value }))
                  }
                  placeholder="3 WEEK BUILD"
                  className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3 py-2.5 text-sm text-slate-900 uppercase focus:border-[#DC4A20] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Client Name
                </label>
                <input
                  type="text"
                  value={form.client}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, client: e.target.value }))
                  }
                  placeholder="Client / Brand"
                  className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3 py-2.5 text-sm text-slate-900 focus:border-[#DC4A20] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Live Website URL
                </label>
                <input
                  type="url"
                  value={form.websiteUrl}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      websiteUrl: e.target.value,
                    }))
                  }
                  placeholder="https://example.com"
                  className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3 py-2.5 text-sm text-slate-900 focus:border-[#DC4A20] focus:outline-none"
                />
              </div>
            </div>

            {/* Main Cover Image */}
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                Main Cover Thumbnail
              </p>

              {form.image && (
                <div className="overflow-hidden rounded-xl border-4 border-[#141619] bg-[#141619]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={form.image}
                    alt="Project thumbnail"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              )}

              <button
                type="button"
                disabled={uploadingCover}
                onClick={() => coverInputRef.current?.click()}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-[#F9F8F6] px-4 py-3 text-xs font-semibold text-slate-700 uppercase transition hover:border-[#DC4A20] hover:text-[#DC4A20] disabled:opacity-50"
              >
                <HugeiconsIcon icon={ImageUploadIcon} size={15} />
                <span>
                  {uploadingCover ? "Uploading..." : "Upload Cover Image"}
                </span>
              </button>
              <input
                ref={coverInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleCoverUpload(file);
                  e.target.value = "";
                }}
              />

              <input
                type="text"
                value={form.image}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, image: e.target.value }))
                }
                placeholder="Or paste URL / /projects%208/ouza.png"
                className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3 py-2 text-xs text-slate-900 focus:border-[#DC4A20] focus:outline-none"
              />
            </div>

            {/* Skill / Service Tags */}
            <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                Capability Tags
              </p>
              <div className="flex flex-wrap gap-1.5">
                {MULTI_TAG_PRESETS.map((tag) => {
                  const active = form.tags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`cursor-pointer rounded-md border px-2 py-1 text-[10px] font-semibold uppercase transition ${
                        active
                          ? "border-[#DC4A20] bg-[#DC4A20] text-white"
                          : "border-slate-200 bg-[#F9F8F6] text-slate-600 hover:border-slate-400"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={customTagInput}
                  onChange={(e) => setCustomTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddCustomTag();
                    }
                  }}
                  placeholder="Custom tag..."
                  className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3 py-1.5 text-xs uppercase focus:border-[#DC4A20] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddCustomTag}
                  className="cursor-pointer rounded-lg bg-[#141619] px-3 py-1.5 text-[11px] font-semibold text-white uppercase hover:bg-[#DC4A20]"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // List View
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#DC4A20] uppercase">
            Studio Portfolio · Work CMS
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-slate-950 uppercase sm:text-3xl">
            Projects &amp; Case Studies
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#DC4A20] px-4 py-2 text-xs font-semibold tracking-[0.06em] text-white uppercase transition hover:bg-[#C63F18]"
          >
            <HugeiconsIcon icon={Add01Icon} size={14} strokeWidth={2.2} />
            <span>New Project</span>
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
            Total Projects
          </p>
          <p className="mt-2 text-3xl font-semibold text-slate-950">
            {metrics.total}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-[#143728] uppercase">
            Published
          </p>
          <p className="mt-2 text-3xl font-semibold text-[#143728]">
            {metrics.published}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-[#263BBF] uppercase">
            With Bento Gallery
          </p>
          <p className="mt-2 text-3xl font-semibold text-[#263BBF]">
            {metrics.withGallery}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-[#DC4A20] uppercase">
            Live Client Links
          </p>
          <p className="mt-2 text-3xl font-semibold text-[#DC4A20]">
            {metrics.withLiveUrl}
          </p>
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[240px] flex-1 max-w-md">
          <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400">
            <HugeiconsIcon icon={Search01Icon} size={15} strokeWidth={2} />
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search projects by title, slug, tag..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#DC4A20] focus:outline-none"
          />
        </div>

        <select
          aria-label="Filter by category"
          value={tagFilter}
          onChange={(e) => {
            setTagFilter(e.target.value);
            setPage(1);
          }}
          className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 uppercase focus:border-[#DC4A20] focus:outline-none"
        >
          <option value="all">All Categories</option>
          {availableTags.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white py-16">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-slate-200 border-t-[#DC4A20]" />
        </div>
      ) : paginated.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <p className="font-caveat text-2xl text-[#DC4A20]">empty portfolio</p>
          <p className="mt-1 text-sm font-medium text-slate-700">
            No projects in Firestore yet.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Click &quot;New Project&quot; to add your first case study.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-[#F9F8F6] text-[10px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                <tr>
                  <th className="px-4 py-3.5">Preview</th>
                  <th className="px-4 py-3.5">Project</th>
                  <th className="px-4 py-3.5">Category &amp; Tags</th>
                  <th className="px-4 py-3.5">Timeline</th>
                  <th className="px-4 py-3.5">Gallery</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginated.map((project) => (
                  <tr key={project.id} className="hover:bg-[#F9F8F6]/70">
                    <td className="px-4 py-3">
                      <div className="h-12 w-20 overflow-hidden rounded-lg border-2 border-[#141619] bg-[#141619]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={project.image || "/hero.jpg"}
                          alt={project.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold text-[#DC4A20]">
                          {project.num}
                        </span>
                        <p className="font-semibold text-slate-950">
                          {project.title}
                        </p>
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                        <span>/work/{project.slug}</span>
                        {project.websiteUrl && (
                          <a
                            href={project.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-[#263BBF] hover:underline"
                          >
                            <span>Live</span>
                            <HugeiconsIcon
                              icon={ArrowUpRight01Icon}
                              size={11}
                            />
                          </a>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex rounded bg-[#F3F1EC] px-2 py-0.5 text-[10px] font-semibold text-slate-700 uppercase">
                        {project.tag}
                      </span>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {project.tags.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-medium text-slate-400"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-xs font-medium text-slate-600">
                      {project.timeline}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600">
                      {project.gallery.length} imgs
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          href={`/work/${project.slug}`}
                          target="_blank"
                          title="View public case study"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#263BBF] transition hover:border-[#263BBF] hover:bg-[#263BBF] hover:text-white"
                        >
                          <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} />
                        </Link>
                        <button
                          type="button"
                          onClick={() => openEdit(project)}
                          title="Edit project"
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-slate-950 hover:bg-slate-950 hover:text-white"
                        >
                          <HugeiconsIcon icon={Edit02Icon} size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(project)}
                          title="Delete project"
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-red-600 transition hover:border-red-600 hover:bg-red-600 hover:text-white"
                        >
                          <HugeiconsIcon icon={Delete02Icon} size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-xs">
              <span className="text-slate-500">
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="cursor-pointer rounded-lg border border-slate-200 px-3 py-1 font-semibold disabled:opacity-40"
                >
                  Prev
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="cursor-pointer rounded-lg border border-slate-200 px-3 py-1 font-semibold disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
