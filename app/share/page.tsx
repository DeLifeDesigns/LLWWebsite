"use client";

import { useState } from "react";
import Link from "next/link";

interface MemoryEntry {
  id: string;
  name: string;
  relationship: string;
  memory: string;
  year: string;
  location: string;
  submittedAt: string;
}

export default function SharePage() {
  const [form, setForm] = useState({
    name: "",
    relationship: "",
    memory: "",
    year: "",
    location: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const entry: MemoryEntry = {
      id: crypto.randomUUID(),
      ...form,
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

          {/* Year + Location side by side */}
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
