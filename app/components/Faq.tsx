"use client";

import { useState } from "react";

const faqs = [
  { q: "What should I expect at my first visit?", a: "Your first visit starts with a free consultation and baseline measurements — HRV, body composition, and a short goals review. From there we build a protocol around what your data shows." },
  { q: "Is there any discomfort during treatment?", a: "Most modalities are gentle and non-invasive. Red light, PEMF and neurofeedback are completely relaxing; cryotherapy is cold for a few minutes, and our staff guides you through every second." },
  { q: "How long does a session last?", a: "Most sessions run 15–45 minutes depending on the modality. Combined protocols can be stacked into a single visit of about an hour." },
  { q: "Can anyone use these therapies?", a: "Most people can. If you are pregnant, have a pacemaker or implanted device, or a serious medical condition, check with your healthcare provider first and let us know at intake." },
  { q: "How many sessions will I need?", a: "Many clients feel a difference after one session. For lasting change — chronic pain, inflammation, sleep, performance — a series of 6–10 sessions is typical, and we track your numbers along the way." },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div style={{ borderTop: "1px solid var(--border)" }}>
      {faqs.map((f, i) => (
        <div key={f.q} style={{ borderBottom: "1px solid var(--border)" }}>
          <button className="faq-btn" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            {f.q}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={open === i ? "var(--cyan)" : "var(--fg-muted)"} strokeWidth="1.5" strokeLinecap="round" style={{ flexShrink: 0, transform: open === i ? "rotate(180deg)" : "none", transition: "transform 0.22s" }}>
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          {open === i && (
            <p style={{ fontSize: 14, fontWeight: 300, lineHeight: 1.8, color: "var(--fg-mid)", paddingBottom: 22 }}>{f.a}</p>
          )}
        </div>
      ))}
    </div>
  );
}
