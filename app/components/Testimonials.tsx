const testimonials = [
  {
    quote:
      "I had tried everything — PT, pills, rest. Three weeks of red light and cryo at Lifeline and my chronic knee pain is gone. This place is different.",
    name: "Marcus T.",
    role: "Marathon Runner",
    stars: 5,
  },
  {
    quote:
      "My sleep went from 4 hours a night to 7.5 within two weeks of PEMF and neurofeedback. I didn't believe it would work. I was wrong.",
    name: "Dr. Alicia R.",
    role: "Emergency Physician",
    stars: 5,
  },
  {
    quote:
      "ARX training is nothing like a regular gym. Twenty minutes twice a week and I'm stronger than I was at 25. The data doesn't lie.",
    name: "Derek M.",
    role: "Entrepreneur, 52",
    stars: 5,
  },
  {
    quote:
      "Post-surgery recovery that my orthopedic surgeon said would take 6 months took 10 weeks. The team here is world-class.",
    name: "Samantha K.",
    role: "Former College Athlete",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section
      id="results"
      className="section section-dark"
    >
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <p
            style={{
              textTransform: "uppercase",
              letterSpacing: "0.25em",
              fontSize: "0.78rem",
              fontWeight: 600,
              color: "var(--primary)",
              marginBottom: "0.75rem",
              fontFamily: "var(--font-body)",
            }}
          >
            Real Results
          </p>
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 48px)",
              fontWeight: 700,
              color: "var(--white)",
              fontFamily: "var(--font-display)",
            }}
          >
            People who stopped guessing
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {testimonials.map((t) => (
            <div
              key={t.name}
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 24,
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              {/* Stars */}
              <div style={{ display: "flex", gap: 3 }}>
                {Array.from({ length: t.stars }).map((_, i) => (
                  <span key={i} style={{ color: "var(--primary)", fontSize: "0.9rem" }}>★</span>
                ))}
              </div>

              {/* Quote */}
              <p
                style={{
                  color: "rgba(255,255,255,0.85)",
                  fontSize: "0.95rem",
                  lineHeight: 1.65,
                  margin: 0,
                  flex: 1,
                  fontStyle: "italic",
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "1rem" }}>
                <p
                  style={{
                    fontWeight: 700,
                    color: "var(--white)",
                    margin: "0 0 0.15rem",
                    fontFamily: "var(--font-display)",
                    fontSize: "0.95rem",
                  }}
                >
                  {t.name}
                </p>
                <p
                  style={{
                    color: "var(--primary)",
                    fontSize: "0.78rem",
                    margin: 0,
                    fontFamily: "var(--font-body)",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  {t.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
