import { NextResponse } from "next/server";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../lib/firebase";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Silent honeypot check against spam bots
    if (body?.website_hp && String(body.website_hp).trim() !== "") {
      return NextResponse.json({ success: true, ignored: true });
    }

    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const phone = String(body?.phone ?? "").trim();
    const countryCode = String(body?.countryCode ?? "+91").trim() || "+91";
    const notes = String(body?.notes ?? "").trim();
    const source: "contact-page" | "navbar-modal" =
      body?.source === "navbar-modal" ? "navbar-modal" : "contact-page";

    const rawTopics = Array.isArray(body?.topics)
      ? body.topics.map((t: unknown) => String(t).trim()).filter(Boolean)
      : [];
    const topics =
      rawTopics.length > 0
        ? rawTopics
        : [source === "navbar-modal" ? "Quick Chat" : "New website"];

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (source === "contact-page" && !phone) {
      return NextResponse.json(
        { error: "Phone number is required." },
        { status: 400 }
      );
    }

    const docRef = await addDoc(collection(db, "contacts"), {
      name,
      email,
      phone,
      countryCode,
      topics,
      notes,
      source,
      status: "New",
      history: [],
      createdAt: serverTimestamp(),
    });

    return NextResponse.json({
      success: true,
      id: docRef.id,
    });
  } catch (error) {
    console.error("Contact submission error:", error);
    return NextResponse.json(
      { error: "Could not submit your inquiry. Please try again." },
      { status: 500 }
    );
  }
}
