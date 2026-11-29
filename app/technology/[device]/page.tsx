import Nav from "../../components/Nav";
import Image from "next/image";
import Link from "next/link";

const deviceData: Record<string, {
  name: string;
  tag: string;
  headline: string;
  intro: string;
  howItWorks: string;
  science: string;
  benefits: string[];
  sessionLength: string;
  images: string[];
}> = {
  "device-2": {
    name: "Cognyva Bio-Energetic Helmet",
    tag: "Cognitive enhancement",
    headline: "Train your brain without drugs or downtime.",
    intro: "The Cognyva Bio-Energetic Helmet combines low-frequency bioenergy fields with an integrated Meta Quest VR platform to support cognitive homeostasis, sharpen mental clarity, and restore neurological balance — naturally, non-invasively, and in a single seated session.",
    howItWorks: "Cognyva uses Zero Point quantum etheric field technology to generate a low-frequency energy field around the user's head. This field interacts with neural pathways — enhancing cognitive clarity, reducing mental inflammation, and synchronizing brainwave activity. VR visuals, spatial audio, and haptic feedback are layered on top to create an immersive experience that deepens the effect. Each session uses personalized color and frequency immersion: specific light frequencies paired with matching tones to restore emotional and physical balance.",
    science: "The system elevates brain voltage to sharpen focus and accelerate cognitive processing, while reducing neuroinflammation. It has shown potential benefit for patients with dementia, traumatic brain injuries, PTSD, learning disabilities, and developmental challenges. Three configurations are available — a portable Home Unit, a seated Immersion Chamber, and a full Clinical system with reclining chair, haptic pad, and an overhead winch mount.",
    benefits: [
      "Enhances mental clarity and focus for peak performance",
      "Supports cognitive function and memory retention",
      "Helps combat mental fatigue and brain fog",
      "Promotes relaxation while maintaining alertness",
      "Reduces stress and improves emotional resilience",
      "Boosts neurological communication for sharper thinking",
      "Supports long-term brain health and neuroprotection",
      "Aids in better sleep quality and natural restoration",
    ],
    sessionLength: "20–45 min",
    images: ["/cognyva-hero.webp", "/cognyva-inuse.webp", "/cognyva-clinical.webp", "/cognyva-dark.png"],
  },
  "device-9": {
    name: "Respiro 270",
    tag: "Home HBOT",
    headline: "Clinical results. At home.",
    intro: "The Respiro 270 is OxyHealth's compact portable hyperbaric chamber, engineered for those who want FDA-cleared mild hyperbaric oxygen therapy without leaving home. Operating at 1.3 ATA with a 27\" diameter and 88\" of interior length, it delivers the same therapeutic oxygen pressure as a clinic system — built in the USA under an ISO 13485 certified quality system, backed by a 5-year warranty.",
    howItWorks: "The Respiro 270 inflates to 1.3 ATA (4 psi), dissolving oxygen directly into blood plasma for delivery throughout the body. A patented 2-zipper seal assembly and tamper-resistant dual redundant pressure regulators ensure consistent, safe pressurization. Three large viewing windows provide natural light and visibility during the session. Its rigid internal frame maintains the chamber's shape even when deflated, making setup and storage simple. Each system includes the CleanAir Compressor — a double-headed, oil-less 1/4 hp unit with inline HEPA filtration to 0.01 microns.",
    science: "At 1.3 ATA, hyperbaric oxygen therapy exponentially increases the oxygen dissolved in blood plasma, reaching tissues that cannot be accessed by red blood cells alone under normal atmospheric pressure. This drives down inflammation, supports tissue repair, and promotes overall cellular recovery. The Respiro 270 is FDA 510(k)-cleared, built with a 44 oz. urethane-coated polyester bladder, and manufactured with nontoxic medical-grade components.",
    benefits: [
      "FDA 510(k)-cleared for home use — built in the USA",
      "1.3 ATA oxygen therapy without leaving home",
      "Rigid internal frame keeps shape when deflated — easy to store",
      "Three large viewing windows for light and visibility",
      "Patented 2-zipper seal with tamper-resistant redundant regulators",
      "Includes CleanAir Compressor with HEPA filtration to 0.01 microns",
      "Carrying bag included — portable enough to travel with",
    ],
    sessionLength: "60–90 min",
    images: ["/d9-78.webp", "/d9-79.webp", "/d9-80.webp", "/d9-81.webp"],
  },
  "device-8": {
    name: "Quamvis 320",
    tag: "Portable HBOT",
    headline: "Professional-grade oxygen therapy. Anywhere.",
    intro: "The Quamvis 320 is OxyHealth's most durable portable hyperbaric chamber, built for high-volume professional use. With a spacious 32\" interior, innovative external steel frame, and OxyHealth's SafeSet buckling system, it delivers FDA 510(k)-cleared hyperbaric oxygen therapy at 1.3 ATA — trusted by wellness clinics and physicians worldwide.",
    howItWorks: "The Quamvis 320 inflates to create a pressurized environment at 1.3 ATA (4 psi), allowing oxygen to dissolve directly into blood plasma and reach tissues that normal circulation cannot access. Its rigid external steel frame supports patient comfort during entry and exit, while dual pressure control valves, a strategically angled air-in port, and tamper-resistant redundant pressure regulators maintain safe, consistent airflow throughout the session. An organic cotton contoured mattress and 100\" of interior length make it comfortable for extended use.",
    science: "At 1.3 ATA, hyperbaric oxygen therapy exponentially increases the oxygen dissolved in blood plasma — reaching inflamed, oxygen-deprived, or damaged tissue that red blood cells alone cannot supply. This drives down inflammation, stimulates new blood vessel and stem cell growth, and accelerates tissue repair. The Quamvis 320 is FDA 510(k)-cleared and built with a 44 oz. urethane-coated polyester bladder, reinforced ballistic nylon jacket, and an inline HEPA filtration system filtering to 0.01 microns.",
    benefits: [
      "FDA 510(k)-cleared for professional clinical and wellness use",
      "Spacious 32\" interior with 100\" of usable length",
      "Rigid external steel frame for stability and easy patient access",
      "SafeSet buckling system for secure, consistent chamber closure",
      "Tamper-proof redundant pressure regulators for session safety",
      "Three additional ports for external medical pass-through devices",
      "Portable design — trusted by wellness clinics worldwide",
    ],
    sessionLength: "60–90 min",
    images: ["/d8-hero.webp", "/d8-65.webp", "/d8-66.webp", "/d8-67.webp"],
  },
  "device-7": {
    name: "Fortius 420 EXP",
    tag: "Modular HBOT",
    headline: "Clinical-grade oxygen therapy. Through any door.",
    intro: "The Fortius 420 EXP delivers the same clinical performance as the Fortius 420 in a split, modular design built for clinics where space and access are real considerations. FDA 510(k)-cleared and built to ASME PVHO standards, it supports treatment protocols up to 4.0 ATA through a configuration that ships in sections, fits through standard doorways, and assembles on-site — without sacrificing a single clinical feature.",
    howItWorks: "The EXP's modular split design separates the chamber into sections for transport and reassembles to full clinical spec on-site. Once sealed, it operates identically to a single-unit chamber: oxygen is pressurized up to 4.0 ATA (44 psi), dissolving directly into blood plasma for full-body delivery. Mirrored internal and external controls let practitioners manage sessions from inside or outside, and Built-In Breathing Systems (BIBS) allow physicians to administer oxygen during treatment protocols. The spacious 42\" interior provides a comfortable patient environment.",
    science: "HBOT is FDA-recognized for 14 medical conditions and supported by over 10,000 clinical studies worldwide. The EXP delivers the same physiological effect as a fixed chamber — increased pressure forces oxygen into blood plasma, reaching inflamed, damaged, or oxygen-deprived tissue that normal circulation cannot access. It stimulates new blood vessel growth, reduces inflammation, accelerates tissue repair, and supports neurological recovery. Built with Grade 70 reinforced steel, ASME PVHO standards, and dual oil-free compressors filtering to 0.01 microns.",
    benefits: [
      "Full 4.0 ATA clinical performance in a modular form factor",
      "Modular split design fits through standard doorways",
      "Mirrored internal and external controls for flexible operation",
      "Supports Built-In Breathing Systems (BIBS)",
      "42\" interior diameter for a spacious patient experience",
      "FDA 510(k)-cleared and built to ASME PVHO standards",
      "Same clinical-grade steel and filtration as the fixed Fortius 420",
    ],
    sessionLength: "60–90 min",
    images: ["/d7-2.webp", "/d7-1.webp", "/d7-3.webp", "/d7-4.webp"],
  },
  "device-6": {
    name: "Hyperbaric Chamber",
    tag: "Oxygen therapy",
    headline: "Pure oxygen. Pressurized to heal.",
    intro: "The Fortius 420 is an FDA 510(k)-cleared, clinical-grade hyperbaric oxygen therapy (HBOT) chamber that delivers pure oxygen at up to 4.0 ATA of pressure — dissolving oxygen directly into your blood plasma and reaching tissues that normal circulation cannot. With a 42\" interior diameter, medical-grade steel construction, and over 20 years of clinical use, it is one of the most advanced wellness-grade hyperbaric systems available.",
    howItWorks: "At normal atmospheric pressure, oxygen is carried only by red blood cells. Under hyperbaric pressure, oxygen molecules dissolve directly into blood plasma — exponentially increasing delivery to inflamed, oxygen-deprived, or damaged tissues. The Fortius 420 operates at up to 4.0 ATA (44 psi) with tamper-proof redundant pressure regulators, dual internal and external control systems, and Built-In Breathing Systems (BIBS). Sessions typically last 60–90 minutes, during which you lie comfortably on a contoured mattress and breathe normally.",
    science: "HBOT is FDA-recognized for 14 medical conditions and supported by over 10,000 clinical studies worldwide. The increased pressure allows oxygen to reach areas blocked by swelling or poor circulation, reducing inflammation, stimulating new blood vessel growth, and accelerating tissue repair. The Fortius 420 is built to ASME PVHO standards with Grade 70 reinforced steel and UL-certified dual compressors filtering air down to 0.01 microns.",
    benefits: [
      "Dissolves oxygen directly into blood plasma for full-body delivery",
      "Reduces inflammation and accelerates tissue repair",
      "Supports neurological recovery and cognitive function",
      "Stimulates new blood vessel and stem cell growth",
      "Improves circulation to damaged or oxygen-deprived areas",
      "Enhances athletic recovery and performance",
      "FDA 510(k)-cleared and built to clinical medical-grade standards",
    ],
    sessionLength: "60–90 min",
    images: ["/hbot6-61.webp", "/hbot6-57.webp", "/hbot6-58.webp", "/hbot6-59.webp"],
  },
  "device-5": {
    name: "HydraSauna",
    tag: "Hydration therapy",
    headline: "Ionized vapor. Deeply hydrated cells.",
    intro: "The HydraSauna is a next-generation hydrotherapy system that transforms ionized water into a supercharged, structured vapor — infused directly into your sauna session. Unlike traditional steam, this negatively-ionized mist penetrates deeply into skin cells, hydrating, repairing, and rejuvenating from the outside in. Combined with a skin-brushing attachment, it delivers spa-quality cellular hydration in 15–20 minutes.",
    howItWorks: "Proprietary technology ionizes water into a fine, structured vapor carrying negatively charged ions. This vapor is introduced into the sauna environment, where warmth opens pores and allows the ionized mist to deeply penetrate skin cells. The ergonomic skin-brushing attachment simultaneously exfoliates dead skin cells, stimulates blood flow, and enhances lymphatic drainage — amplifying every benefit of the hydration therapy.",
    science: "Structured, ionized water vapor carries a negative charge that interacts with the skin's cellular environment to support hydration and repair at the cellular level. The combination of far-infrared heat, ionized vapor, and mechanical exfoliation stimulates circulation, aids detoxification through sweat, reduces inflammation, and promotes skin barrier repair — a protocol used by spas, massage therapists, and performance athletes.",
    benefits: [
      "Deeply hydrates skin cells with ionized structured vapor",
      "Eases joint and muscle tension",
      "Reduces inflammation and supports recovery",
      "Enhances skin health and repairs the skin barrier",
      "Stimulates blood flow and lymphatic drainage",
      "Exfoliates and cleanses through skin-brushing therapy",
      "Promotes relaxation and full-body cellular rejuvenation",
    ],
    sessionLength: "15–20 min",
    images: ["/hydrasauna-hero2.webp", "/hydrasauna-g3.png", "/hydrasauna-use.webp", "/hydrasauna-unit.png"],
  },
  "device-4": {
    name: "NeuroCatch Platform",
    tag: "Cognitive assessment",
    headline: "Your brain's vital signs. In six minutes.",
    intro: "The NeuroCatch Platform is a medical-grade cognitive assessment device that measures brain function objectively, quickly, and non-invasively — in just six minutes at the point of care. Derived from the science of Brain Vital Signs and three decades of peer-reviewed ERP research, it delivers lab-quality neurophysiological data without the lab.",
    howItWorks: "NeuroCatch uses electroencephalography (EEG) to measure three specific auditory event-related potentials (ERPs): Auditory Sensation (N100), Basic Attention (P300), and Cognitive Processing (N400). A six-minute auditory stimulus is delivered while the headset passively records brainwave responses. Proprietary algorithms then compress hours of traditional lab analysis into immediate, actionable results — presented as a Brain Vital Signs radar report.",
    science: "ERPs are the brain's electrical response to stimuli — extensively validated across 160,000+ peer-reviewed studies since 1939. The Brain Vital Sign framework extracts specific ERPs to create standardized cognitive metrics. NeuroCatch is a fully automated medical device that makes this science accessible at any point-of-care setting, closing historical gaps in cognitive measurement that previously required 2–3 hours in a research laboratory.",
    benefits: [
      "Objective, quantified measurement of cognitive brain function",
      "Fast 6-minute test with immediate results",
      "Non-invasive and fully automated — no specialist required",
      "Tracks subtle changes in brain function over time",
      "Repeatable — safe to administer as frequently as needed",
      "Portable — usable anywhere in a wellness or clinical setting",
      "Grounded in 160,000+ peer-reviewed ERP studies",
    ],
    sessionLength: "6 min",
    images: ["/neurocatch-eeg.webp", "/neurocatch-brain.jpg", "/neurocatch-report.webp", "/neurocatch-vitals.jpg"],
  },
  "device-3": {
    name: "Tesla Plasma Frequency Machine",
    tag: "PEMF & frequency",
    headline: "4 million frequencies. Zero contact.",
    intro: "The Tesla Plasma Frequency Machine is a non-contact, non-invasive platform that emits a Pulsed ElectroMagnetic Field (PEMF) through a plasma tube — delivering programmable therapeutic frequencies without attaching an applicator. With 4 million frequencies, 500 targeted programs, and the ability to pair up to three Frequency Generators simultaneously, it is one of the most comprehensive energy medicine platforms available.",
    howItWorks: "The device emits an electrostatic charge and a frequency-based field through a plasma tube, influencing the body's biological environment within an operating area of approximately 30 feet. Frequencies are fully programmable — selectable waveforms (Square, Sine, or Triangle), a range of 1 Hz to 4,000,000 Hz, and over 2,200 stored frequency sets allow each session to be configured for the individual's needs.",
    science: "Backed by over a century of frequency healing research, the technology interacts with the body's energy fields to promote homeostasis, improve circulation, and reduce inflammation. The system meets requirements for non-contact PEMF delivery and is positioned for wellness, recovery, and healthy-aging environments.",
    benefits: [
      "Restores cellular harmony for natural healing and balance",
      "Speeds the body's repair processes for faster recovery",
      "Boosts energy and vitality",
      "Rebalances homeostasis for total health and wellness",
      "Safe, non-invasive, and drug-free",
      "Customizable frequencies to meet individual health needs",
      "Addresses chronic pain, stress, fatigue, and inflammation",
    ],
    sessionLength: "30–60 min",
    images: ["/tesla-unit.jpg", "/tesla-panel.jpg", "/tesla-kit.jpg"],
  },
  "device-1": {
    name: "Quantum Energy Wellness Bed",
    tag: "Cellular energy",
    headline: "Recharge your body at the cellular level.",
    intro: "The Quantum Energy Wellness Bed (QEWB) uses your body's own bioelectricity to accelerate healing, reduce chronic inflammation, and restore cellular energy — without drugs, needles, or downtime. It is one of the most advanced non-invasive wellness platforms available today.",
    howItWorks: "The human body runs on positively charged ions — potassium, sodium, calcium — that govern every cellular process. The QEWB emits stored quantum information that creates a coherence effect across biological tissue, helping the body's molecules align in a more ordered state. This coherence reduces cytokine activity, improves intercellular fluid flow, and enhances the body's natural capacity to repair itself. Far infrared heat and grounding waveforms — calibrated to match the body's own frequencies — work together to create an environment where cells simply function better.",
    science: "DNA has been shown to exhibit increased electrical conductivity in the presence of the bed's field, which has favorable implications for the repair of damaged DNA. The technology meets the classification requirements for Transcutaneous Electrical Nerve Stimulation (TENS) and has been studied in peer-reviewed research for its effects on inflammation, wound healing, and pain.",
    benefits: [
      "Reduces chronic inflammation and cytokine activity",
      "Stimulates ATP production and increases cellular energy",
      "Accelerates tissue repair and injury recovery",
      "Improves intercellular fluid and blood flow",
      "Supports DNA repair through increased electrical conductivity",
      "Can increase strength, balance, and endurance",
      "No known negative side effects",
    ],
    sessionLength: "30–60 min",
    images: ["/device-qewb-hero.webp", "/qewb-1.avif", "/qewb-2.avif", "/qewb-3.avif"],
  },
  "device-10": {
    name: "Vitaeris 320",
    tag: "Flagship HBOT",
    headline: "OxyHealth's flagship. Built for home.",
    intro: "The Vitaeris 320 is OxyHealth's flagship portable hyperbaric chamber — FDA 510(k)-cleared, with a 32\" interior diameter, 90\" of chamber length, and more than 29 years of engineering refinement behind it. With over 19,000 OxyHealth chambers delivered worldwide, the Vitaeris 320 is the standard by which portable HBOT is measured, designed for both home and professional environments.",
    howItWorks: "The Vitaeris 320 pressurizes to 1.3 ATA (4 psi), dissolving oxygen directly into blood plasma for delivery to tissues that red blood cells alone cannot reach under normal atmospheric pressure. Patented 2-zipper seal assemblies and tamper-proof dual redundant pressure regulators ensure consistent, controlled pressurization every session. A rigid internal frame maintains the chamber's shape when deflated, and engineered window slits improve airflow throughout the session. The included CleanAir Compressor delivers oil-less compressed air filtered to 0.01 microns through an inline HEPA system.",
    science: "At 1.3 ATA, hyperbaric oxygen therapy significantly increases the oxygen dissolved in plasma, reaching inflamed, hypoxic, or damaged tissues with a concentration unachievable at sea level. This drives cellular repair, reduces systemic inflammation, and supports neurological and immune recovery. The Vitaeris 320 is manufactured with nontoxic medical-grade components under OxyHealth's ISO 13485 certified quality system, FDA 510(k)-cleared for home and professional use.",
    benefits: [
      "FDA 510(k)-cleared — OxyHealth's flagship portable chamber",
      "Spacious 32\" interior with 90\" of usable length",
      "Patented 2-zipper seal with tamper-proof dual redundant pressure regulators",
      "Rigid frame maintains chamber form when deflated — simple setup",
      "Organic cotton contoured mattress for extended comfort",
      "CleanAir Compressor with HEPA filtration to 0.01 microns",
      "Backed by 29+ years of engineering and 19,000+ chambers delivered",
    ],
    sessionLength: "60–90 min",
    images: ["/v10-2.webp", "/v10-1.webp", "/v10-3.webp", "/v10-4.webp"],
  },
};

