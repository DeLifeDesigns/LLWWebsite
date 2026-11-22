import Link from "next/link";

export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: "var(--dark-bg-2)",
      }}
    >
      {/* Background gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(13,2,49,0.95) 0%, rgba(26,26,46,0.85) 50%, rgba(0,200,224,0.08) 100%)",
          zIndex: 1,
        }}
      />

      {/* Animated glow blobs */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          right: "10%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,200,224,0.12) 0%, transparent 70%)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "20%",
          left: "5%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(123,92,240,0.1) 0%, transparent 70%)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        className="container"
        style={{ position: "relative", zIndex: 2, paddingTop: 120, paddingBottom: 80 }}
      >
        <div style={{ maxWidth: 740 }}>
          <p
            style={{
              textTransform: "uppercase",
              letterSpacing: "0.25em",
              fontSize: "0.8rem",
              fontWeight: 600,
              color: "var(--primary)",
              marginBottom: "1.25rem",
              fontFamily: "var(--font-body)",
            }}
          >
            Science-Backed Recovery &amp; Performance
          </p>

          <h1
            style={{
              fontSize: "clamp(42px, 6vw, 76px)",
              fontWeight: 800,
              lineHeight: 1.08,
              color: "var(--white)",
              marginBottom: "1.5rem",
              fontFamily: "var(--font-display)",
            }}
          >
            You&rsquo;re not broken.
            <br />
            You&rsquo;re just using the{" "}
            <span style={{ color: "var(--primary)" }}>wrong tools.</span>
          </h1>

          <p
            style={{
              fontSize: "clamp(16px, 2vw, 20px)",
              color: "rgba(255,255,255,0.75)",
              lineHeight: 1.7,
              marginBottom: "2.5rem",
              maxWidth: 580,
            }}
          >
            Lifeline Wellness brings together red light therapy, cryotherapy,
            AI-powered training, and more — all driven by real data about your
            body — so you stop wasting time on things that don&rsquo;t work and
            start seeing results that actually last.
          </p>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
            <Link href="#booking" className="btn btn-primary" style={{ fontSize: "1rem", padding: "0.8rem 2rem" }}>
              Book a Session →
            </Link>
            <Link href="#services" className="btn btn-outline" style={{ fontSize: "1rem", padding: "0.8rem 2rem" }}>
              Explore Services
            </Link>
          </div>

          {/* Trust bar */}
          <div
            style={{
              display: "flex",
              gap: "2.5rem",
              marginTop: "3.5rem",
              flexWrap: "wrap",
            }}
          >
            {[
              { num: "10,000+", label: "Sessions Completed" },
              { num: "98%", label: "Client Satisfaction" },
              { num: "15+", label: "Modalities Available" },
            ].map((stat) => (
              <div key={stat.label}>
                <p
                  style={{
                    fontSize: "1.75rem",
                    fontWeight: 800,
                    color: "var(--primary)",
                    margin: 0,
                    fontFamily: "var(--font-display)",
                  }}
                >
                  {stat.num}
                </p>
                <p
                  style={{
                    fontSize: "0.8rem",
                    color: "rgba(255,255,255,0.6)",
                    margin: 0,
                    fontFamily: "var(--font-body)",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
