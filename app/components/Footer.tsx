import Image from "next/image";
import Link from "next/link";

const footerLinks = {
  Services: ["Cryotherapy", "Red Light Therapy", "IV Therapy", "Neurofeedback", "ARX Training"],
  Company: ["About Us", "Our Science", "Careers", "Press", "Blog"],
  Support: ["Contact", "FAQ", "Locations", "Member Portal", "Gift Cards"],
  Legal: ["Privacy Policy", "Terms of Service", "Accessibility", "Cookie Policy"],
};

export default function Footer() {
  return (
    <footer>
      <style>{`
        .footer-link {
          color: rgba(255,255,255,0.65);
          font-size: 0.875rem;
          transition: color 0.2s;
          text-decoration: none;
        }
        .footer-link:hover { color: var(--primary); }
        .footer-social-link {
          color: rgba(255,255,255,0.45);
          font-size: 0.78rem;
          transition: color 0.2s;
        }
        .footer-social-link:hover { color: var(--primary); }
        .newsletter-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: center;
        }
        .footer-nav-grid {
          display: grid;
          grid-template-columns: 200px repeat(4, 1fr);
          gap: 2rem;
          margin-bottom: 3rem;
        }
        @media (max-width: 768px) {
          .newsletter-grid { grid-template-columns: 1fr !important; }
          .footer-nav-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .footer-nav-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Newsletter */}
      <div style={{ background: "var(--section-mid)", padding: "56px 0" }}>
        <div className="container">
          <div className="newsletter-grid">
            <div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  color: "var(--white)",
                  marginBottom: "0.5rem",
                }}
              >
                Stay ahead of the science
              </h3>
              <p style={{ color: "rgba(255,255,255,0.65)", margin: 0, fontSize: "0.95rem" }}>
                Weekly protocols, new research, and member-only offers.
              </p>
            </div>
            <form
              action="#"
              style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
            >
              <input
                type="email"
                placeholder="Enter your email"
                style={{
                  flex: 1,
                  minWidth: 220,
                  padding: "0.7rem 1.25rem",
                  borderRadius: "50px",
                  border: "1px solid rgba(255,255,255,0.2)",
                  background: "rgba(255,255,255,0.08)",
                  color: "#fff",
                  fontSize: "0.9rem",
                  outline: "none",
                }}
              />
              <button type="submit" className="btn btn-primary" style={{ flexShrink: 0 }}>
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ background: "var(--navy)", padding: "56px 0 24px" }}>
        <div className="container">
          <div className="footer-nav-grid">
            {/* Logo column */}
            <div>
              <Image
                src="/logo.png"
                alt="Lifeline Wellness"
                width={140}
                height={42}
                style={{ width: "auto", height: 42, objectFit: "contain", marginBottom: "1rem" }}
              />
              <p
                style={{
                  color: "rgba(255,255,255,0.55)",
                  fontSize: "0.82rem",
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                Science-backed recovery & performance for people who refuse to settle.
              </p>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4
                  style={{
                    fontSize: "0.78rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                    color: "var(--white)",
                    fontWeight: 700,
                    marginBottom: "1.25rem",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  {category}
                </h4>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {links.map((link) => (
                    <li key={link} style={{ marginBottom: "0.85rem" }}>
                      <Link href="#" className="footer-link">{link}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Copyright */}
          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.08)",
              paddingTop: "1.5rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.8rem", margin: 0 }}>
              © {new Date().getFullYear()} Lifeline Wellness. All rights reserved.
            </p>
            <div style={{ display: "flex", gap: "1.25rem" }}>
              {["Facebook", "Instagram", "X", "LinkedIn"].map((s) => (
                <Link key={s} href="#" className="footer-social-link">{s}</Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
