import React, { useEffect, useState } from "react";
import { m as Motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Compass,
  Cpu,
  ShieldCheck,
  Layers,
  ChevronRight,
} from "lucide-react";
import SEO from "../components/SEO";
import BrandSignature from "../components/BrandSignature";
import "../styles/ApplePages.css";
import "../styles/Vision.css";

const EASE = [0.16, 1, 0.3, 1];

const PROGRESSION_STAGES = [
  {
    id: "01",
    label: "Information",
    title: "Structured signals before models",
    desc: "Raw telemetry, clinical records, and academic archives remain unusable until cleanly normalized, indexed, and stripped of noise.",
    system: "DHEERGAYUSH Lexical Index · 70 Verified Records",
  },
  {
    id: "02",
    label: "Understanding",
    title: "Domain context over raw tokens",
    desc: "Systems only reason accurately when memory, role expectations, or patient phrasing persist across interactions rather than resetting per turn.",
    system: "AuraOS Persistent Context Graph · CareerOS",
  },
  {
    id: "03",
    label: "Intelligence",
    title: "Deterministic reasoning + fallback safety",
    desc: "LLMs become trustworthy inside engineering boundaries: fallback routing, SHA-256 cached synthesis, and explainable feature tracing.",
    system: "VERITAS Fact Tracing · GPT-4o-mini + Gemini Bridge",
  },
  {
    id: "04",
    label: "Capability",
    title: "Software that unlocks execution",
    desc: "Intelligence stops being an impressive demo only when it accelerates real work—defending code in viva or screening candidates reliably.",
    system: "DV Labs Capstone Platform · Assessment Canvas",
  },
  {
    id: "05",
    label: "Human Potential",
    title: "Clarity that expands human agency",
    desc: "The final metric of engineering is what students, doctors, or engineers accomplish faster and more confidently than before.",
    system: "TheNameIsBhagavan · Core Engineering Standard",
  },
];

const PRINCIPLES = [
  {
    num: "01",
    tone: "blue",
    icon: Layers,
    title: "Reduce friction",
    desc: "Good software eliminates unnecessary operational and cognitive complexity instead of surfacing raw mechanics.",
  },
  {
    num: "02",
    tone: "purple",
    icon: Compass,
    title: "Create clarity",
    desc: "Intelligence should trace its evidence clearly so people understand why an output occurred.",
  },
  {
    num: "03",
    tone: "green",
    icon: Cpu,
    title: "Extend capability",
    desc: "Systems should empower builders, clinicians, and learners to execute workflows once out of reach.",
  },
  {
    num: "04",
    tone: "orange",
    icon: ShieldCheck,
    title: "Respect agency",
    desc: "Automation should amplify judgment and human control rather than concealing decisions inside black boxes.",
  },
];

const TRANSFORMATION = [
  { num: "01", label: "Question", desc: "Isolate what problem genuinely constrains the person using the tool." },
  { num: "02", label: "Principle", desc: "Define deterministic baselines for accuracy, latency, and safety first." },
  { num: "03", label: "System", desc: "Connect API gateways, storage engines, and AI inference cleanly." },
  { num: "04", label: "Product", desc: "Craft tactile UI motion so system power feels effortless on any screen." },
  { num: "05", label: "Impact", desc: "Measure real adoption in classrooms, clinics, and production software." },
];

const PROOF = [
  { name: "DV Labs", tag: "Capstone & Viva", href: "/work/dv-labs-platform", desc: "Six-stage bilingual guidance & 600-question proctored assessment delivery." },
  { name: "DHEERGAYUSH", tag: "Voice & Clinical AI", href: "/work#dheergayush-work", desc: "Telugu/English/Tanglish 2D avatar bridging clinical communication barriers." },
  { name: "CareerOS", tag: "Career Intelligence", href: "/work/careeros", desc: "Unified resume, GitHub, and skill-gap mapping for engineering graduates." },
  { name: "VERITAS", tag: "Explainable NLP", href: "/work/veritas", desc: "Transparent claim extraction and linguistic verification telemetry." },
  { name: "VoltDrive", tag: "3D WebGL UI", href: "/work/voltdrive", desc: "60 FPS tactile automotive configuration balancing geometry and polish." },
];

