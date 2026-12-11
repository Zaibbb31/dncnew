import { NextResponse } from "next/server";
import { arrayUnion, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { db } from "../../../lib/firebase";
import { verifyAuth } from "../../../lib/auth";

const ALLOWED_STATUSES = [
  "New",
  "Contacted",
  "Follow-up",
  "Converted",
  "Not Interested",
] as const;

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { error } = await verifyAuth(request);
  if (error) return error;

  try {
    const { id } = await context.params;
    const body = await request.json();
    const docRef = doc(db, "contacts", id);

    if (body?.action === "UPDATE_STATUS") {
      const status = String(body?.payload?.status ?? "");
      if (!ALLOWED_STATUSES.includes(status as (typeof ALLOWED_STATUSES)[number])) {
        return NextResponse.json({ error: "Invalid status" }, { status: 400 });
      }
      await updateDoc(docRef, { status });
      return NextResponse.json({ success: true });
    }

    if (body?.action === "ADD_HISTORY") {
      const text = String(body?.payload?.text ?? "").trim();
      if (!text) {
        return NextResponse.json(
          { error: "Note text is required" },
          { status: 400 }
        );
      }
      const entry = {
        id: crypto.randomUUID(),
        type: "Follow-up",
        text,
        createdAt: new Date().toISOString(),
      };
      await updateDoc(docRef, {
        history: arrayUnion(entry),
      });
      return NextResponse.json({ success: true, entry });
    }

    return NextResponse.json({ error: "Unsupported action" }, { status: 400 });
  } catch (err) {
    console.error("Update lead error:", err);
    return NextResponse.json(
      { error: "Failed to update lead" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { error } = await verifyAuth(request);
  if (error) return error;

  try {
    const { id } = await context.params;
    await deleteDoc(doc(db, "contacts", id));
    return NextResponse.json({ success: true, message: "Lead deleted" });
  } catch (err) {
    console.error("Delete lead error:", err);
    return NextResponse.json(
      { error: "Failed to delete lead" },
      { status: 500 }
    );
  }
}
