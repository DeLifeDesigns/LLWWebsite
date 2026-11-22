"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const links = [
  { label: "Services", href: "#services" },
  { label: "Science", href: "#science" },
  { label: "Results", href: "#results" },
  { label: "Locations", href: "#locations" },
  { label: "About", href: "#about" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: scrolled ? "10px" : "20px",
        left: 0,
        width: "100%",
        zIndex: 100,
        transition: "top 0.3s ease-in-out",
        padding: "0 1.5rem",
      }}
    >
      <style>{`
        .nav-link {
          padding: 8px 14px;
          color: rgba(255,255,255,0.8);
          font-size: 0.9rem;
          font-weight: 500;
          font-family: var(--font-body);
          border-radius: 50px;
          transition: color 0.2s, background 0.2s;
          text-decoration: none;
        }
        .nav-link:hover {
          color: #fff;
          background: rgba(255,255,255,0.08);
        }
        .mobile-link {
          display: block;
          padding: 0.75rem 0;
          color: rgba(255,255,255,0.85);
          border-bottom: 1px solid rgba(255,255,255,0.08);
          font-family: var(--font-body);
          text-decoration: none;
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>

      <div
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          background: "var(--navy)",
          borderRadius: "50px",
          padding: "11px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backdropFilter: scrolled ? "blur(3px)" : "none",
          boxShadow: scrolled ? "0 4px 32px rgba(0,0,0,0.4)" : "none",
          transition: "all 0.3s ease-in-out",
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", zIndex: 2 }}>
          <Image
            src="/logo.png"
            alt="Lifeline Wellness"
            width={160}
            height={48}
            style={{ width: "auto", height: 44, objectFit: "contain" }}
            priority
          />
        </Link>

        {/* Desktop nav links */}
        <nav
          style={{ display: "flex", gap: "0.25rem", margin: 0, padding: 0 }}
          className="desktop-nav"
          aria-label="Main navigation"
        >
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="nav-link">
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA + hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <Link href="#booking" className="btn btn-primary" style={{ fontSize: "0.875rem", padding: "0.5rem 1.25rem" }}>
            Book Now
          </Link>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            className="hamburger"
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: "#fff",
              display: "none",
              flexDirection: "column",
              gap: 5,
              padding: 4,
            }}
          >
            <span style={{ display: "block", width: 24, height: 2, background: "#fff", borderRadius: 2 }} />
            <span style={{ display: "block", width: 24, height: 2, background: "#fff", borderRadius: 2 }} />
            <span style={{ display: "block", width: 24, height: 2, background: "#fff", borderRadius: 2 }} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            maxWidth: 1240,
            margin: "8px auto 0",
            background: "var(--navy)",
            borderRadius: 20,
            padding: "1rem 1.5rem",
          }}
        >
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="mobile-link" onClick={() => setMenuOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link href="#booking" className="btn btn-primary" style={{ marginTop: "1rem", width: "100%", justifyContent: "center" }}>
            Book Now
          </Link>
        </div>
      )}
    </header>
  );
}
