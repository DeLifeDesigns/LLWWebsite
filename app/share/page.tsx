"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const EMOTIONS = [
  { label: "Love",       emoji: "❤️" },
  { label: "Joy",        emoji: "✨" },
  { label: "Gratitude",  emoji: "🙏" },
  { label: "Laughter",   emoji: "😄" },
  { label: "Faith",      emoji: "🕊️" },
  { label: "Family",     emoji: "👨‍👩‍👧‍👦" },
  { label: "Adventure",  emoji: "🌍" },
  { label: "Wisdom",     emoji: "🌿" },
] as const;

type Emotion = (typeof EMOTIONS)[number]["label"] | "";

const MAX_RECORD_SECONDS = 60;

interface MemoryEntry {
  id: string;
  name: string;
  relationship: string;
  memory: string;
  year: string;
  location: string;
  emotion: Emotion;
  photo: string | null;
  audio: string | null;
  submittedAt: string;
}

// ─── Voice Recorder ──────────────────────────────────────────────────────────

type RecordState = "idle" | "recording" | "preview";

function VoiceRecorder({ onAudio }: { onAudio: (dataUrl: string | null) => void }) {
  const [state, setState] = useState<RecordState>("idle");
  const [seconds, setSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const mediaRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Pick the best supported MIME type
  function pickMime() {
    const candidates = [
      "audio/webm;codecs=opus",
      "audio/webm",
      "audio/ogg;codecs=opus",
      "audio/ogg",
      "audio/mp4",
    ];
    return candidates.find((m) => MediaRecorder.isTypeSupported(m)) ?? "";
  }

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const finalise = useCallback((chunks: Blob[], mime: string) => {
    stopTimer();
    const blob = new Blob(chunks, { type: mime || "audio/webm" });
    const url = URL.createObjectURL(blob);
    setAudioUrl(url);
    setState("preview");

    // Convert to base64 for localStorage
    const reader = new FileReader();
    reader.onload = () => onAudio(reader.result as string);
    reader.readAsDataURL(blob);
  }, [stopTimer, onAudio]);

  async function startRecording() {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const mime = pickMime();
      const recorder = new MediaRecorder(stream, mime ? { mimeType: mime, audioBitsPerSecond: 32_000 } : undefined);
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        finalise(chunksRef.current, recorder.mimeType);
      };

      recorder.start(250); // collect chunks every 250 ms
      mediaRef.current = recorder;
      setState("recording");
      setSeconds(0);

      timerRef.current = setInterval(() => {
        setSeconds((s) => {
          if (s + 1 >= MAX_RECORD_SECONDS) {
            recorder.stop();
            return MAX_RECORD_SECONDS;
          }
          return s + 1;
        });
      }, 1000);
    } catch {
      setError("Microphone access was denied. Please allow microphone access and try again.");
    }
  }

  function stopRecording() {
    mediaRef.current?.stop();
  }

  function discard() {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
    setSeconds(0);
    setState("idle");
    onAudio(null);
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopTimer();
      streamRef.current?.getTracks().forEach((t) => t.stop());
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [stopTimer, audioUrl]);

  const pct = (seconds / MAX_RECORD_SECONDS) * 100;
  const fmt = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        Voice Message <span className="text-gray-400 font-normal">(optional · up to 60 s)</span>
      </label>

      {state === "idle" && (
        <button
          type="button"
          onClick={startRecording}
          className="flex items-center gap-2 rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 hover:border-rose-300 hover:bg-rose-50 transition w-full py-5 justify-center text-gray-500 hover:text-rose-500"
        >
          <span className="text-2xl">🎙️</span>
          <span className="text-sm font-medium">Tap to record</span>
        </button>
      )}

      {state === "recording" && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {/* Pulsing dot */}
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-600" />
              </span>
              <span className="text-sm font-semibold text-rose-700">Recording…</span>
            </div>
            <span className="text-sm font-mono text-rose-500">{fmt(seconds)} / 1:00</span>
          </div>
          {/* Progress bar */}
          <div className="h-1.5 rounded-full bg-rose-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-rose-500 transition-all duration-1000"
              style={{ width: `${pct}%` }}
            />
          </div>
          <button
            type="button"
            onClick={stopRecording}
            className="self-end rounded-xl bg-rose-600 text-white text-sm font-semibold px-5 py-2 hover:bg-rose-700 transition"
          >
            Stop
          </button>
        </div>
      )}

      {state === "preview" && audioUrl && (
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
            <span>🎙️</span>
            <span>Voice message · {fmt(seconds)}</span>
          </div>
          <audio controls src={audioUrl} className="w-full h-10" />
          <button
            type="button"
            onClick={discard}
            className="self-end text-xs text-gray-400 hover:text-red-500 transition"
          >
            Discard recording
          </button>
        </div>
      )}

      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function SharePage() {
  const [form, setForm] = useState({
    name: "",
    relationship: "",
    memory: "",
    year: "",
    location: "",
  });
  const [emotion, setEmotion] = useState<Emotion>("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [audio, setAudio] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [questions, setQuestions] = useState<string[]>([]);
  const [loadingQuestions, setLoadingQuestions] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const STORY_THRESHOLD = 80;
  const showStoryHelper = photo !== null && form.memory.trim().length < STORY_THRESHOLD;

  async function handleStoryHelper() {
    setLoadingQuestions(true);
    setQuestions([]);
    try {
      const res = await fetch("/api/story-helper", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guestName: form.name, relationship: form.relationship }),
      });
      const data = await res.json();
      if (data.questions) setQuestions(data.questions);
    } catch {
      setQuestions(["What was the occasion when this photo was taken?", "Who else was there with you and Lyssa?", "What do you remember most about that moment?", "Why does this memory mean so much to you?"]);
    } finally {
      setLoadingQuestions(false);
    }
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handlePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError(null);

    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new window.Image();
      img.onload = () => {
        const MAX_WIDTH = 900;
        const scale = img.width > MAX_WIDTH ? MAX_WIDTH / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d")!;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL("image/jpeg", 0.65);

        if (compressed.length > 3_500_000) {
          setPhotoError("This photo is too large. Please choose a smaller photo.");
          if (fileRef.current) fileRef.current.value = "";
          return;
        }

        setPhoto(compressed);
      };
      img.src = ev.target!.result as string;
    };
    reader.readAsDataURL(file);
  }

  function removePhoto() {
    setPhoto(null);
    setPhotoError(null);
    setQuestions([]);
    if (fileRef.current) fileRef.current.value = "";
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const entry: MemoryEntry = {
      id: crypto.randomUUID(),
      ...form,
      emotion,
      photo,
      audio,
      submittedAt: new Date().toISOString(),
    };

    const existing: MemoryEntry[] = JSON.parse(
      localStorage.getItem("memories") ?? "[]"
    );
    localStorage.setItem("memories", JSON.stringify([...existing, entry]));
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-pink-100 flex items-center justify-center px-6">
        <div className="max-w-lg w-full bg-white shadow-2xl rounded-3xl p-10 text-center">
          <div className="text-6xl mb-6">❤️</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Thank you, {form.name}!
          </h2>
          <p className="text-gray-500 text-lg mb-8">
            Your memory has been saved. Lyssa will treasure it forever.
          </p>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => {
                setForm({ name: "", relationship: "", memory: "", year: "", location: "" });
                setEmotion("");
                setPhoto(null);
                setAudio(null);
                setSubmitted(false);
              }}
              className="rounded-2xl bg-rose-600 py-3 text-white font-semibold hover:bg-rose-700 transition"
            >
              Share Another Memory
            </button>
            <Link
              href="/"
              className="rounded-2xl border-2 border-gray-300 py-3 text-gray-700 font-semibold hover:bg-gray-50 transition"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-pink-100 flex items-center justify-center px-6 py-12">
      <div className="max-w-xl w-full">
        <div className="text-center mb-8">
          <Link href="/" className="text-rose-500 text-sm font-medium hover:underline">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-800 mt-4">Share a Memory</h1>
          <p className="text-gray-500 mt-2 text-lg">
            Help us celebrate Lyssa&apos;s 80 incredible years.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-2xl rounded-3xl p-8 space-y-6"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="name">
              Your Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="e.g. Sarah Johnson"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 placeholder-gray-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition"
            />
          </div>

          {/* Relationship */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="relationship">
              Relationship to Lyssa <span className="text-rose-500">*</span>
            </label>
            <select
              id="relationship"
              name="relationship"
              required
              value={form.relationship}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition appearance-none"
            >
              <option value="" disabled>Select a relationship…</option>
              <option>Family</option>
              <option>Friend</option>
              <option>Neighbor</option>
              <option>Colleague</option>
              <option>Church / Faith Community</option>
              <option>Other</option>
            </select>
          </div>

          {/* Favorite Memory */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="memory">
              Favorite Memory <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="memory"
              name="memory"
              required
              rows={5}
              placeholder="Tell us about a special moment with Lyssa…"
              value={form.memory}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 placeholder-gray-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition resize-none"
            />
          </div>

          {/* AI Story Helper */}
          {showStoryHelper && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <div className="flex items-start gap-3">
                <span className="text-2xl shrink-0">✨</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-amber-900">
                    You uploaded a photo — need help telling its story?
                  </p>
                  <p className="text-xs text-amber-700 mt-0.5">
                    Let AI suggest a few questions to spark your memory.
                  </p>
                  {questions.length === 0 && (
                    <button
                      type="button"
                      onClick={handleStoryHelper}
                      disabled={loadingQuestions}
                      className="mt-3 inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-60 text-white text-sm font-semibold px-4 py-2 transition"
                    >
                      {loadingQuestions ? (
                        <>
                          <span className="animate-spin text-base">⟳</span>
                          Thinking…
                        </>
                      ) : (
                        "Help me tell this story ✨"
                      )}
                    </button>
                  )}
                  {questions.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {questions.map((q, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-amber-900">
                          <span className="text-amber-400 font-bold shrink-0">{i + 1}.</span>
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Emotion */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Emotion <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {EMOTIONS.map(({ label, emoji }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setEmotion(emotion === label ? "" : label)}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium border transition ${
                    emotion === label
                      ? "bg-rose-600 border-rose-600 text-white"
                      : "bg-gray-50 border-gray-200 text-gray-600 hover:border-rose-300 hover:bg-rose-50"
                  }`}
                >
                  <span>{emoji}</span>
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Year + Location */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="year">
                Approximate Year
              </label>
              <input
                id="year"
                name="year"
                type="number"
                min="1944"
                max={new Date().getFullYear()}
                placeholder="e.g. 1998"
                value={form.year}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 placeholder-gray-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="location">
                Location
              </label>
              <input
                id="location"
                name="location"
                type="text"
                placeholder="e.g. Chicago, IL"
                value={form.location}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 placeholder-gray-400 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition"
              />
            </div>
          </div>

          {/* Photo upload */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Photo <span className="text-gray-400 font-normal">(optional)</span>
            </label>

            {photo ? (
              <div className="relative rounded-2xl overflow-hidden border border-gray-200">
                <Image
                  src={photo}
                  alt="Preview"
                  width={600}
                  height={400}
                  className="w-full object-cover max-h-64"
                />
                <button
                  type="button"
                  onClick={removePhoto}
                  className="absolute top-2 right-2 bg-white/90 hover:bg-white text-gray-700 rounded-full w-8 h-8 flex items-center justify-center shadow text-lg leading-none transition"
                  aria-label="Remove photo"
                >
                  ×
                </button>
              </div>
            ) : (
              <label
                htmlFor="photo"
                className="flex flex-col items-center justify-center gap-2 w-full rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 py-8 cursor-pointer hover:border-rose-300 hover:bg-rose-50 transition"
              >
                <span className="text-3xl">📷</span>
                <span className="text-sm text-gray-500">Click to upload a photo</span>
                <span className="text-xs text-gray-400">JPG, PNG, WEBP — max ~4 MB</span>
                <input
                  id="photo"
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={handlePhoto}
                />
              </label>
            )}
            {photoError && (
              <p className="mt-2 text-sm text-red-500">{photoError}</p>
            )}
          </div>

          {/* Voice recording */}
          <VoiceRecorder onAudio={setAudio} />

          <button
            type="submit"
            className="w-full rounded-2xl bg-rose-600 py-4 text-white text-lg font-semibold hover:bg-rose-700 active:scale-95 transition"
          >
            ❤️ Submit Memory
          </button>
        </form>
      </div>
    </main>
  );
}
