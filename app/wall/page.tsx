"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface MemoryEntry {
  id: string;
  name: string;
  relationship: string;
  memory: string;
  year: string;
  location: string;
  photo: string | null;
  submittedAt: string;
}

export default function WallPage() {
  const [memories, setMemories] = useState<MemoryEntry[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("memories");
    const entries: MemoryEntry[] = raw ? JSON.parse(raw) : [];
    entries.sort(
      (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );
    setMemories(entries);
    setLoaded(true);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-pink-100 px-6 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <Link href="/" className="text-rose-500 text-sm font-medium hover:underline">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-800 mt-4">Memory Wall</h1>
          <p className="text-gray-500 mt-2 text-lg">
            Every story shared, forever remembered.
          </p>
        </div>

        {/* Empty state */}
        {loaded && memories.length === 0 && (
          <div className="bg-white shadow-xl rounded-3xl p-12 text-center">
            <div className="text-5xl mb-4">📖</div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              No memories yet
            </h2>
            <p className="text-gray-400 mb-6">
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

        {/* Cards */}
        {memories.length > 0 && (
          <>
            <div className="grid gap-6 sm:grid-cols-2">
              {memories.map((m) => (
                <article
                  key={m.id}
                  className="bg-white shadow-lg rounded-3xl overflow-hidden flex flex-col hover:shadow-xl transition-shadow"
                >
                  {/* Photo */}
                  {m.photo && (
                    <div className="relative w-full h-52 shrink-0">
                      <Image
                        src={m.photo}
                        alt={`Photo from ${m.name}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div className="p-6 flex flex-col gap-3 flex-1">
                    {/* Quote */}
                    <p className="text-gray-700 text-base leading-7 italic flex-1">
                      &ldquo;{m.memory}&rdquo;
                    </p>

                    {/* Divider */}
                    <div className="border-t border-gray-100" />

                    {/* Meta */}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-gray-800">{m.name}</p>
                        <p className="text-sm text-rose-500">{m.relationship}</p>
                      </div>
                      <div className="text-right shrink-0">
                        {m.year && (
                          <p className="text-sm text-gray-500">{m.year}</p>
                        )}
                        {m.location && (
                          <p className="text-sm text-gray-400">{m.location}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center mt-10">
              <Link
                href="/share"
                className="inline-block rounded-2xl bg-rose-600 px-10 py-4 text-white text-lg font-semibold hover:bg-rose-700 transition"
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