export async function generateMetadata({ params }: { params: Promise<{ device: string }> }) {
  const { device } = await params;
  const d = deviceData[device];
  return {
    title: d ? `${d.name} | Lifeline Wellness` : "Device | Lifeline Wellness",
    description: d?.intro,
  };
}

export default async function DevicePage({ params }: { params: Promise<{ device: string }> }) {
  const { device } = await params;
  const d = deviceData[device];

  if (!d) {
    return (
      <>
        <Nav />
        <main style={{ background: "var(--cream)", paddingTop: 140, paddingBottom: 96 }}>
          <div className="inner" style={{ textAlign: "center" }}>
            <span className="section-label">Coming soon</span>
            <h1 className="section-h" style={{ fontSize: "clamp(32px, 5vw, 56px)", marginBottom: 20 }}>
              This device page is being built.
            </h1>
            <p className="section-p" style={{ margin: "0 auto 40px" }}>
              Full information will be available shortly. Contact us for details about this modality.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <Link href="/technology" className="btn-line" style={{ textDecoration: "none" }}>View all devices</Link>
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Nav />
      <main style={{ background: "var(--cream)" }}>

        {/* Hero image */}
        <section style={{ position: "relative", height: "70vh", minHeight: 480, overflow: "hidden" }}>
          <Image
            src={d.images[0]}
            alt={d.name}
            fill
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center 40%" }}
            priority
          />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to top, rgba(10,8,6,0.72) 0%, rgba(10,8,6,0.2) 50%, rgba(10,8,6,0.05) 100%)",
          }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0 32px 52px", maxWidth: 1200, margin: "0 auto" }}>
            <Link href="/technology" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, color: "rgba(250,248,245,0.6)", textDecoration: "none", marginBottom: 20, letterSpacing: "0.02em" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
              All devices
            </Link>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <span style={{ display: "inline-block", width: 28, height: 1, background: "var(--cyan-light)" }} />
              <span style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--cyan-light)" }}>{d.tag}</span>
            </div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 5.5vw, 64px)", fontWeight: 300, fontStyle: "italic", lineHeight: 1.08, color: "#FAF8F5", maxWidth: 680, marginBottom: 0 }}>
              {d.headline}
            </h1>
          </div>
        </section>

        {/* Intro + benefits */}
        <section style={{ padding: "80px 0" }}>
          <div className="inner" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "start" }}>

            <div>
              <span className="section-label">Overview</span>
              <p className="section-p" style={{ marginBottom: 40, maxWidth: "none", fontSize: 16 }}>{d.intro}</p>

              <span className="section-label">How it works</span>
              <p className="section-p" style={{ marginBottom: 40, maxWidth: "none" }}>{d.howItWorks}</p>

              <span className="section-label">The science</span>
              <p className="section-p" style={{ maxWidth: "none" }}>{d.science}</p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Benefits */}
              <div style={{ background: "var(--stone-bg)", padding: "32px 28px", borderRadius: "var(--r-lg)" }}>
                <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--fg-muted)", marginBottom: 20 }}>What it addresses</div>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                  {d.benefits.map((b) => (
                    <li key={b} style={{ display: "flex", alignItems: "flex-start", gap: 12, fontSize: 14, fontWeight: 300, color: "var(--fg-mid)", lineHeight: 1.55 }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--cyan)", flexShrink: 0, marginTop: 7 }} />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Session card */}
              <div style={{ border: "1px solid var(--border)", padding: "24px 28px", borderRadius: "var(--r-md)" }}>
                <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--fg-muted)", marginBottom: 6 }}>Session length</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 300, lineHeight: 1 }}>{d.sessionLength}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Additional images */}
        {d.images.length > 1 && (
          <section style={{ padding: "0 0 96px" }}>
            <div className="inner">
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2, borderRadius: "var(--r-lg)", overflow: "hidden" }}>
                {d.images.slice(1, 4).map((src, i) => (
                  <div key={i} style={{ position: "relative", aspectRatio: "4/3", background: "var(--stone-bg)", overflow: "hidden" }}>
                    <Image src={src} alt={`${d.name} view ${i + 2}`} fill sizes="33vw" style={{ objectFit: "cover" }} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA strip */}
        <section style={{ background: "var(--charcoal)", padding: "72px 0" }}>
          <div className="inner" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
            <div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 3.5vw, 44px)", fontWeight: 300, fontStyle: "italic", color: "#FAF8F5", marginBottom: 8 }}>
                Ready to experience it?
              </h2>
              <p style={{ fontSize: 14, fontWeight: 300, color: "rgba(250,248,245,0.6)" }}>Book a session at Lifeline Wellness — guided by one of our practitioners.</p>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <Link href="/technology" className="btn-outline" style={{ textDecoration: "none" }}>All devices</Link>
              <Link href="/contact" className="btn-cyan" style={{ textDecoration: "none" }}>Contact us</Link>
            </div>
          </div>
        </section>

      </main>

      <style>{`
        @media (max-width: 768px) {
          .device-detail-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .device-img-strip { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </>
  );
}
