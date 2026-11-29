import Image from "next/image";
import Nav from "./components/Nav";
import Faq from "./components/Faq";
import ContactForm from "./components/ContactForm";


const services = [
  { tag: "Flagship", name: "Red Light Therapy", desc: "Photobiomodulation that repairs cells, supports skin, and boosts mitochondrial energy." },
  { tag: "Recovery", name: "Cryotherapy", desc: "Three minutes of whole-body cold to cut inflammation and speed recovery." },
  { tag: "Infusion", name: "IV Therapy", desc: "Precision nutrient infusions delivered straight to the bloodstream." },
  { tag: "Cognitive", name: "Neurofeedback", desc: "Brain training for focus, sleep, and stress response with real-time feedback." },
  { tag: "Cellular", name: "PEMF Therapy", desc: "Pulsed electromagnetic fields that re-energize cells and ease pain." },
];

const pillars = [
  { title: "Measure First", desc: "Every protocol starts with your numbers — HRV, body composition, sleep, and labs — so nothing is guesswork." },
  { title: "Target the Root", desc: "We address inflammation, cellular energy, and nervous-system load instead of masking symptoms." },
  { title: "Stack the Modalities", desc: "Light, cold, sound, and electromagnetic therapies are combined into one session built for you." },
  { title: "Track the Outcome", desc: "Each visit is logged and trended, so you can see what is working and we adjust what isn't." },
];

const testimonials = [
  { text: "After three weeks of protocols my chronic back pain finally let me sleep through the night. Seeing the data kept me going.", name: "Marcus T.", role: "Entrepreneur" },
  { text: "Red light plus their HRV tracking showed me exactly what was working. My recovery time dropped by half in a month.", name: "Sarah K.", role: "Competitive Cyclist" },
  { text: "Neurofeedback was unlike anything I'd tried. Clearer thinking, better sleep — and before-and-after numbers to prove it.", name: "James R.", role: "Physician" },
];

function Star() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--cyan-hover)">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <section className="hero">
          <div className="hero-bg" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="hero-eyebrow">Human Performance Center</div>
            <h1>A sanctuary<br />for cellular<br />renewal.</h1>
            <p className="hero-sub">Science-backed, non-invasive therapies that restore the energy your body needs to heal itself — guided by real data.</p>
            <div className="hero-actions">
              <a href="#contact" className="btn-cyan">Book a session</a>
              <a href="#services" className="btn-outline">Explore services</a>
            </div>
            <div className="hero-proof">
              <div className="hero-proof-item">
                <span className="hero-proof-num">10K+</span>
                <span className="hero-proof-label">Sessions completed</span>
              </div>
              <div className="hero-proof-divider" />
              <div className="hero-proof-item">
                <span className="hero-proof-num">98%</span>
                <span className="hero-proof-label">Client satisfaction</span>
              </div>
              <div className="hero-proof-divider" />
              <div className="hero-proof-item">
                <span className="hero-proof-num">0</span>
                <span className="hero-proof-label">Invasive procedures</span>
              </div>
            </div>
          </div>
        </section>

