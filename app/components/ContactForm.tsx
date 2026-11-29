"use client";

import { useState } from "react";

export default function ContactForm() {
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    setSent(false);
    if (!String(data.get("fname") ?? "").trim()) return setError("Enter your first name.");
    if (!email.includes("@")) return setError("Enter a valid email address.");
    setError("");
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <form onSubmit={onSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 14 }}>
        <label><span className="form-label">First name</span><input className="form-input" name="fname" /></label>
        <label><span className="form-label">Last name</span><input className="form-input" name="lname" /></label>
      </div>
      <label><span className="form-label">Email</span><input className="form-input" type="email" name="email" /></label>
      <label><span className="form-label">Phone</span><input className="form-input" type="tel" name="phone" /></label>
      <label><span className="form-label">What brings you here?</span><textarea className="form-input" name="msg" rows={4} style={{ resize: "vertical" }} /></label>
      {error && <p style={{ fontSize: 13, color: "#8B2020" }}>{error}</p>}
      {sent && <p style={{ fontSize: 13, color: "var(--cyan)" }}>Thank you — we&rsquo;ll be in touch within 24 hours.</p>}
      <button type="submit" className="btn-cyan" style={{ border: "none", cursor: "pointer", marginTop: 8 }}>Send Message</button>
    </form>
  );
}
