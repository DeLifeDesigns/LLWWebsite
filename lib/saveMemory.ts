import { doc, setDoc } from "firebase/firestore";
import { db } from "./firebase";
import type { MediaMeta } from "@/app/share/page";

export interface MemoryDocument {
  id: string;
  name: string;
  relationship: string;
  story: string;       // the written memory text
  emotion: string;
  year: string;
  location: string;
  submittedAt: string;
  media: MediaMeta[];
}

/**
 * Writes a memory document to Firestore under memories/{id}.
 * Media must already be uploaded to Firebase Storage before calling this.
 */
export async function saveMemory(entry: MemoryDocument): Promise<void> {
  const ref = doc(db, "memories", entry.id);
  await setDoc(ref, entry);
}
