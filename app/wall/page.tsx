"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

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

interface VideoMeta {
  storageKey: string;
  filename: string;
  mimeType: string;
  durationSeconds: number;
  sizeBytes: number;
}

interface MemoryEntry {
  id: string;
  name: string;
  relationship: string;
  memory: string;
  year: string;
  location: string;
  emotion?: string;
  photo: string | null;
  audio?: string | null;
  videoMeta?: VideoMeta | null;
  submittedAt: string;
}

function MemoryCard({ m }: { m: MemoryEntry }) {
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const videoLoaded = useRef(false);

  useEffect(() => {
    if (m.videoMeta?.storageKey && !videoLoaded.current) {
      videoLoaded.current = true;
      // Load video bytes from localStorage; swap for Firebase Storage URL later
      const stored = localStorage.getItem(m.videoMeta.storageKey);
      if (stored) setVideoSrc(stored);
    }
  }, [m.videoMeta]);

  return (
    <article className="group bg-white rounded-[2rem] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 ease-out hover:-translate-y-1 flex flex-col">
      {/* Photo */}
      {m.photo ? (
        <div className="relative w-full h-56 shrink-0 overflow-hidden">
          <Image
            src={m.photo}
            alt={`Photo from ${m.name}`}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {/* Subtle scrim so text below doesn't clash */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
        </div>
      ) : (
        /* Placeholder when no photo */
        <div className="w-full h-20 bg-gradient-to-br from-rose-100 to-pink-100 shrink-0" />
      )}

      {/* Body */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        {/* Name + meta row */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[15px] font-semibold tracking-tight text-gray-900 leading-snug">
              {m.name}
            </p>
            <p className="text-[13px] text-rose-500 font-medium mt-0.5">
              {m.relationship}
            </p>
          </div>

          <div className="flex flex-col items-end gap-1 shrink-0">
            {m.emotion && (
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 border border-rose-100 px-2.5 py-0.5 text-[11px] font-medium text-rose-500">
                <span>{EMOTION_EMOJI[m.emotion]}</span>
                <span>{m.emotion}</span>
              </span>
            )}
            {m.year && (
              <p className="text-[13px] font-medium text-gray-400">{m.year}</p>
            )}
            {m.location && (
              <p className="text-[12px] text-gray-300 flex items-center gap-1">
                <span>📍</span>{m.location}
              </p>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-100" />

        {/* Memory text */}
        <p className="text-[14px] text-gray-600 leading-[1.75] italic flex-1">
          &ldquo;{m.memory}&rdquo;
        </p>

        {/* Audio player */}
        {m.audio && (
          <div className="mt-1">
            <div className="flex items-center gap-2 text-[11px] text-gray-400 mb-1.5">
              <span>🎙️</span>
              <span className="font-medium">Voice message</span>
            </div>
            <audio controls src={m.audio} className="w-full h-9" preload="none" />
          </div>
        )}

        {/* Video player */}
        {m.videoMeta && (
          <div className="mt-1">
            <div className="flex items-center gap-2 text-[11px] text-gray-400 mb-1.5">
              <span>🎬</span>
              <span className="font-medium">
                Video · {m.videoMeta.durationSeconds}s
              </span>
            </div>
            {videoSrc ? (
              <video
                controls
                playsInline
                src={videoSrc}
                className="w-full rounded-xl bg-black"
                preload="none"
              />
            ) : (
              <div className="w-full rounded-xl bg-gray-100 flex items-center justify-center py-6 text-gray-400 text-xs">
                Video loading…
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function WallPage() {
  const [memories, setMemories] = useState<MemoryEntry[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("memories");
    const entries: MemoryEntry[] = raw ? JSON.parse(raw) : [];
    entries.sort(
      (a, b) =>
        new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );
    setMemories(entries);
    setLoaded(true);
  }, []);

  return (
    <main className="min-h-screen bg-[#f5f5f7] px-5 py-14">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Link
            href="/"
            className="text-rose-500 text-sm font-medium hover:underline"
          >
            ← Back to Home
          </Link>
          <h1 className="text-[2.75rem] font-bold tracking-tight text-gray-900 mt-5 leading-tight">
            Memory Wall
          </h1>
          <p className="text-gray-400 mt-2 text-[17px]">
            Every story shared, forever remembered.
          </p>
          {loaded && memories.length > 0 && (
            <p className="text-[13px] text-gray-300 mt-1">
              {memories.length} {memories.length === 1 ? "memory" : "memories"}
            </p>
          )}
        </div>

        {/* Empty state */}
        {loaded && memories.length === 0 && (
          <div className="bg-white rounded-[2rem] shadow-md p-16 text-center max-w-md mx-auto">
            <div className="text-5xl mb-5">📖</div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              No memories yet
            </h2>
            <p className="text-gray-400 text-sm mb-8">
              Be the first to share a special moment with Lyssa.
            </p>
            <Link
              href="/share"
              className="inline-block rounded-2xl bg-rose-600 px-8 py-3 text-white font-semibold hover:bg-rose-700 transition"
            >
              ❤️ Share a Memory
            </Link>
          </div>
        )}

        {/* Masonry-style grid */}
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
              <Link
                href="/share"
                className="inline-block rounded-2xl bg-rose-600 px-10 py-4 text-white text-[15px] font-semibold hover:bg-rose-700 active:scale-95 transition"
              >
                ❤️ Share Your Memory
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
