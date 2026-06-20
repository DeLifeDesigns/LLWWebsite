"use client";

import { collection, getDocs, orderBy, query } from "firebase/firestore";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";

const EMOTION_EMOJI: Record<string, string> = {
  Love: "❤️",
  Joy: "✨",
  Gratitude: "🙏",
  Laughter: "😄",
  Faith: "🕊️",
  Family: "👨‍👩‍👧‍👦",
  Adventure: "🌍",
  Wisdom: "🌿",
};

interface MediaMeta {
  type: "photo" | "video";
  storagePath: string;
  downloadUrl: string;
  fileName: string;
  size: number;
  duration?: number;
  createdAt: string;
}

interface MemoryDocument {
  id: string;
  name: string;
  relationship: string;
  story: string;
  emotion?: string;
  year?: string;
  location?: string;
  submittedAt: string;
  media: MediaMeta[];
}

function MemoryCard({ m }: { m: MemoryDocument }) {
  const photo = m.media.find((x) => x.type === "photo");
  const video = m.media.find((x) => x.type === "video");

  return (
    <article className="group bg-white rounded-[2rem] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 ease-out hover:-translate-y-1 flex flex-col">
      {/* Photo */}
      {photo ? (
        <div className="relative w-full h-56 shrink-0 overflow-hidden">
          <Image
            src={photo.downloadUrl}
            alt={`Photo from ${m.name}`}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
        </div>
      ) : (
        <div className="w-full h-20 bg-gradient-to-br from-rose-100 to-pink-100 shrink-0" />
      )}

      {/* Body */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        {/* Name + meta row */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[15px] font-semibold tracking-tight text-gray-900 leading-snug">{m.name}</p>
            <p className="text-[13px] text-rose-500 font-medium mt-0.5">{m.relationship}</p>
          </div>
          <div className="flex flex-col items-end gap-1 shrink-0">
            {m.emotion && (
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 border border-rose-100 px-2.5 py-0.5 text-[11px] font-medium text-rose-500">
                <span>{EMOTION_EMOJI[m.emotion]}</span>
                <span>{m.emotion}</span>
              </span>
            )}
            {m.year && <p className="text-[13px] font-medium text-gray-400">{m.year}</p>}
            {m.location && (
              <p className="text-[12px] text-gray-300 flex items-center gap-1">
                <span>📍</span>{m.location}
              </p>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-100" />

        {/* Story text */}
        <p className="text-[14px] text-gray-600 leading-[1.75] italic flex-1">
          &ldquo;{m.story}&rdquo;
        </p>

        {/* Video player */}
        {video && (
          <div className="mt-1">
            <div className="flex items-center gap-2 text-[11px] text-gray-400 mb-1.5">
              <span>🎬</span>
              <span className="font-medium">
                Video{video.duration ? ` · ${video.duration}s` : ""}
              </span>
            </div>
            <video
              controls
              playsInline
              src={video.downloadUrl}
              className="w-full rounded-xl bg-black"
              preload="none"
            />
          </div>
        )}
      </div>
    </article>
  );
}

export default function WallPage() {
  const [memories, setMemories] = useState<MemoryDocument[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const q = query(
          collection(db, "memories"),
          orderBy("submittedAt", "desc"),
        );
        const snapshot = await getDocs(q);
        setMemories(snapshot.docs.map((d) => d.data() as MemoryDocument));
      } catch (err) {
        console.error("Failed to load memories:", err);
        setError("Could not load memories. Please refresh the page.");
      } finally {
        setLoaded(true);
      }
    }
    load();
  }, []);

  return (
    <main className="min-h-screen bg-[#f5f5f7] px-5 py-14">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Link href="/" className="text-rose-500 text-sm font-medium hover:underline">← Back to Home</Link>
          <h1 className="text-[2.75rem] font-bold tracking-tight text-gray-900 mt-5 leading-tight">Memory Wall</h1>
          <p className="text-gray-400 mt-2 text-[17px]">Every story shared, forever remembered.</p>
          {loaded && memories.length > 0 && (
            <p className="text-[13px] text-gray-300 mt-1">
              {memories.length} {memories.length === 1 ? "memory" : "memories"}
            </p>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center text-red-700 text-sm mb-8">
            {error}
          </div>
        )}

        {/* Loading */}
        {!loaded && (
          <div className="text-center text-gray-400 text-sm py-16">Loading memories…</div>
        )}

        {/* Empty state */}
        {loaded && !error && memories.length === 0 && (
          <div className="bg-white rounded-[2rem] shadow-md p-16 text-center max-w-md mx-auto">
            <div className="text-5xl mb-5">📖</div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">No memories yet</h2>
            <p className="text-gray-400 text-sm mb-8">Be the first to share a special moment with Lyssa.</p>
            <Link href="/share"
              className="inline-block rounded-2xl bg-rose-600 px-8 py-3 text-white font-semibold hover:bg-rose-700 transition">
              ❤️ Share a Memory
            </Link>
          </div>
        )}

        {/* Masonry grid */}
        {memories.length > 0 && (
          <>
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {memories.map((m) => (
                <div key={m.id} className="break-inside-avoid">
                  <MemoryCard m={m} />
                </div>
              ))}
            </div>
            <div className="text-center mt-14">
              <Link href="/share"
                className="inline-block rounded-2xl bg-rose-600 px-10 py-4 text-white text-[15px] font-semibold hover:bg-rose-700 active:scale-95 transition">
                ❤️ Share Your Memory
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
