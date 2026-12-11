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
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
} from "firebase/storage";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  ArrowLeft02Icon,
  ArrowUpRight01Icon,
  Delete02Icon,
  Edit02Icon,
  ImageUploadIcon,
  Search01Icon,
} from "@hugeicons/core-free-icons";
import { db, storage } from "../../lib/firebase";
import {
  calibrateMetaDescription,
  calibrateMetaTitle,
  estimateReadTime,
  formatDisplayDate,
  slugify,
} from "../../lib/seo-utils";
import { compressImageFile } from "../../lib/image-compress";
import type { BlogFaqItem, BlogReviewItem } from "../../lib/blogs-service";
import { useAdminDialog } from "../AdminDialog";

const TipTapEditor = dynamic(() => import("./TipTapEditor"), { ssr: false });

interface AdminBlogRecord {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
  image: string;
  content: string;
  metaTitle: string;
  metaDescription: string;
  status: "published" | "draft";
  created: number;
  faqsCount: number;
  reviewsCount: number;
}

interface BlogFormState {
  title: string;
  subtitle: string;
  slug: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
  status: "published" | "draft";
  excerpt: string;
  image: string;
  content: string;
  metaTitle: string;
  metaDescription: string;
  faqs: BlogFaqItem[];
  reviews: BlogReviewItem[];
}

const EMPTY_FORM: BlogFormState = {
  title: "",
  subtitle: "",
  slug: "",
  date: new Date().toISOString().slice(0, 10),
  readTime: "4 MIN READ",
  author: "DesignnCode Studio",
  category: "Studio Journal",
  status: "published",
  excerpt: "",
  image: "",
  content: "",
  metaTitle: "",
  metaDescription: "",
  faqs: [],
  reviews: [],
};

const PAGE_SIZE = 10;

