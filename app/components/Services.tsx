const services = [
  {
    icon: "❄️",
    title: "Cryotherapy",
    desc: "Whole-body cold exposure that reduces inflammation, accelerates recovery, and boosts energy in just 3 minutes.",
  },
  {
    icon: "🔴",
    title: "Red Light Therapy",
    desc: "NASA-developed photobiomodulation that repairs cells, improves skin, and enhances mitochondrial function.",
  },
  {
    icon: "💉",
    title: "IV Therapy",
    desc: "Precision nutrient infusions delivered directly to your bloodstream for immediate cellular impact.",
  },
  {
    icon: "🧠",
    title: "Neurofeedback",
    desc: "AI-powered brain training that optimizes focus, sleep, and stress response through real-time biofeedback.",
  },
  {
    icon: "🏋️",
    title: "ARX Adaptive Training",
    desc: "Computer-controlled resistance that adapts to your exact strength in real time — maximum results, minimum time.",
  },
  {
    icon: "🛌",
    title: "PEMF Therapy",
    desc: "Pulsed electromagnetic fields that re-energize cells, reduce pain, and improve circulation at the cellular level.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section" style={{ background: "var(--dark-bg-2)" }}>
      <style>{`
        .service-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(0,200,224,0.12);
          border-radius: 20px;
          padding: 2rem 1.75rem;
          transition: border-color 0.3s, transform 0.3s, background 0.3s;
        }
        .service-card:hover {
          border-color: rgba(0,200,224,0.4);
          background: rgba(0,200,224,0.06);
          transform: translateY(-4px);
        }
      `}</style>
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
            What We Offer
          </p>
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 48px)",
              fontWeight: 700,
              color: "var(--white)",
              fontFamily: "var(--font-display)",
              marginBottom: "1rem",
            }}
          >
            Tools your body{" "}
            <span style={{ color: "var(--primary)" }}>actually needs</span>
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.65)",
              maxWidth: 540,
              margin: "0 auto",
              fontSize: "1rem",
              lineHeight: 1.7,
            }}
          >
            Every modality at Lifeline Wellness is chosen for one reason: it
            works. No fads, no fluff — just science-backed protocols with
            measurable outcomes.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {services.map((s) => (
            <div key={s.title} className="service-card">
              <div style={{ fontSize: "2.25rem", marginBottom: "1rem" }}>{s.icon}</div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "1.2rem",
                  color: "var(--white)",
                  marginBottom: "0.6rem",
                }}
              >
                {s.title}
              </h3>
              <p
                style={{
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "0.9rem",
                  lineHeight: 1.65,
                  margin: 0,
                }}
              >
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
