"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const links = [
  { label: "Home", href: "/" },
  { label: "The technology", href: "/technology" },
  { label: "Resources", href: "/resources" },
  { label: "Shop", href: "/shop" },
  { label: "Contact", href: "/contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav-root${scrolled ? " nav-scrolled" : ""}`}>
      <style>{`
        .nav-root {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          transition: background 0.25s, border-color 0.25s, backdrop-filter 0.25s;
        }
        .nav-scrolled {
          background: rgba(20, 18, 16, 0.92);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid rgba(255,255,255,0.07);
        }
        .nav-inner {
          max-width: 1200px; margin: 0 auto; padding: 0 32px;
          height: 72px; display: flex; align-items: center; justify-content: space-between;
        }
        .nav-links-row {
          display: flex; align-items: center; gap: 36px;
        }
        .nav-link {
          font-size: 13px; font-weight: 400; text-decoration: none;
          color: rgba(250,248,244,0.6); transition: color 0.15s;
          letter-spacing: 0;
        }
        .nav-link:hover { color: rgba(250,248,244,0.95); }
        .nav-cta {
          font-size: 13px; font-weight: 500; text-decoration: none;
          color: #fff; background: var(--cyan);
          padding: 9px 20px; border-radius: 6px;
          transition: background 0.15s, opacity 0.15s;
          letter-spacing: 0;
        }
        .nav-cta:hover { background: #0097ad; }
        .nav-menu-btn {
          display: none; background: none; border: none; cursor: pointer;
          color: rgba(250,248,244,0.7); padding: 4px;
        }
        @media (max-width: 768px) {
          .nav-links-row { display: none; }
          .nav-menu-btn { display: block; }
          .nav-mobile { display: flex !important; }
        }
        .nav-mobile {
          display: none; flex-direction: column; gap: 0;
          background: rgba(20,18,16,0.97); border-top: 1px solid rgba(255,255,255,0.07);
          padding: 16px 32px 24px;
        }
        .nav-mobile a {
          font-size: 15px; font-weight: 400; text-decoration: none;
          color: rgba(250,248,244,0.7); padding: 12px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          transition: color 0.15s;
        }
        .nav-mobile a:last-child { border-bottom: none; }
        .nav-mobile a:hover { color: rgba(250,248,244,0.95); }
      `}</style>

      <div className="nav-inner">
        <Link href="/" style={{ display: "flex", alignItems: "center" }}>
          <Image
            src="/logo-bg.webp"
            alt="Lifeline Wellness"
            width={200}
            height={200}
            style={{ width: "auto", height: 56 }}
            priority
          />
        </Link>

        <div className="nav-links-row">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
          ))}
        </div>

        <button
          className="nav-menu-btn"
          aria-label="Open menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {menuOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="nav-mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
          ))}
        </div>
      )}
    </header>
  );
}
