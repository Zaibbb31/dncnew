import {
  collection,
  getDocs,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { db } from "./firebase";
import { PROJECTS_DATA, type ProjectDetail } from "./projects";

export interface FullProjectDetail extends ProjectDetail {
  id?: string;
  client?: string;
  gallery?: string[];
  content?: string;
  status?: "published" | "draft";
  created?: number;
}

function mapFirestoreProject(
  docId: string,
  d: Record<string, unknown>
): FullProjectDetail {
  return {
    id: docId,
    num: String(d.num ?? "01"),
    slug: String(d.slug ?? docId),
    title: String(d.title ?? "Untitled Project"),
    tag: String(d.tag ?? "DIGITAL FLAGSHIP").toUpperCase(),
    tagline: String(d.tagline ?? ""),
    description: String(d.description ?? ""),
    timeline: String(d.timeline ?? "3 WEEK BUILD").toUpperCase(),
    websiteUrl: String(d.websiteUrl ?? ""),
    tags: Array.isArray(d.tags) ? d.tags.map((t) => String(t).toUpperCase()) : [],
    image: String(d.image ?? "/hero.jpg"),
    overview: Array.isArray(d.overview) ? d.overview.map(String) : [],
    highlightsTitle: String(d.highlightsTitle ?? "Project highlights"),
    highlights: Array.isArray(d.highlights) ? d.highlights.map(String) : [],
    closingNote: String(d.closingNote ?? ""),
    orbitOffset: Number(d.orbitOffset ?? 180),
    orbitRadius: Number(d.orbitRadius ?? 280),
    fromScale: Number(d.fromScale ?? 0.25),
    fromRotate: Number(d.fromRotate ?? 16),
    client: d.client ? String(d.client) : "",
    gallery: Array.isArray(d.gallery) ? d.gallery.map(String) : [],
    content: d.content ? String(d.content) : "",
    status: d.status === "draft" ? "draft" : "published",
    created: typeof d.created === "number" ? d.created : 0,
  };
}

export async function fetchPublishedProjects(): Promise<FullProjectDetail[]> {
  try {
    const q = query(collection(db, "projects"), orderBy("created", "desc"));
    const snap = await getDocs(q);
    const firestoreProjects: FullProjectDetail[] = [];
    const seenSlugs = new Set<string>();

    for (const docSnap of snap.docs) {
      const mapped = mapFirestoreProject(
        docSnap.id,
        docSnap.data() as Record<string, unknown>
      );
      if (mapped.status === "draft") continue;
      if (!seenSlugs.has(mapped.slug)) {
        seenSlugs.add(mapped.slug);
        firestoreProjects.push(mapped);
      }
    }

    const staticFallbacks: FullProjectDetail[] = PROJECTS_DATA.filter(
      (p) => !seenSlugs.has(p.slug)
    );

    return [...firestoreProjects, ...staticFallbacks];
  } catch (err) {
    console.warn("Firestore projects fallback to static:", err);
    return PROJECTS_DATA;
  }
}

export async function fetchProjectBySlug(
  slug: string
): Promise<FullProjectDetail | null> {
  try {
    const q = query(collection(db, "projects"), where("slug", "==", slug));
    const snap = await getDocs(q);
    if (!snap.empty) {
      const docSnap = snap.docs[0];
      return mapFirestoreProject(
        docSnap.id,
        docSnap.data() as Record<string, unknown>
      );
    }
  } catch (err) {
    console.warn("Firestore project detail fallback to static:", err);
  }

  const staticProject = PROJECTS_DATA.find((p) => p.slug === slug);
  return staticProject ?? null;
}
