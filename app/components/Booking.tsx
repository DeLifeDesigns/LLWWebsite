import Link from "next/link";

export default function Booking() {
  return (
    <section
      id="booking"
      style={{
        background: "var(--navy)",
        padding: "100px 0",
        textAlign: "center",
      }}
    >
      <div className="container">
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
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
            Get Started
          </p>
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 52px)",
              fontWeight: 800,
              color: "var(--white)",
              fontFamily: "var(--font-display)",
              marginBottom: "1.25rem",
              lineHeight: 1.1,
            }}
          >
            What is your body
            <br />
            <span style={{ color: "var(--primary)" }}>telling you?</span>
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.7)",
              fontSize: "1.05rem",
              lineHeight: 1.7,
              marginBottom: "2.5rem",
            }}
          >
            Take our free 2-minute quiz and get a personalized protocol
            recommendation from our clinical team.
          </p>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              href="#quiz"
              className="btn btn-primary"
              style={{ fontSize: "1rem", padding: "0.9rem 2.5rem" }}
            >
              Take the Free Quiz →
            </Link>
            <Link
              href="tel:+15550001234"
              className="btn btn-outline"
              style={{ fontSize: "1rem", padding: "0.9rem 2rem" }}
            >
              Call Us
            </Link>
          </div>

          {/* Trust signals */}
          <div
            style={{
              display: "flex",
              gap: "2rem",
              justifyContent: "center",
              marginTop: "3rem",
              flexWrap: "wrap",
            }}
          >
            {["No commitment required", "Free first consultation", "Results in as little as 2 weeks"].map(
              (item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    color: "rgba(255,255,255,0.65)",
                    fontSize: "0.85rem",
                  }}
                >
                  <span style={{ color: "var(--primary)", fontWeight: 700 }}>✓</span>
                  {item}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
