import Link from "next/link";
import Nav from "../components/Nav";

const devices = [
  { slug: "device-1", name: "Quantum Energy Wellness Bed", tag: "Cellular energy", image: "/device-qewb-hero.webp" },
  { slug: "device-2", name: "Cognyva Bio-Energetic Helmet", tag: "Cognitive enhancement", image: "/cognyva-hero.webp" },
  { slug: "device-3", name: "Tesla Plasma Frequency Machine", tag: "PEMF & frequency", image: "/tesla-unit.jpg" },
  { slug: "device-4", name: "NeuroCatch Platform", tag: "Cognitive assessment", image: "/neurocatch-eeg.webp" },
  { slug: "device-5", name: "HydraSauna", tag: "Hydration therapy", image: "/hydrasauna-hero2.webp" },
  { slug: "device-6", name: "Hyperbaric Chamber", tag: "Oxygen therapy", image: "/hbot6-61.webp" },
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
      <main style={{ background: "var(--cream)" }}>

        {/* Page header */}
        <section style={{ paddingTop: 140, paddingBottom: 72, borderBottom: "1px solid var(--border)" }}>
          <div className="inner">
            <span className="section-label">Our technology</span>
            <h1 className="section-h" style={{ fontSize: "clamp(36px, 5vw, 60px)", maxWidth: 640, marginBottom: 20 }}>
              Ten devices. <em>One protocol.</em>
            </h1>
            <p className="section-p">
              Each device was chosen for a specific reason — not because it is popular, but because it does something your body cannot do on its own. Select a device to learn how it works and what it treats.
            </p>
          </div>
        </section>

        {/* Device grid */}
        <section style={{ padding: "72px 0 96px" }}>
          <div className="inner">
            <div className="device-grid">
              {devices.map((d, i) => (
                <Link key={d.slug} href={`/technology/${d.slug}`} className="device-card">
                  <div className="device-card-img" style={d.image ? { backgroundImage: `url(${d.image})`, backgroundSize: "cover", backgroundPosition: "center" } : {}}>
                    <span className="device-card-num">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="device-card-body">
                    <span className="device-card-tag">{d.tag}</span>
                    <div className="device-card-name">{d.name}</div>
                    <span className="device-card-arrow">Learn more →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

      </main>

      <style>{`
        .device-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 2px;
          background: var(--border);
          border: 1px solid var(--border);
          border-radius: var(--r-lg);
          overflow: hidden;
        }
        .device-card {
          display: flex;
          flex-direction: column;
          text-decoration: none;
          color: inherit;
          background: var(--cream);
          transition: background 0.18s;
        }
        .device-card:hover { background: var(--stone-bg); }
        .device-card:hover .device-card-arrow { color: var(--cyan); }
        .device-card-img {
          position: relative;
          aspect-ratio: 4 / 3;
          background: var(--stone-bg);
          display: flex;
          align-items: flex-end;
          padding: 16px 20px;
          overflow: hidden;
        }
        .device-card-num {
          font-family: var(--font-display);
          font-size: 64px;
          font-weight: 300;
          line-height: 1;
          color: rgba(26,25,23,0.08);
          position: absolute;
          bottom: 8px;
          right: 16px;
          user-select: none;
        }
        .device-card-body {
          padding: 20px 24px 24px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .device-card-tag {
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--fg-muted);
        }
        .device-card-name {
          font-family: var(--font-display);
          font-size: 22px;
          font-weight: 400;
          line-height: 1.2;
          color: var(--fg);
        }
        .device-card-arrow {
          font-size: 12px;
          font-weight: 400;
          color: var(--fg-muted);
          margin-top: 4px;
          transition: color 0.15s;
        }
        @media (max-width: 600px) {
          .device-grid { grid-template-columns: 1fr 1fr; }
        }
      `}</style>
    </>
  );
}
