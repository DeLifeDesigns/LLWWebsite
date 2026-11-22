const pillars = [
  {
    num: "01",
    title: "Measure First",
    desc: "Every protocol starts with biomarker testing. We don't guess what your body needs — we measure it. Blood panels, body composition, HRV, sleep quality, and more.",
    color: "var(--primary)",
  },
  {
    num: "02",
    title: "Target the Root",
    desc: "Instead of masking symptoms, we identify and address root causes — hormonal imbalances, nutrient deficiencies, cellular dysfunction, and chronic inflammation.",
    color: "var(--secondary)",
  },
  {
    num: "03",
    title: "Track the Outcome",
    desc: "Every session is logged. Every biomarker is trended. Your dashboard shows real progress so you always know what's working — and we adjust when it isn't.",
    color: "var(--primary)",
  },
];

export default function Science() {
  return (
    <section
      id="science"
      className="section"
      style={{
        background: "linear-gradient(180deg, var(--dark-bg-2) 0%, var(--navy) 100%)",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "5rem",
            alignItems: "center",
          }}
          className="science-grid"
        >
          {/* Left: copy */}
          <div>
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
              The Method
            </p>
            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 48px)",
                fontWeight: 700,
                color: "var(--white)",
                fontFamily: "var(--font-display)",
                marginBottom: "1.5rem",
              }}
            >
              Data drives every{" "}
              <span style={{ color: "var(--primary)" }}>decision</span>
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.65)",
                lineHeight: 1.75,
                marginBottom: "2rem",
                fontSize: "1rem",
              }}
            >
              Most wellness centers offer experiences. We offer outcomes. Our
              three-step protocol ensures every minute you spend here moves you
              measurably closer to your goal.
            </p>
          </div>

          {/* Right: pillars */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {pillars.map((p) => (
              <div
                key={p.num}
                style={{
                  display: "flex",
                  gap: "1.25rem",
                  alignItems: "flex-start",
                }}
              >
                <span
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 800,
                    color: p.color,
                    fontFamily: "var(--font-display)",
                    minWidth: 32,
                    paddingTop: 2,
                  }}
                >
                  {p.num}
                </span>
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: "1.1rem",
                      color: "var(--white)",
                      marginBottom: "0.4rem",
                    }}
                  >
                    {p.title}
                  </h3>
                  <p
                    style={{
                      color: "rgba(255,255,255,0.6)",
                      fontSize: "0.9rem",
                      lineHeight: 1.65,
                      margin: 0,
                    }}
                  >
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .science-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