export default function AdminBlogsPage() {
  const { confirm, notify } = useAdminDialog();
  const [blogs, setBlogs] = useState<AdminBlogRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  // Editor mode
  const [mode, setMode] = useState<"list" | "create" | "edit">("list");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [form, setForm] = useState<BlogFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [draftAvailable, setDraftAvailable] = useState(false);

  const coverInputRef = useRef<HTMLInputElement>(null);

  const autosaveKey =
    mode === "edit" && editingId
      ? `dnc_autosave_blog_${editingId}`
      : "dnc_autosave_blog_new";

  const fetchBlogs = useCallback(async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "blogs"), orderBy("created", "desc"));
      const snap = await getDocs(q);
      const list = await Promise.all(
        snap.docs.map(async (docSnap) => {
          const d = docSnap.data();
          const [faqsSnap, reviewsSnap] = await Promise.all([
            getDocs(collection(db, "blogs", docSnap.id, "faqs")),
            getDocs(collection(db, "blogs", docSnap.id, "reviews")),
          ]);
          return {
            id: docSnap.id,
            slug: String(d.slug ?? docSnap.id),
            title: String(d.title ?? "Untitled"),
            subtitle: String(d.subtitle ?? ""),
            excerpt: String(d.excerpt ?? ""),
            date: String(d.date ?? ""),
            readTime: String(d.readTime ?? "4 MIN READ"),
            author: String(d.author ?? "DesignnCode Studio"),
            category: String(d.category ?? "Studio Journal"),
            image: String(d.image ?? "/hero.jpg"),
            content: String(d.content ?? d.description ?? ""),
            metaTitle: String(d.metaTitle ?? ""),
            metaDescription: String(d.metaDescription ?? ""),
            status: d.status === "draft" ? "draft" : "published",
            created: typeof d.created === "number" ? d.created : 0,
            faqsCount: faqsSnap.size,
            reviewsCount: reviewsSnap.size,
          } satisfies AdminBlogRecord;
        })
      );
      setBlogs(list);
    } catch (err) {
      console.error("Failed to fetch blogs:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  // LocalStorage autosave (1s debounce) while in create/edit mode
  useEffect(() => {
    if (mode === "list") return;
    if (!form.title && !form.content) return;
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(autosaveKey, JSON.stringify(form));
      } catch {
        // ignore quota errors
      }
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [form, mode, autosaveKey]);

  const openCreate = () => {
    setEditingId(null);
    setSlugTouched(false);
    setForm({
      ...EMPTY_FORM,
      date: new Date().toISOString().slice(0, 10),
    });
    setDraftAvailable(Boolean(localStorage.getItem("dnc_autosave_blog_new")));
    setMode("create");
  };

  const openEdit = async (blog: AdminBlogRecord) => {
    setEditingId(blog.id);
    setSlugTouched(true);
    try {
      const [faqsSnap, reviewsSnap] = await Promise.all([
        getDocs(collection(db, "blogs", blog.id, "faqs")),
        getDocs(collection(db, "blogs", blog.id, "reviews")),
      ]);
      const faqs: BlogFaqItem[] = faqsSnap.docs.map((f) => ({
        question: String(f.data().question ?? ""),
        answer: String(f.data().answer ?? ""),
      }));
      const reviews: BlogReviewItem[] = reviewsSnap.docs.map((r) => ({
        name: String(r.data().name ?? ""),
        rating: Number(r.data().rating ?? 5),
        review: String(r.data().review ?? ""),
      }));

      setForm({
        title: blog.title,
        subtitle: blog.subtitle,
        slug: blog.slug,
        date: blog.date || new Date().toISOString().slice(0, 10),
        readTime: blog.readTime || "4 MIN READ",
        author: blog.author || "DesignnCode Studio",
        category: blog.category || "Studio Journal",
        status: blog.status,
        excerpt: blog.excerpt,
        image: blog.image,
        content: blog.content,
        metaTitle: blog.metaTitle,
        metaDescription: blog.metaDescription,
        faqs,
        reviews,
      });
      setDraftAvailable(
        Boolean(localStorage.getItem(`dnc_autosave_blog_${blog.id}`))
      );
      setMode("edit");
    } catch (err) {
      console.error("Failed to open blog for edit:", err);
      await notify({
        title: "Load Error",
        message: "Could not load blog details.",
        tone: "error",
      });
    }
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
    if (file.size > 10 * 1024 * 1024) {
      await notify({
        title: "File Too Large",
        message: "Cover image must be under 10MB.",
        tone: "error",
      });
      return;
    }
    setUploadingCover(true);
    try {
      const compressed = await compressImageFile(file, 1400, 0.8);
      const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const storagePath = `blog-images/${Date.now()}_${cleanName}.jpg`;
      const storageRef = ref(storage, storagePath);
      await uploadBytes(storageRef, compressed, { contentType: "image/jpeg" });
      const url = await getDownloadURL(storageRef);
      setForm((prev) => ({ ...prev, image: url }));
    } catch (err) {
      console.error("Cover upload failed:", err);
      await notify({
        title: "Upload Failed",
        message: "Failed to upload cover image. Check Firebase Storage rules.",
        tone: "error",
      });
    } finally {
      setUploadingCover(false);
    }
  };

  const handleSave = async () => {
    if (!form.title.trim()) {
      await notify({
        title: "Missing Title",
        message: "Please enter an article title before saving.",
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
      // Check slug collision
      const collisionQ = query(
        collection(db, "blogs"),
        where("slug", "==", finalSlug)
      );
      const collisionSnap = await getDocs(collisionQ);
      const hasCollision = collisionSnap.docs.some((d) => d.id !== editingId);
      if (hasCollision) {
        await notify({
          title: "Slug Already In Use",
          message: `Slug "${finalSlug}" is already used by another blog. Please choose a different slug.`,
          tone: "error",
        });
        setSaving(false);
        return;
      }

      const computedReadTime =
        form.readTime.trim() || estimateReadTime(form.content);
      const payload = {
        title: form.title.trim(),
        subtitle: form.subtitle.trim(),
        slug: finalSlug,
        date: form.date || new Date().toISOString().slice(0, 10),
        readTime: computedReadTime.toUpperCase(),
        author: form.author.trim() || "DesignnCode Studio",
        category: form.category.trim() || "Studio Journal",
        status: form.status,
        excerpt:
          form.excerpt.trim() ||
          calibrateMetaDescription(form.content || form.subtitle),
        image: form.image.trim() || "/hero.jpg",
        content: form.content,
        description: form.content,
        metaTitle: calibrateMetaTitle(form.metaTitle || form.title),
        metaDescription: calibrateMetaDescription(
          form.metaDescription || form.excerpt || form.content
        ),
        updatedAt: Date.now(),
      };

      let targetId = editingId;
      if (mode === "edit" && editingId) {
        await updateDoc(doc(db, "blogs", editingId), payload);
      } else {
        const added = await addDoc(collection(db, "blogs"), {
          ...payload,
          created: Date.now(),
        });
        targetId = added.id;
      }

      // Sync FAQs & Reviews subcollections
      if (targetId) {
        const existingFaqs = await getDocs(
          collection(db, "blogs", targetId, "faqs")
        );
        await Promise.all(existingFaqs.docs.map((d) => deleteDoc(d.ref)));
        for (const faq of form.faqs) {
          if (faq.question.trim() && faq.answer.trim()) {
            await addDoc(collection(db, "blogs", targetId, "faqs"), {
              question: faq.question.trim(),
              answer: faq.answer.trim(),
            });
          }
        }

        const existingReviews = await getDocs(
          collection(db, "blogs", targetId, "reviews")
        );
        await Promise.all(existingReviews.docs.map((d) => deleteDoc(d.ref)));
        for (const rev of form.reviews) {
          if (rev.name.trim() && rev.review.trim()) {
            await addDoc(collection(db, "blogs", targetId, "reviews"), {
              name: rev.name.trim(),
              rating: Math.min(5, Math.max(1, Number(rev.rating) || 5)),
              review: rev.review.trim(),
            });
          }
        }
      }

      localStorage.removeItem(autosaveKey);
      setMode("list");
      setEditingId(null);
      await fetchBlogs();
    } catch (err) {
      console.error("Failed to save blog:", err);
      await notify({
        title: "Save Failed",
        message: "Could not save blog. Please check your connection and Firestore permissions.",
        tone: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (blog: AdminBlogRecord) => {
    const ok = await confirm({
      title: "Delete Article",
      message: `Delete "${blog.title}" permanently? This will also remove its FAQs and reviews.`,
      confirmLabel: "Delete Article",
      destructive: true,
    });
    if (!ok) return;
    try {
      // Clean up inline images tracked in blog_images
      const imgUrls = Array.from(
        blog.content.matchAll(/<img[^>]+src="([^"]+)"/g)
      ).map((m) => m[1]);

      if (imgUrls.length > 0) {
        const imgSnap = await getDocs(collection(db, "blog_images"));
        for (const imgDoc of imgSnap.docs) {
          const data = imgDoc.data();
          if (imgUrls.includes(data.url)) {
            if (data.path) {
              await deleteObject(ref(storage, data.path)).catch(() => {});
            }
            await deleteDoc(imgDoc.ref).catch(() => {});
          }
        }
      }

      const [faqsSnap, reviewsSnap] = await Promise.all([
        getDocs(collection(db, "blogs", blog.id, "faqs")),
        getDocs(collection(db, "blogs", blog.id, "reviews")),
      ]);
      await Promise.all([
        ...faqsSnap.docs.map((d) => deleteDoc(d.ref)),
        ...reviewsSnap.docs.map((d) => deleteDoc(d.ref)),
      ]);
      await deleteDoc(doc(db, "blogs", blog.id));
      setBlogs((prev) => prev.filter((b) => b.id !== blog.id));
    } catch (err) {
      console.error("Delete blog failed:", err);
      await notify({
        title: "Delete Failed",
        message: "Could not delete this article. Check Firestore permissions.",
        tone: "error",
      });
    }
  };

  const filteredBlogs = useMemo(() => {
    const qText = search.trim().toLowerCase();
    if (!qText) return blogs;
    return blogs.filter((b) =>
      [b.title, b.subtitle, b.slug, b.author, b.category]
        .join(" ")
        .toLowerCase()
        .includes(qText)
    );
  }, [blogs, search]);

  const totalPages = Math.max(1, Math.ceil(filteredBlogs.length / PAGE_SIZE));
  const paginated = filteredBlogs.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const metrics = useMemo(
    () => ({
      total: blogs.length,
      published: blogs.filter((b) => b.status === "published").length,
      seoEnriched: blogs.filter(
        (b) => b.content.includes("<h2") || b.content.includes("<h3")
      ).length,
      withFaqs: blogs.filter((b) => b.faqsCount > 0).length,
    }),
    [blogs]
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
              <span>Back to Blogs</span>
            </button>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.14em] text-[#DC4A20] uppercase">
                {mode === "edit" ? "Edit Journal Entry" : "New Journal Entry"}
              </p>
              <h1 className="text-xl font-semibold tracking-[-0.02em] text-slate-950 uppercase">
                {form.title || "Untitled Article"}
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
                Restore Autosaved Draft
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
                  ? "Update Article"
                  : "Publish Article"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Main Column */}
          <div className="space-y-6 lg:col-span-8">
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                Editorial Details
              </p>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Article Title *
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
                  placeholder="e.g. WHY BRAVE BRANDS NEVER LOOK LIKE THEIR COMPETITORS"
                  className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-4 py-3 text-sm font-medium text-slate-950 focus:border-[#DC4A20] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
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
                    placeholder="beyond-templates"
                    className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#DC4A20] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Subtitle / Eyebrow
                  </label>
                  <input
                    type="text"
                    value={form.subtitle}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, subtitle: e.target.value }))
                    }
                    placeholder="Short editorial hook..."
                    className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#DC4A20] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Card Excerpt (2-line summary on /blogs)
                </label>
                <textarea
                  rows={2}
                  value={form.excerpt}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, excerpt: e.target.value }))
                  }
                  placeholder="Concise summary displayed on the blog listing card..."
                  className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3.5 py-2.5 text-sm text-slate-950 focus:border-[#DC4A20] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">
                    Article Content (Rich Text)
                  </label>
                  <span className="text-[11px] text-slate-400">
                    Est. {estimateReadTime(form.content)}
                  </span>
                </div>
                <TipTapEditor
                  value={form.content}
                  onChange={(html) =>
                    setForm((prev) => ({
                      ...prev,
                      content: html,
                      readTime: estimateReadTime(html),
                    }))
                  }
                />
              </div>
            </div>

            {/* Dynamic FAQs */}
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                    Article FAQs (Rendered as Accordion + FAQPage Schema)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      faqs: [...prev.faqs, { question: "", answer: "" }],
                    }))
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#141619] px-3 py-1.5 text-[11px] font-semibold text-white uppercase hover:bg-[#DC4A20]"
                >
                  <HugeiconsIcon icon={Add01Icon} size={13} />
                  <span>Add FAQ</span>
                </button>
              </div>

              {form.faqs.length === 0 ? (
                <p className="rounded-lg border border-dashed border-slate-200 p-4 text-xs text-slate-400">
                  No FAQs added yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {form.faqs.map((faq, idx) => (
                    <div
                      key={idx}
                      className="space-y-2 rounded-xl border border-slate-200 bg-[#F9F8F6] p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold text-slate-500 uppercase">
                          FAQ #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              faqs: prev.faqs.filter((_, i) => i !== idx),
                            }))
                          }
                          className="cursor-pointer text-xs font-semibold text-red-600 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                      <input
                        type="text"
                        value={faq.question}
                        onChange={(e) => {
                          const next = [...form.faqs];
                          next[idx] = { ...next[idx], question: e.target.value };
                          setForm((prev) => ({ ...prev, faqs: next }));
                        }}
                        placeholder="Question"
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-950 focus:border-[#DC4A20] focus:outline-none"
                      />
                      <textarea
                        rows={2}
                        value={faq.answer}
                        onChange={(e) => {
                          const next = [...form.faqs];
                          next[idx] = { ...next[idx], answer: e.target.value };
                          setForm((prev) => ({ ...prev, faqs: next }));
                        }}
                        placeholder="Answer"
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-950 focus:border-[#DC4A20] focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Dynamic Reviews */}
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                  Reader Reviews / Notes ({form.reviews.length})
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      reviews: [
                        ...prev.reviews,
                        { name: "", rating: 5, review: "" },
                      ],
                    }))
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#141619] px-3 py-1.5 text-[11px] font-semibold text-white uppercase hover:bg-[#DC4A20]"
                >
                  <HugeiconsIcon icon={Add01Icon} size={13} />
                  <span>Add Review</span>
                </button>
              </div>

              {form.reviews.length > 0 && (
                <div className="space-y-3">
                  {form.reviews.map((rev, idx) => (
                    <div
                      key={idx}
                      className="space-y-2 rounded-xl border border-slate-200 bg-[#F9F8F6] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={rev.name}
                          onChange={(e) => {
                            const next = [...form.reviews];
                            next[idx] = { ...next[idx], name: e.target.value };
                            setForm((prev) => ({ ...prev, reviews: next }));
                          }}
                          placeholder="Reviewer name"
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-950 focus:border-[#DC4A20] focus:outline-none"
                        />
                        <select
                          value={rev.rating}
                          onChange={(e) => {
                            const next = [...form.reviews];
                            next[idx] = {
                              ...next[idx],
                              rating: Number(e.target.value),
                            };
                            setForm((prev) => ({ ...prev, reviews: next }));
                          }}
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm"
                        >
                          {[5, 4, 3, 2, 1].map((n) => (
                            <option key={n} value={n}>
                              {n} ★
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              reviews: prev.reviews.filter((_, i) => i !== idx),
                            }))
                          }
                          className="cursor-pointer text-xs font-semibold text-red-600"
                        >
                          Remove
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={rev.review}
                        onChange={(e) => {
                          const next = [...form.reviews];
                          next[idx] = { ...next[idx], review: e.target.value };
                          setForm((prev) => ({ ...prev, reviews: next }));
                        }}
                        placeholder="Review comment"
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-950 focus:border-[#DC4A20] focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="space-y-6 lg:col-span-4">
            {/* Publishing Metadata */}
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                Publishing Settings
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
                  <option value="published">Published (Live on /blogs)</option>
                  <option value="draft">Draft (Hidden from public)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Date
                  </label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, date: e.target.value }))
                    }
                    className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3 py-2 text-xs text-slate-900 focus:border-[#DC4A20] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Read Time
                  </label>
                  <input
                    type="text"
                    value={form.readTime}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, readTime: e.target.value }))
                    }
                    placeholder="4 MIN READ"
                    className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3 py-2 text-xs text-slate-900 focus:border-[#DC4A20] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Author
                </label>
                <input
                  type="text"
                  value={form.author}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, author: e.target.value }))
                  }
                  className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3 py-2.5 text-sm text-slate-900 focus:border-[#DC4A20] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Category
                </label>
                <input
                  type="text"
                  value={form.category}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, category: e.target.value }))
                  }
                  placeholder="Design, Motion, Strategy..."
                  className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3 py-2.5 text-sm text-slate-900 focus:border-[#DC4A20] focus:outline-none"
                />
              </div>
            </div>

            {/* Cover Image */}
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                Cover Image
              </p>

              {form.image && (
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={form.image}
                    alt="Cover preview"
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
                  {uploadingCover
                    ? "Compressing & Uploading..."
                    : "Upload Cover to Storage"}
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
                placeholder="Or paste image URL / /hero.jpg"
                className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3 py-2 text-xs text-slate-900 focus:border-[#DC4A20] focus:outline-none"
              />
            </div>

            {/* SEO Meta */}
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                SEO Metadata
              </p>

              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <label className="font-semibold text-slate-700">
                    Meta Title
                  </label>
                  <span className="text-slate-400">
                    {form.metaTitle.length}/60
                  </span>
                </div>
                <input
                  type="text"
                  value={form.metaTitle}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, metaTitle: e.target.value }))
                  }
                  placeholder="Auto-calibrated from title if blank"
                  className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3 py-2 text-xs text-slate-900 focus:border-[#DC4A20] focus:outline-none"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <label className="font-semibold text-slate-700">
                    Meta Description
                  </label>
                  <span className="text-slate-400">
                    {form.metaDescription.length}/160
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={form.metaDescription}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      metaDescription: e.target.value,
                    }))
                  }
                  placeholder="Auto-calibrated from excerpt if blank"
                  className="w-full rounded-lg border border-slate-200 bg-[#F9F8F6] px-3 py-2 text-xs text-slate-900 focus:border-[#DC4A20] focus:outline-none"
                />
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
            Studio Journal · CMS
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-slate-950 uppercase sm:text-3xl">
            Blogs &amp; Editorial
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#DC4A20] px-4 py-2 text-xs font-semibold tracking-[0.06em] text-white uppercase transition hover:bg-[#C63F18]"
          >
            <HugeiconsIcon icon={Add01Icon} size={14} strokeWidth={2.2} />
            <span>New Blog Post</span>
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
            Total Blogs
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
            SEO Structured
          </p>
          <p className="mt-2 text-3xl font-semibold text-[#263BBF]">
            {metrics.seoEnriched}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-[#DC4A20] uppercase">
            With FAQs
          </p>
          <p className="mt-2 text-3xl font-semibold text-[#DC4A20]">
            {metrics.withFaqs}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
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
          placeholder="Search blogs by title, slug, or author..."
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#DC4A20] focus:outline-none"
        />
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white py-16">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-slate-200 border-t-[#DC4A20]" />
        </div>
      ) : paginated.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <p className="font-caveat text-2xl text-[#DC4A20]">empty journal</p>
          <p className="mt-1 text-sm font-medium text-slate-700">
            No blogs in Firestore yet.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Click &quot;New Blog Post&quot; to publish your first article.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-[#F9F8F6] text-[10px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                <tr>
                  <th className="px-4 py-3.5">Banner</th>
                  <th className="px-4 py-3.5">Article</th>
                  <th className="px-4 py-3.5">Slug / Live</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">FAQs / Reviews</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginated.map((blog) => (
                  <tr key={blog.id} className="hover:bg-[#F9F8F6]/70">
                    <td className="px-4 py-3">
                      <div className="h-12 w-20 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={blog.image || "/hero.jpg"}
                          alt={blog.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </td>
                    <td className="max-w-xs px-4 py-3">
                      <p className="line-clamp-1 font-semibold text-slate-950">
                        {blog.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {formatDisplayDate(blog.date)} · {blog.author} ·{" "}
                        {blog.readTime}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/blogs/${blog.slug}`}
                        target="_blank"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#263BBF] hover:underline"
                      >
                        <span>/blogs/{blog.slug}</span>
                        <HugeiconsIcon icon={ArrowUpRight01Icon} size={12} />
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase ${
                          blog.status === "published"
                            ? "border-[#143728]/30 bg-[#143728]/10 text-[#143728]"
                            : "border-amber-300 bg-amber-50 text-amber-800"
                        }`}
                      >
                        {blog.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600">
                      {blog.faqsCount} FAQs · {blog.reviewsCount} Reviews
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(blog)}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-slate-950 hover:bg-slate-950 hover:text-white"
                          title="Edit article"
                        >
                          <HugeiconsIcon icon={Edit02Icon} size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(blog)}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-red-600 transition hover:border-red-600 hover:bg-red-600 hover:text-white"
                          title="Delete article"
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