<section className="cinema">
          <Image src="/bed-session.jpg" alt="Client resting during a recovery session" fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "center 20%" }} />
          <div className="cinema-overlay">
            <div className="cinema-text">
              <span className="section-label" style={{ color: "var(--cyan-hover)", marginBottom: 16 }}>The Experience</span>
              <h2 className="section-h" style={{ color: "#FAF8F4", fontStyle: "italic" }}>Rest, while your body does the work.</h2>
              <p style={{ fontSize: 15, fontWeight: 300, lineHeight: 1.72, color: "rgba(250,248,244,0.75)", marginBottom: 28 }}>
                Lie back as light, warmth, and gentle frequencies work together. Most people relax within minutes — and many feel the difference right after.
              </p>
              <a href="#contact" className="btn-text">Schedule your first session →</a>
            </div>
          </div>
        </section>

        <section id="science" style={{ background: "var(--stone-bg)", padding: "100px 0" }}>
          <div className="inner two-col">
            <div>
              <span className="section-label">The Science</span>
              <h2 className="section-h">Recovery starts where <em>energy</em> returns.</h2>
              <p className="section-p" style={{ marginBottom: 20 }}>
                Every cell needs energy to repair itself. When stress, aging, or injury drain it, inflammation rises and recovery stalls.
              </p>
              <p className="section-p">We measure where you are, target the root cause, and track the outcome — so your body&rsquo;s own intelligence can take over.</p>
            </div>
            <div className="line-grid stats">
              {[
                ["15+", "Science-backed modalities under one roof"],
                ["98%", "Client satisfaction across programs"],
                ["10K+", "Sessions completed and tracked"],
                ["0", "Invasive procedures. Zero downtime."],
              ].map(([n, l]) => (
                <div key={l} className="stat-cell">
                  <div className="stat-num">{n}</div>
                  <div className="stat-label">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" style={{ padding: "100px 0" }}>
          <div className="inner">
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <span className="section-label">Our Services</span>
              <h2 className="section-h" style={{ maxWidth: 600, margin: "0 auto" }}>
                A complete toolkit<br /><em>for every layer of healing.</em>
              </h2>
            </div>
            <div className="line-grid services">
              {services.map((s) => (
                <a key={s.name} href="#contact" className="svc" style={{ textDecoration: "none", color: "inherit" }}>
                  <span className="svc-tag">{s.tag}</span>
                  <div className="svc-name">{s.name}</div>
                  <p className="svc-desc">{s.desc}</p>
                  <span className="svc-link">Book this →</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section style={{ background: "var(--stone-bg)", padding: "100px 0" }}>
          <div className="inner">
            <span className="section-label">How It Works</span>
            <h2 className="section-h">Four steps. <em>One</em> lasting result.</h2>
            <div className="two-col" style={{ marginTop: 56, alignItems: "start" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                {pillars.map((p, i) => (
                  <div key={p.title} className="pillar">
                    <div className="pillar-num">0{i + 1}</div>
                    <div>
                      <div className="pillar-title">{p.title}</div>
                      <p className="pillar-desc">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Image src="/bed-room.jpg" alt="A calm Lifeline Wellness treatment room" width={800} height={1000} style={{ width: "100%", height: "auto", aspectRatio: "4/5", objectFit: "cover" }} />
            </div>
          </div>
        </section>

        <section id="results" style={{ background: "var(--charcoal)", padding: "100px 0" }}>
          <div className="inner">
            <span className="section-label" style={{ textAlign: "center", color: "var(--cyan-hover)" }}>Real Results</span>
            <h2 className="section-h" style={{ color: "#FAF8F4", fontStyle: "italic", textAlign: "center", marginBottom: 56 }}>Life-changing outcomes.</h2>
            <div className="line-grid testi">
              {testimonials.map((t) => (
                <div key={t.name} className="testi-cell">
                  <div style={{ display: "flex", gap: 4 }}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} />)}</div>
                  <p className="testi-text">&ldquo;{t.text}&rdquo;</p>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.08em", color: "rgba(250,248,244,0.7)" }}>{t.name}</div>
                    <div style={{ fontSize: 11, color: "rgba(250,248,244,0.35)" }}>{t.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" style={{ padding: "100px 0" }}>
          <div className="inner two-col" style={{ alignItems: "start" }}>
            <div>
              <span className="section-label">Common Questions</span>
              <h2 className="section-h">What to <em>expect.</em></h2>
              <p className="section-p" style={{ marginBottom: 36 }}>Everything you need to know before your first session.</p>
              <a href="#contact" className="btn-cyan">Book Free Consultation</a>
            </div>
            <Faq />
          </div>
        </section>

        <section id="contact" style={{ background: "var(--stone-bg)", padding: "100px 0", borderTop: "1px solid var(--border)" }}>
          <div className="inner two-col" style={{ alignItems: "start" }}>
            <div>
              <span className="section-label">Contact Us</span>
              <h2 className="section-h">Let&rsquo;s talk about <em>your health.</em></h2>
              <p className="section-p">Ready to feel the difference? Send us a note and we&rsquo;ll set up your free consultation.</p>
            </div>
            <div style={{ background: "var(--cream)", padding: "40px 36px" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 300, marginBottom: 24 }}>Schedule a free consultation</h3>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer style={{ background: "#100E0C", padding: "56px 0", fontSize: 13, color: "rgba(250,248,244,0.4)" }}>
        <div className="inner">
          <div className="footer-grid">
            <div>
              <Image src="/logo-bg.webp" alt="Lifeline Wellness" width={160} height={160} style={{ width: "auto", height: 72, marginBottom: 12 }} />
              <p style={{ fontWeight: 300, lineHeight: 1.65, maxWidth: 220 }}>Science-backed, non-invasive recovery and performance.</p>
            </div>
            {[
              ["Services", ["Red Light", "Cryotherapy", "IV Therapy", "Neurofeedback", "PEMF"]],
              ["Company", ["About", "Our Science", "Results", "FAQ"]],
              ["Visit", ["Book a Session", "Contact", "Gift Cards"]],
            ].map(([title, items]) => (
              <div key={title as string}>
                <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(250,248,244,0.6)", marginBottom: 16 }}>{title}</div>
                <ul className="footer-links">
                  {(items as string[]).map((i) => <li key={i}><a href="#">{i}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(250,248,244,0.07)", paddingTop: 24, fontSize: 11, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <span>© {new Date().getFullYear()} Lifeline Wellness. All rights reserved.</span>
            <span style={{ maxWidth: 520, color: "rgba(250,248,244,0.25)" }}>Content is for informational purposes only and is not medical advice. Consult your healthcare provider before starting any wellness program.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