const FUTURE_INDEX = [
  { num: "01", title: "Intelligent systems", desc: "Hybrid architectures uniting LLMs with deterministic scoring and tool execution." },
  { num: "02", title: "Bilingual accessibility", desc: "Voice and vernacular clinical/educational interfaces accessible beyond English-only UI." },
  { num: "03", title: "Product craft", desc: "FastAPI + Next.js ecosystems engineered with crisp visual interaction on any aspect ratio." },
  { num: "04", title: "Technical rigor", desc: "Production fault tolerance, server authority, clean caching, and resilient deployments." },
];

export default function Vision() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activePipelineIdx, setActivePipelineIdx] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const rise = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, ease: EASE, delay },
  });

  const activeStage = PROGRESSION_STAGES[activeStageIdx];
  const activeStep = TRANSFORMATION[activePipelineIdx];

  return (
    <>
      <SEO
        title="Vision | TheNameIsBhagavan"
        description="Engineering vision and product philosophy by Bhagavan (TheNameIsBhagavan). Thoughts on AI systems, machine learning, and human-centered software architecture."
        keywords="Bhagavan Vision, AI Philosophy, Engineering Vision, Product Engineering, AI Systems"
      />

      <div className="ap-page">
        {/* ═════════ 1 · KEYNOTE HERO ═════════ */}
        <section className="ap-hero ap-hero-centered" data-nav-theme="light">
          <div className="ap-bounds">
            <Motion.p className="ap-eyebrow" {...rise(0.05)}>
              <span className="ap-live" aria-hidden="true" />
              Engineering thesis · TheNameIsBhagavan
            </Motion.p>

            <h1 className="ap-hero-title">
              <Motion.span className="ap-line" {...rise(0.12)}>How I think about</Motion.span>
              <Motion.span className="ap-line ap-gradient" {...rise(0.22)}>what I&apos;m building.</Motion.span>
            </h1>

            <Motion.p className="ap-hero-sub" {...rise(0.32)}>
              More intelligence is never automatically useful. Useful software turns raw model capability into clarity, control, and everyday utility.
            </Motion.p>

            <Motion.div className="ap-ctas" {...rise(0.4)}>
              <a href="#progression" className="ap-btn ap-btn-primary">
                Explore the progression
              </a>
              <Link to="/work" className="ap-btn ap-btn-secondary">
                See what I&apos;m building
              </Link>
            </Motion.div>

            <Motion.div className="vs-thesis-wrap" {...rise(0.48)}>
              <div className="ap-glow" aria-hidden="true" />
              <div className="vs-thesis-grid">
                <div className="ap-card">
                  <span className="ap-card-kicker" style={{ color: "var(--ap-blue)" }}>Thesis 01</span>
                  <p className="vs-thesis-text">
                    Working software built for real people teaches faster than benchmark slides.
                  </p>
                </div>
                <div className="ap-card">
                  <span className="ap-card-kicker" style={{ color: "var(--ap-blue)" }}>Thesis 02</span>
                  <p className="vs-thesis-text">
                    Clear architecture, resilient fallbacks, and accessible UI matter equally.
                  </p>
                </div>
              </div>
            </Motion.div>
          </div>
        </section>

        {/* ═════════ 2 · DARK INTERACTIVE PROGRESSION ═════════ */}
        <section id="progression" className="ap-section ap-section-dark" data-nav-theme="dark">
          <div className="ap-bounds">
            <p className="ap-kicker">The progression</p>
            <h2 className="ap-h2">
              From raw signal
              <span className="ap-gradient"> to human capability.</span>
            </h2>
            <p className="ap-section-sub">
              Select any architectural layer below to inspect how intelligence compounds into real capability.
            </p>

            <div className="ap-console">
              <div className="ap-rail" role="tablist" aria-label="Progression Stages">
                {PROGRESSION_STAGES.map((st, idx) => (
                  <button
                    key={st.id}
                    type="button"
                    role="tab"
                    aria-selected={activeStageIdx === idx}
                    onClick={() => setActiveStageIdx(idx)}
                    className={`ap-rail-btn ${activeStageIdx === idx ? "is-active" : ""}`}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: "#2997ff" }}>{st.id}</span>
                      <span style={{ fontFamily: "var(--ap-display)", fontSize: 17, fontWeight: 700 }}>
                        {st.label}
                      </span>
                    </span>
                    <ArrowRight size={14} />
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <Motion.div
                  key={activeStage.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: EASE }}
                  className="vs-stage-display"
                >
                  <div className="vs-stage-top">
                    <span className="ap-period ap-period-dark">Stage {activeStage.id} / 05</span>
                    <span className="vs-stage-sys">{activeStage.system}</span>
                  </div>
                  <h3 className="vs-stage-word ap-gradient">{activeStage.label}</h3>
                  <h4 className="vs-stage-title">{activeStage.title}</h4>
                  <p className="vs-stage-desc">{activeStage.desc}</p>
                </Motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* ═════════ 3 · ENGINEERING PRINCIPLES ═════════ */}
        <section className="ap-section ap-section-white" data-nav-theme="light">
          <div className="ap-bounds">
            <p className="ap-kicker">Engineering principles</p>
            <h2 className="ap-h2">What software should do.</h2>

            <div className="ap-bento-4">
              {PRINCIPLES.map((p) => {
                const Icon = p.icon;
                return (
                  <article key={p.num} className={`ap-bento-card tone-${p.tone}`}>
                    <span className="ap-icon-tile">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <span className="ap-card-kicker">{p.num}</span>
                    <h3 className="ap-card-title">{p.title}</h3>
                    <p className="ap-card-desc">{p.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═════════ 4 · METHODOLOGY EXPLORER ═════════ */}
        <section className="ap-section ap-section-pearl" data-nav-theme="light">
          <div className="ap-bounds">
            <div className="ap-section-head-split">
              <div>
                <p className="ap-kicker">Methodology</p>
                <h2 className="ap-h2">From belief to production system.</h2>
              </div>

              <div className="ap-segmented" role="tablist" aria-label="Engineering Methodology">
                {TRANSFORMATION.map((step, idx) => (
                  <button
                    key={step.label}
                    type="button"
                    role="tab"
                    aria-selected={activePipelineIdx === idx}
                    onClick={() => setActivePipelineIdx(idx)}
                    className={`ap-seg-btn ${activePipelineIdx === idx ? "is-active" : ""}`}
                  >
                    {step.num} · {step.label}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <Motion.div
                key={activeStep.num}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="ap-card vs-pipe-card"
              >
                <span className="ap-period">Phase {activeStep.num} · {activeStep.label}</span>
                <p className="vs-pipe-desc">{activeStep.desc}</p>
              </Motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* ═════════ 5 · PHILOSOPHY IN PRACTICE (SPEC ROWS) ═════════ */}
        <section className="ap-section ap-section-white" data-nav-theme="light">
          <div className="ap-bounds">
            <p className="ap-kicker">Philosophy in practice</p>
            <h2 className="ap-h2">Systems shaped by this thesis.</h2>

            <div className="ap-specs">
              {PROOF.map((item) => (
                <div key={item.name} className="ap-spec">
                  <div>
                    <h3 className="ap-spec-label">{item.name}</h3>
                    <span className="ap-spec-sub">{item.tag}</span>
                  </div>
                  <div className="ap-spec-body" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
                    <p style={{ margin: 0, fontSize: 18, lineHeight: 1.5, color: "#333336", maxWidth: 560 }}>
                      {item.desc}
                    </p>
                    <Link to={item.href} className="ap-text-link" style={{ fontSize: 15 }}>
                      Inspect system <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════ 6 · THE LONG VIEW & CLOSING ═════════ */}
        <section className="ap-closing" data-nav-theme="dark">
          <div className="ap-bounds">
            <p className="ap-kicker" style={{ color: "#a1a1a6" }}>The long view</p>
            <h2 className="ap-closing-title">
              I&apos;m not trying to build more apps.
              <span className="ap-gradient"> I&apos;m trying to engineer enduring systems.</span>
            </h2>
            <p className="ap-closing-sub">
              Technology should unlock capability people didn&apos;t have before. That standard shapes everything I build and teach next.
            </p>

            <div className="vs-future-grid">
              {FUTURE_INDEX.map((item) => (
                <div key={item.num} className="vs-future-card">
                  <span className="vs-future-num">{item.num}</span>
                  <h3 className="vs-future-title">{item.title}</h3>
                  <p className="vs-future-desc">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="ap-closing-links">
              <Link to="/work" className="ap-btn ap-btn-primary">
                See what I&apos;m building
              </Link>
              <Link to="/journal" className="ap-btn ap-btn-ghost">
                Read the journal
              </Link>
              <Link to="/connect" className="ap-text-link ap-text-link-dark">
                Start a conversation <ChevronRight size={16} strokeWidth={2.2} />
              </Link>
            </div>
          </div>
        </section>

        <BrandSignature />
      </div>
    </>
  );
}
