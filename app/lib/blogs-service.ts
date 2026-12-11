import {
  collection,
  getDocs,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { db } from "./firebase";
import { BLOG_ARTICLES, type BlogArticle } from "./blogs";
import { formatDisplayDate } from "./seo-utils";

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogReviewItem {
  name: string;
  rating: number;
  review: string;
}

export interface FullBlogArticle extends BlogArticle {
  id?: string;
  subtitle?: string;
  author?: string;
  category?: string;
  content?: string;
  metaTitle?: string;
  metaDescription?: string;
  status?: "published" | "draft";
  created?: number;
  faqs?: BlogFaqItem[];
  reviews?: BlogReviewItem[];
}

function mapFirestoreBlog(docId: string, d: Record<string, unknown>): FullBlogArticle {
  const rawContent = String(d.content ?? d.description ?? "");
  const plainText = rawContent.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  const excerpt =
    String(d.excerpt ?? "").trim() ||
    String(d.subtitle ?? "").trim() ||
    (plainText.length > 180 ? `${plainText.slice(0, 177)}...` : plainText);

  return {
    id: docId,
    slug: String(d.slug ?? docId),
    date: formatDisplayDate(String(d.date ?? "")),
    readTime: String(d.readTime ?? "4 MIN READ").toUpperCase(),
    title: String(d.title ?? "UNTITLED"),
    subtitle: String(d.subtitle ?? ""),
    excerpt,
    image: String(d.image ?? "/hero.jpg"),
    imageClassName: d.imageClassName ? String(d.imageClassName) : "object-center",
    paragraphs: Array.isArray(d.paragraphs) ? d.paragraphs.map(String) : [],
    subheading: String(d.subheading ?? ""),
    closingParagraphs: Array.isArray(d.closingParagraphs)
      ? d.closingParagraphs.map(String)
      : [],
    content: rawContent,
    author: String(d.author ?? "DesignnCode Studio"),
    category: String(d.category ?? "Studio Journal"),
    metaTitle: d.metaTitle ? String(d.metaTitle) : undefined,
    metaDescription: d.metaDescription ? String(d.metaDescription) : undefined,
    status: d.status === "draft" ? "draft" : "published",
    created: typeof d.created === "number" ? d.created : 0,
  };
}

export async function fetchPublishedBlogs(): Promise<FullBlogArticle[]> {
  try {
    const q = query(collection(db, "blogs"), orderBy("created", "desc"));
    const snap = await getDocs(q);
    const firestoreBlogs: FullBlogArticle[] = [];
    const seenSlugs = new Set<string>();

    for (const docSnap of snap.docs) {
      const mapped = mapFirestoreBlog(
        docSnap.id,
        docSnap.data() as Record<string, unknown>
      );
      if (mapped.status === "draft") continue;
      if (!seenSlugs.has(mapped.slug)) {
        seenSlugs.add(mapped.slug);
        firestoreBlogs.push(mapped);
      }
    }

    const staticFallbacks: FullBlogArticle[] = BLOG_ARTICLES.filter(
      (b) => !seenSlugs.has(b.slug)
    );

    return [...firestoreBlogs, ...staticFallbacks];
  } catch (err) {
    console.warn("Firestore blogs fallback to static:", err);
    return BLOG_ARTICLES;
  }
}

export async function fetchBlogBySlug(
  slug: string
): Promise<FullBlogArticle | null> {
  try {
    const q = query(collection(db, "blogs"), where("slug", "==", slug));
    const snap = await getDocs(q);
    if (!snap.empty) {
      const docSnap = snap.docs[0];
      const mapped = mapFirestoreBlog(
        docSnap.id,
        docSnap.data() as Record<string, unknown>
      );

      const [faqsSnap, reviewsSnap] = await Promise.all([
        getDocs(collection(db, "blogs", docSnap.id, "faqs")),
        getDocs(collection(db, "blogs", docSnap.id, "reviews")),
      ]);

      mapped.faqs = faqsSnap.docs.map((f) => {
        const fd = f.data();
        return {
          question: String(fd.question ?? ""),
          answer: String(fd.answer ?? ""),
        };
      });

      mapped.reviews = reviewsSnap.docs.map((r) => {
        const rd = r.data();
        return {
          name: String(rd.name ?? ""),
          rating: Number(rd.rating ?? 5),
          review: String(rd.review ?? ""),
        };
      });

      return mapped;
    }
  } catch (err) {
    console.warn("Firestore blog detail fallback to static:", err);
  }

  const staticBlog = BLOG_ARTICLES.find((p) => p.slug === slug);
  return staticBlog ?? null;
}
