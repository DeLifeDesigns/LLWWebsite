import Link from "next/link";
import Nav from "../components/Nav";

const devices = [
  { slug: "device-1", name: "Quantum Energy Wellness Bed", tag: "Cellular Energy", image: "/device-qewb-hero.webp" },
  { slug: "device-2", name: "Cognyva Bio-Energetic Helmet", tag: "Cognitive Enhancement", image: "/cognyva-hero.webp" },
  { slug: "device-3", name: "Tesla Plasma Frequency Machine", tag: "PEMF & Frequency", image: "/tesla-unit.jpg" },
  { slug: "device-4", name: "NeuroCatch Platform", tag: "Cognitive Assessment", image: "/neurocatch-eeg.webp" },
  { slug: "device-5", name: "HydraSauna", tag: "Hydration Therapy", image: "/hydrasauna-hero2.webp" },
  { slug: "device-6", name: "Hyperbaric Chamber", tag: "Oxygen Therapy", image: "/hbot6-61.webp" },
  { slug: "device-7", name: "Fortius 420 EXP", tag: "Modular HBOT", image: "/d7-2.webp" },
  { slug: "device-8", name: "Quamvis 320", tag: "Portable HBOT", image: "/d8-hero.webp" },
  { slug: "device-9", name: "Respiro 270", tag: "Home HBOT", image: "/d9-78.webp" },
  { slug: "device-10", name: "Vitaeris 320", tag: "Flagship HBOT", image: "/v10-2.webp" },
];

export const metadata = {
  title: "The Technology | Lifeline Wellness",
  description: "Ten science-backed devices — each chosen for a specific reason, each doing something your body cannot do on its own.",
};

export default function TechnologyPage() {
  return (
    <>
      <Nav />
      <main className="tech-main">

        {/* Hero */}
        <section className="tech-hero">
          <div className="tech-hero-bg" />
          <div className="tech-hero-content">
            <p className="tech-hero-label">Lifeline Wellness</p>
            <h1 className="tech-hero-h">explore &amp; discover</h1>
          </div>
        </section>

        {/* Grid */}
        <section className="tech-grid-section">
          <p className="tech-suite-label">LIFELINE WELLNESS DEVICE SUITE</p>
          <div className="tech-grid">
            {devices.map((d) => (
              <Link key={d.slug} href={`/technology/${d.slug}`} className="tech-card">
                <div
                  className="tech-card-img"
                  style={d.image ? { backgroundImage: `url(${d.image})` } : {}}
                />
                <div className="tech-card-body">
                  <div className="tech-card-left">
                    <h2 className="tech-card-name">{d.name.toLowerCase()}</h2>
                    <span className="tech-card-tag">{d.tag.toUpperCase()}</span>
                  </div>
                  <span className="tech-card-arrow">→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

      </main>

      <style>{`
        .tech-main {
          background: #0A0908;
          min-height: 100vh;
        }

        /* Hero */
        .tech-hero {
          position: relative;
          height: 100vh;
          min-height: 560px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .tech-hero-bg {
          position: absolute;
          inset: 0;
          background: url('/bed-hero.jpg') center 30% / cover no-repeat;
          filter: brightness(0.35);
        }
        .tech-hero-content {
          position: relative;
          z-index: 1;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }
        .tech-hero-label {
          font-size: 11px;
          font-weight: 400;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(250,248,244,0.45);
        }
        .tech-hero-h {
          font-family: var(--font-display);
          font-size: clamp(48px, 8vw, 96px);
          font-weight: 300;
          font-style: italic;
          line-height: 1.0;
          color: #FAF8F4;
          letter-spacing: -0.01em;
        }

        /* Grid section */
        .tech-grid-section {
          padding: 80px 0 120px;
          max-width: 1200px;
          margin: 0 auto;
          padding-left: 32px;
          padding-right: 32px;
        }
        .tech-suite-label {
          font-size: 10px;
          font-weight: 400;
          letter-spacing: 0.18em;
          color: rgba(250,248,244,0.3);
          text-align: center;
          margin-bottom: 56px;
        }
        .tech-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3px;
        }
        .tech-card {
          display: flex;
          flex-direction: column;
          text-decoration: none;
          color: inherit;
          position: relative;
          overflow: hidden;
          background: #111009;
          cursor: pointer;
        }
        .tech-card-img {
          aspect-ratio: 4 / 3;
          background-size: cover;
          background-position: center;
          background-color: #1a1815;
          transition: transform 0.6s cubic-bezier(0.25, 0, 0, 1);
          filter: brightness(0.82);
        }
        .tech-card:hover .tech-card-img {
          transform: scale(1.04);
          filter: brightness(0.95);
        }
        .tech-card-body {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          padding: 20px 24px 24px;
          gap: 16px;
        }
        .tech-card-left {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .tech-card-name {
          font-family: var(--font-display);
          font-size: clamp(18px, 2.2vw, 26px);
          font-weight: 300;
          font-style: italic;
          line-height: 1.15;
          color: rgba(250,248,244,0.9);
          letter-spacing: -0.01em;
        }
        .tech-card-tag {
          font-size: 9px;
          font-weight: 400;
          letter-spacing: 0.16em;
          color: rgba(250,248,244,0.35);
        }
        .tech-card-arrow {
          font-size: 20px;
          color: rgba(250,248,244,0.25);
          transition: color 0.2s, transform 0.2s;
          flex-shrink: 0;
          line-height: 1;
        }
        .tech-card:hover .tech-card-arrow {
          color: var(--cyan-light);
          transform: translate(3px, -3px);
        }

        @media (max-width: 700px) {
          .tech-grid { grid-template-columns: 1fr; }
          .tech-grid-section { padding-left: 16px; padding-right: 16px; }
        }
      `}</style>
    </>
  );
}
