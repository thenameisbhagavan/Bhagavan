import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { m as Motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Plus,
  X,
  Cpu,
  ShieldCheck,
  Layers,
  ChevronRight,
  CalendarDays,
  Users,
  Award,
  FileText,
} from "lucide-react";
import SEO from "../components/SEO";
import BrandSignature from "../components/BrandSignature";
import { socialLinks } from "../constants/socialLinks";
import "../styles/ApplePages.css";
import "../styles/Work.css";

import careerOSImg from "../assets/careeros-new.jpg";
import voltDriveImg from "../assets/ev.png";
import chatImg from "../assets/aurabot-new.png";
import fakeImg from "../assets/fake.jpg";
import agrivisionImg from "../assets/agrivision.png";
import dvAssessmentImg from "../assets/datavalley-assessment-platform.png";
import dvLabsHeroImg from "../assets/dvlabs-hero.jpg";
import dheergayushHeroImg from "../assets/dheergayush-hero.jpg";
import atsResumeImg from "../assets/resume.jpg";
import chatProxyImg from "../assets/chat.jpeg";
import workshopSessionImg from "../assets/pbr-vits-workshop-session.webp";
import workshopHallImg from "../assets/pbr-vits-workshop-hall.webp";
import workshopLetterImg from "../assets/pbr-vits-workshop-letter.webp";

const EASE = [0.16, 1, 0.3, 1];

const HERO_PREVIEWS = [
  {
    id: "dvlabs",
    label: "DV Labs",
    domain: "labs.datavalley.ai",
    tag: "AI Capstone Platform",
    img: dvLabsHeroImg,
    alt: "DV Labs AI Capstone-to-Career Platform",
  },
  {
    id: "dheergayush",
    label: "DHEERGAYUSH",
    domain: "dheergayush.com",
    tag: "Bilingual Voice AI",
    img: dheergayushHeroImg,
    alt: "Dheergayush Bilingual Clinical Voice Assistant",
  },
  {
    id: "assessments",
    label: "DV Assessments",
    domain: "dv-assesments.vercel.app",
    tag: "40-Question Evaluation Engine",
    img: dvAssessmentImg,
    alt: "Data Valley Assessment Platform",
  },
];

const DV_LABS_LAYERS = [
  {
    num: "01",
    title: "Proctoring & Integrity Engine",
    desc: "On-device MediaPipe vision and audio sentinels: full-screen lock, multi-face and gaze monitoring, head-pitch baselines, and speech flagged only when it correlates with lip movement \u2014 never loudness.",
    telemetry: "MediaPipe Vision + Audio \u00b7 Server-authoritative strikes",
    img: dvLabsHeroImg,
  },
  {
    num: "02",
    title: "Assessment & Evaluation Platform",
    desc: "Randomized banks across six tracks, synchronized server-allocated timers, continuous delta answer sync, tamper-resistant attempt deduplication, and scoring that never leaves the server.",
    telemetry: "600+ questions \u00b7 6 tracks \u00b7 Server-side scoring",
    img: dvAssessmentImg,
  },
  {
    num: "03",
    title: "AI Viva & Verified Certificates",
    desc: "Ten project-specific questions generated at project start and graded against stored model answers, plus QR-verifiable certificates with a public verification API and an offline render fallback.",
    telemetry: "GPT-4o-mini viva \u00b7 QR-verifiable certificates",
    img: dvLabsHeroImg,
  },
  {
    num: "04",
    title: "Project Hub \u2014 Six Gated Stages",
    desc: "Problem framing through base-paper parsing, abstract, novelty, architecture and the review & viva studio \u2014 stage-gated, with a one-click Originality & Authorship report.",
    telemetry: "6 stages \u00b7 Bilingual video tracks",
    img: dvLabsHeroImg,
  },
  {
    num: "05",
    title: "Hardening & Performance",
    desc: "Session and ownership checks across APIs, rate-limited login, a 122-check offline security suite, and first-load JavaScript cut from 666 KB to 82 KB through code-splitting.",
    telemetry: "122 security checks \u00b7 666\u219282 KB first load",
    img: dvAssessmentImg,
  },
];

const DHEERGAYUSH_LAYERS = [
  {
    num: "01",
    title: "Real-Time 2D Doctor Lip-Sync",
    desc: "Custom audio-driven facial rigging, viseme amplitude synchronization, gestures, and zero-jank conversational animations.",
    telemetry: "Web Audio API · React 19",
  },
  {
    num: "02",
    title: "Telugu, English & Tanglish Voice Loop",
    desc: "Seamless multilingual speech recognition, GPT-4o-mini reasoning with Gemini fallback, and SHA-256 cached low-latency TTS.",
    telemetry: "GPT-4o-mini · SHA-256 TTS caching",
  },
  {
    num: "03",
    title: "Lexical Clinical RAG & Emergency Safety",
    desc: "70 curated clinical knowledge records, 24 structured FAQs, 48 bilingual audio clips, and deterministic emergency escalation.",
    telemetry: "RAG over 70 records · Safe routing",
  },
];

const INDEPENDENT_SYSTEMS = [
  {
    id: "01",
    anchor: "careeros",
    filterKey: "ai",
    category: "Career Intelligence",
    name: "CareerOS",
    tagline: "Career decisions unified in one graph.",
    desc: "Parses resumes, analyzes GitHub commit velocity, benchmarks real-time role requirements, and generates execution roadmaps.",
    challenge: "Job seekers juggle fragmented resume scanners, GitHub stats, and skill sheets without unified role readiness signals.",
    solution: "Engineered a full-stack React + FastAPI + Gemini intelligence pipeline unifying skill extraction, repository telemetry, and career mapping.",
    domain: "careeros-thenameisbhagavan.vercel.app",
    img: careerOSImg,
    route: "/work/careeros",
    live: "https://careeros-thenameisbhagavan.vercel.app/",
    source: `${socialLinks.github.url}/careeros`,
    stack: ["React", "FastAPI", "Python", "Gemini API", "MongoDB"],
    steps: ["01 Discover Context", "02 Evaluate Signals", "03 Reveal Skill Gaps", "04 Accelerate Path"],
  },
  {
    id: "02",
    anchor: "veritas",
    filterKey: "ai",
    category: "Explainable NLP",
    name: "VERITAS",
    tagline: "AI that exposes its verification math.",
    desc: "Deterministic NLP credibility analysis decomposing claims, extracting verifiable signals, and auditing linguistic confidence.",
    challenge: "Opaque LLM veracity scores fail critical workflows because claims aren't traced back to auditable linguistic evidence.",
    solution: "Built a FastAPI + spaCy + Transformers verification pipeline exposing per-claim feature scores, evidence citations, and credibility bounds.",
    domain: "veritas-thenameisbhagavan.vercel.app",
    img: fakeImg,
    route: "/work/veritas",
    live: "https://veritas-thenameisbhagavan.vercel.app/",
    source: `${socialLinks.github.url}/veritas`,
    stack: ["React", "FastAPI", "spaCy", "Transformers", "scikit-learn"],
    steps: ["01 Claim Extraction", "02 Feature Attribution", "03 Evidence Tracing", "04 Transparent Audit"],
  },
  {
    id: "03",
    anchor: "auraos",
    filterKey: "ai",
    category: "Context Operating Layer",
    name: "AuraOS",
    tagline: "Conversations that remember why they started.",
    desc: "Spatial AI workspace fusing persistent memory graphs, vector retrieval, and connected multi-session reasoning.",
    challenge: "Stateless LLM chat interfaces lose architectural context every session, forcing repetitive user prompting.",
    solution: "Constructed a semantic session-state graph with vector recall and RAG orchestration so past constraints inform present actions.",
    domain: "aura-os-thenameisbhagavan.vercel.app",
    img: chatImg,
    route: "/work/auraos",
    live: "https://aura-os-thenameisbhagavan.vercel.app/",
    source: `${socialLinks.github.url}/auraos`,
    stack: ["React", "Flask", "RAG", "Vector Search", "State Graphs"],
    steps: ["01 Memory Capture", "02 Semantic Recall", "03 Reasoning Fusion"],
  },
  {
    id: "04",
    anchor: "voltdrive",
    filterKey: "spatial",
    category: "3D Automotive Showroom",
    name: "VoltDrive",
    tagline: "Spatial WebGL choreography at 60 FPS.",
    desc: "Interactive electric vehicle digital showroom built with Three.js, React Three Fiber, GSAP camera paths, and telemetry UI.",
    challenge: "Interactive 3D showcase sites frequently stutter on mid-tier hardware due to heavy shaders and synchronous state updates.",
    solution: "Paired GPU-friendly PBR lighting, GSAP scroll-camera keyframes, and Framer Motion spring HUDs into an effortless product experience.",
    domain: "voltdrive-thenameisbhagavan.vercel.app",
    img: voltDriveImg,
    route: "/work/voltdrive",
    live: "https://voltdrive-thenameisbhagavan.vercel.app/",
    source: `${socialLinks.github.url}/voltdrive`,
    stack: ["React 19", "Three.js", "React Three Fiber", "GSAP"],
    steps: ["01 GLTF Pipeline", "02 Camera Curves", "03 Hardware Physics", "04 Telemetry UI"],
  },
  {
    id: "05",
    anchor: "agrivision",
    filterKey: "ai",
    category: "Computer Vision & XAI",
    name: "AgriVision AI",
    tagline: "Visible Grad-CAM attribution for agriculture.",
    desc: "MobileNetV2 plant pathology engine highlighting leaf lesions with Grad-CAM overlays so farmers see why a diagnosis occurred.",
    challenge: "Crop classification models give raw labels without explaining whether predictions inspect real disease lesions or background clutter.",
    solution: "Combined MobileNetV2 inference with FastAPI Grad-CAM heatmap generation to visualize model attention directly over field images.",
    domain: "github.com/thenameisbhagavan",
    img: agrivisionImg,
    route: null,
    live: null,
    source: "https://github.com/thenameisbhagavan/Plant-disease-detection",
    stack: ["React", "FastAPI", "TensorFlow", "MobileNetV2", "Grad-CAM"],
    steps: ["01 Leaf Capture", "02 CNN Classification", "03 Grad-CAM Masking"],
  },
  {
    id: "06",
    anchor: "ats-resume",
    filterKey: "spatial",
    category: "Full-Stack Parser",
    name: "ATS Resume Builder",
    tagline: "Lexical overlap & semantic resume validation.",
    desc: "MERN web platform scoring candidate resumes against role descriptions, auditing parser hygiene, and exporting clean formats.",
    challenge: "Candidates lose visibility to automated parser rejection without knowing which structure or keyword signals fail matching.",
    solution: "Engineered deterministic keyword matching, single-column semantic formatting rules, and authenticated PDF/JSON generation.",
    domain: "github.com/thenameisbhagavan",
    img: atsResumeImg,
    route: null,
    live: null,
    source: "https://github.com/thenameisbhagavan/Resumebuilderwebapp",
    stack: ["React", "Node.js", "Express", "MongoDB", "OAuth"],
    steps: ["01 Role Tokenize", "02 Overlap Match", "03 Parser Audit", "04 Clean Export"],
  },
  {
    id: "07",
    anchor: "ai-chat",
    filterKey: "ai",
    category: "Stateless LLM Bridge",
    name: "AI Chat Gateway",
    tagline: "Zero browser-exposed upstream API secrets.",
    desc: "Python & Flask proxy server enforcing secret isolation, rate limiting, timeout handling, and clean streaming markdown delivery.",
    challenge: "Prototype web interfaces often embed upstream LLM API keys directly in client bundles, creating immediate credential exposure.",
    solution: "Built a hardened stateless proxy gateway isolating Gemini keys server-side with CORS guardrails and streaming recovery.",
    domain: "github.com/thenameisbhagavan",
    img: chatProxyImg,
    route: null,
    live: null,
    source: "https://github.com/thenameisbhagavan/chatbotwebapp",
    stack: ["Python", "Flask", "Gemini API", "React", "REST Proxy"],
    steps: ["01 Key Isolation", "02 Timeout Guards", "03 Streaming Client"],
  },
];

const LESSONS = [
  {
    icon: Cpu,
    tone: "blue",
    kicker: "01 · AuraOS / DHEERGAYUSH",
    title: "Intelligence needs context",
    desc: "A standalone model is only a starting point. Real engineering lives in memory layers, lexical RAG indexes, and state pipelines that ground outputs in the user's real constraints.",
  },
  {
    icon: ShieldCheck,
    tone: "purple",
    kicker: "02 · VERITAS / DV Assessments",
    title: "Systems need structure",
    desc: "Generative outputs are only trustworthy when traceably backed. Deterministic verification stages enforce strict clarity on scoring, claims, and failure boundaries.",
  },
  {
    icon: Layers,
    tone: "green",
    kicker: "03 · VoltDrive / DV Labs",
    title: "Products need experience",
    desc: "Backend complexity should never leak into the interface. Fluid motion, clean framing, and immediate feedback turn heavy architectures into software people enjoy using.",
  },
];

/* Knowledge transfer \u2014 three-day resource-person workshop, PBR VITS Kavali */
const KNOWLEDGE_TRANSFER = {
  title: "Prompt Engineering & Generative AI Tools",
  institution: "P.B.R. Visvodaya Institute of Technology & Science (Autonomous)",
  department: "Department of Artificial Intelligence & Machine Learning",
  location: "Kavali, Andhra Pradesh",
  dates: "22 \u2013 24 December 2026",
  role: "Resource Person",
  desc:
    "The same architectures that ship as products get taught in lecture halls. Across three days at PBR VITS, Kavali, a full hall of engineering students and faculty moved from prompt fundamentals to structured prompting patterns and production generative AI tooling \u2014 recognised with an official IQAC Letter of Appreciation.",
  stats: [
    { icon: CalendarDays, value: "3 Days", label: "22\u201324 Dec 2026" },
    { icon: Users, value: "Students & Faculty", label: "AI&ML Department" },
    { icon: Award, value: "IQAC Letter", label: "Official appreciation" },
  ],
  modules: [
    {
      num: "01",
      tone: "blue",
      title: "Prompt foundations",
      desc: "Tokens, context windows, system framing \u2014 why a precise instruction outperforms a longer one.",
    },
    {
      num: "02",
      tone: "purple",
      title: "Structured patterns",
      desc: "Few-shot conditioning, decomposition, output contracts, and disciplined edge-case control.",
    },
    {
      num: "03",
      tone: "green",
      title: "GenAI tooling",
      desc: "LLM APIs, assisted coding, document workflows, and prompts assembled into repeatable pipelines.",
    },
  ],
  media: [
    {
      src: workshopSessionImg,
      alt: "Bhagavan delivering the Prompt Engineering and Generative AI Tools workshop at PBR VITS, Kavali",
      caption: "Day one \u00b7 Kavali, 22 Dec 2026",
      wide: true,
    },
    {
      src: workshopHallImg,
      alt: "Full lecture hall of students and faculty at the three-day Generative AI workshop, PBR VITS Kavali",
      caption: "Full hall \u00b7 students & faculty",
      wide: false,
    },
    {
      src: workshopLetterImg,
      alt: "IQAC Letter of Appreciation from PBR VITS Kavali dated 24 December 2026",
      caption: "IQAC letter \u00b7 24 Dec 2026",
      wide: false,
    },
  ],
};

export default function Work() {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const reduce = useReducedMotion();

  const [heroPreviewIdx, setHeroPreviewIdx] = useState(0);
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeDvLayerIdx, setActiveDvLayerIdx] = useState(0);
  const [activeDheerLayerIdx, setActiveDheerLayerIdx] = useState(0);
  const [activeConsoleIdx, setActiveConsoleIdx] = useState(0);
  const [inspectSpec, setInspectSpec] = useState(null);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setInspectSpec(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const rise = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, ease: EASE, delay },
  });

  const activeDvLayer = DV_LABS_LAYERS[activeDvLayerIdx];
  const activeDheerLayer = DHEERGAYUSH_LAYERS[activeDheerLayerIdx];
  const activeConsoleSys = INDEPENDENT_SYSTEMS[activeConsoleIdx];
  const activeHeroPreview = HERO_PREVIEWS[heroPreviewIdx];

  const filteredGridSystems = INDEPENDENT_SYSTEMS.filter((s) =>
    activeFilter === "all" ? true : s.filterKey === activeFilter
  );

  return (
    <>
      <SEO
        title="Work | TheNameIsBhagavan"
        description="Engineering exhibition by Siva Satya Sai Bhagavan Gopalajosyula (TheNameIsBhagavan) — Software Engineer & AI/Data Science Trainer. Explore DV Labs Platform, DHEERGAYUSH, CareerOS, AuraOS, VERITAS, VoltDrive, and AgriVision AI."
        keywords="TheNameIsBhagavan, Bhagavan Projects, DV Labs, DHEERGAYUSH, CareerOS, AuraOS, VERITAS, VoltDrive, AgriVision AI"
      />

      <div className="ap-page">
        {/* ═════════ 1 · CENTERED PRODUCT HERO ═════════ */}
        <section ref={heroRef} className="ap-hero ap-hero-centered" data-nav-theme="light">
          <div className="ap-bounds">
            <Motion.p className="ap-eyebrow" {...rise(0.05)}>
              <span className="ap-live" aria-hidden="true" />
              Engineering Exhibition · 10 Shipped Systems
            </Motion.p>

            <h1 className="ap-hero-title">
              <Motion.span className="ap-line" {...rise(0.12)}>Systems engineered.</Motion.span>
              <Motion.span className="ap-line ap-gradient" {...rise(0.22)}>Built for production.</Motion.span>
            </h1>

            <Motion.p className="ap-hero-sub" {...rise(0.32)}>
              Production software platforms, bilingual clinical voice AI, explainable NLP pipelines, and spatial 3D interfaces built across Data Valley and independent research.
            </Motion.p>

            <Motion.div className="ap-ctas" {...rise(0.42)}>
              <button
                type="button"
                className="ap-btn ap-btn-primary"
                onClick={() => scrollToSection("flagships")}
              >
                Explore flagships
              </button>
              <button
                type="button"
                className="ap-btn ap-btn-secondary"
                onClick={() => scrollToSection("systems-console")}
              >
                Inspect 7 systems
              </button>
            </Motion.div>

            <Motion.div style={{ marginTop: 18 }} {...rise(0.48)}>
              <Link className="ap-text-link" to="/ecosystem">
                View technology ecosystem <ChevronRight size={16} strokeWidth={2.2} />
              </Link>
            </Motion.div>

            <Motion.dl className="ap-stats" {...rise(0.54)}>
              <div><dd>10</dd><dt>Shipped architectures</dt></div>
              <div><dd>3</dd><dt>Production flagships</dt></div>
              <div><dd>7</dd><dt>Independent builds</dt></div>
            </Motion.dl>

            {/* Interactive Flagship Stage Preview */}
            <Motion.div
              className="wk-hero-stage"
              style={{ y: stageY }}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.0, ease: EASE, delay: 0.35 }}
            >
              <div className="ap-glow" aria-hidden="true" />
              <div className="wk-hero-tabs">
                <div className="ap-segmented" role="tablist" aria-label="Flagship Preview">
                  {HERO_PREVIEWS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={heroPreviewIdx === idx}
                      onClick={() => setHeroPreviewIdx(idx)}
                      className={`ap-seg-btn ${heroPreviewIdx === idx ? "is-active" : ""}`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="wk-hero-frame">
                <div className="ap-browser-bar">
                  <div className="ap-browser-dots" aria-hidden="true">
                    <span /><span /><span />
                  </div>
                  <span className="ap-browser-domain">{activeHeroPreview.domain}</span>
                  <span className="ap-browser-domain">{activeHeroPreview.tag}</span>
                </div>
                <div className="wk-hero-media">
                  <AnimatePresence mode="wait">
                    <Motion.img
                      key={activeHeroPreview.id}
                      src={activeHeroPreview.img}
                      alt={activeHeroPreview.alt}
                      initial={{ opacity: 0.35, scale: 1.01 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.35 }}
                      transition={{ duration: 0.28, ease: EASE }}
                      loading="eager"
                      decoding="async"
                    />
                  </AnimatePresence>
                </div>
              </div>
            </Motion.div>
          </div>
        </section>

        {/* ═════════ 2 · FLAGSHIP INITIATIVES ═════════ */}
        <section id="flagships" className="ap-section ap-section-white" data-nav-theme="light">
          <div className="ap-bounds">
            <p className="ap-kicker">Flagships</p>
            <h2 className="ap-h2">Production &amp; clinical initiatives.</h2>
            <p className="ap-section-sub">
              Three end-to-end platforms engineered for real cohorts, live clinical conversations, and tamper-proof technical evaluations.
            </p>

            <div className="wk-flagship-stack">
              {/* 01 · DV LABS */}
              <article id="dv-labs-platform" className="ap-card">
                <div className="wk-flagship-grid">
                  <div className="wk-flagship-copy">
                    <div className="wk-flagship-meta">
                      <span className="ap-period">
                        <span className="ap-live" aria-hidden="true" />
                        Active system
                      </span>
                      <span className="wk-flagship-kicker">Data Valley · Production Platform</span>
                    </div>
                    <h3 className="wk-flagship-title">DV Labs.</h3>
                    <p className="wk-flagship-quote">Where vision meets execution.</p>
                    <p className="wk-flagship-desc">
                      AI-guided capstone-to-career platform. I own the proctoring engine, the assessment and evaluation platform across six tracks, the AI viva graded against stored model answers, QR-verifiable certificates, the six-stage Project Hub, and the production hardening behind them.
                    </p>

                    <div className="wk-layer-list" role="tablist" aria-label="DV Labs Capabilities">
                      {DV_LABS_LAYERS.map((layer, idx) => (
                        <button
                          key={layer.num}
                          type="button"
                          role="tab"
                          aria-selected={activeDvLayerIdx === idx}
                          onClick={() => setActiveDvLayerIdx(idx)}
                          className={`wk-layer-btn ${activeDvLayerIdx === idx ? "is-active" : ""}`}
                        >
                          <span className="wk-layer-left">
                            <span className="wk-layer-num">{layer.num}</span>
                            <span>{layer.title}</span>
                          </span>
                          <ArrowRight size={14} />
                        </button>
                      ))}
                    </div>

                    <div className="wk-layer-readout">{activeDvLayer.desc}</div>

                    <div className="wk-actions">
                      <Link
                        to={
                          activeDvLayerIdx === 2
                            ? "/work/data-valley-assessment-platform"
                            : "/work/dv-labs-platform"
                        }
                        className="ap-btn ap-btn-primary"
                      >
                        Explore case study <ArrowRight size={15} />
                      </Link>
                      <a
                        href={
                          activeDvLayerIdx === 2
                            ? "https://dv-assesments.vercel.app/"
                            : "https://dvlabs.datavalley.ai/"
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ap-btn ap-btn-secondary"
                      >
                        Visit platform <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>

                  <div className="wk-flagship-visual">
                    <div className="ap-browser">
                      <div className="ap-browser-bar">
                        <div className="ap-browser-dots" aria-hidden="true"><span /><span /><span /></div>
                        <span className="ap-browser-domain">dvlabs.datavalley.ai</span>
                      </div>
                      <div className="ap-browser-frame">
                        <AnimatePresence mode="wait">
                          <Motion.img
                            key={activeDvLayer.num}
                            src={activeDvLayer.img}
                            alt="DV Labs Production Environment"
                            initial={{ opacity: 0.35 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0.35 }}
                            transition={{ duration: 0.25 }}
                          />
                        </AnimatePresence>
                      </div>
                      <div className="ap-browser-foot">
                        <span className="ap-live" aria-hidden="true" />
                        <span>{activeDvLayer.telemetry}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              {/* 02 · DHEERGAYUSH (Dark Contrast Showcase) */}
              <article id="dheergayush-work" className="ap-card-dark">
                <div className="wk-flagship-grid is-reversed">
                  <div className="wk-flagship-copy">
                    <div className="wk-flagship-meta">
                      <span className="ap-period ap-period-dark">
                        <span className="ap-live-blue" aria-hidden="true" />
                        Voice &amp; 2D Avatar
                      </span>
                      <span className="wk-flagship-kicker">Clinical Voice AI · dheergayush.com</span>
                    </div>
                    <h3 className="wk-flagship-title">DHEERGAYUSH.</h3>
                    <p className="wk-flagship-quote">Healthcare interaction. In every language.</p>
                    <p className="wk-flagship-desc">
                      End-to-end 2D interactive doctor avatar powered by GPT-4o-mini, Gemini fallback, SHA-256 TTS audio caching, facial lip-sync, and Telugu/English/Tanglish voice interaction.
                    </p>

                    <div className="wk-layer-list" role="tablist" aria-label="Dheergayush Capabilities">
                      {DHEERGAYUSH_LAYERS.map((layer, idx) => (
                        <button
                          key={layer.num}
                          type="button"
                          role="tab"
                          aria-selected={activeDheerLayerIdx === idx}
                          onClick={() => setActiveDheerLayerIdx(idx)}
                          className={`wk-layer-btn ${activeDheerLayerIdx === idx ? "is-active" : ""}`}
                        >
                          <span className="wk-layer-left">
                            <span className="wk-layer-num">{layer.num}</span>
                            <span>{layer.title}</span>
                          </span>
                          <ArrowRight size={14} />
                        </button>
                      ))}
                    </div>

                    <div className="wk-layer-readout">{activeDheerLayer.desc}</div>

                    <div className="wk-actions">
                      <a
                        href="https://dheergayush.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ap-btn ap-btn-dark-solid"
                      >
                        Visit dheergayush.com <ArrowUpRight size={15} />
                      </a>
                      <button
                        type="button"
                        className="ap-btn ap-btn-ghost"
                        onClick={() => scrollToSection("systems-console")}
                      >
                        Compare architecture <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>

                  <div className="wk-flagship-visual">
                    <div className="ap-browser">
                      <div className="ap-browser-bar">
                        <div className="ap-browser-dots" aria-hidden="true"><span /><span /><span /></div>
                        <span className="ap-browser-domain">dheergayush.com</span>
                      </div>
                      <div className="ap-browser-frame">
                        <img src={dheergayushHeroImg} alt="Dheergayush Clinical Telemedicine Platform" loading="lazy" />
                      </div>
                      <div className="ap-browser-foot">
                        <span className="ap-live-blue" aria-hidden="true" />
                        <span>{activeDheerLayer.telemetry}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              {/* 03 · DV ASSESSMENTS */}
              <article id="data-valley-assessment" className="ap-card">
                <div className="wk-flagship-grid">
                  <div className="wk-flagship-copy">
                    <div className="wk-flagship-meta">
                      <span className="ap-period">
                        <ShieldCheck size={14} color="#34c759" />
                        Zero data loss
                      </span>
                      <span className="wk-flagship-kicker">Enterprise Assessment Engine</span>
                    </div>
                    <h3 className="wk-flagship-title">DV Assessments.</h3>
                    <p className="wk-flagship-quote">40 challenges. Server-authoritative integrity.</p>
                    <p className="wk-flagship-desc">
                      Architected HTTP-only JWT cookie binding, continuous background delta sync (/api/assessment/sync), blur/focus integrity telemetry, and tamper-proof scoring (/api/assessment/submit).
                    </p>

                    <div className="ap-chips" style={{ marginTop: 18 }}>
                      {["Next.js App Router", "React 19", "TypeScript", "MongoDB Atlas", "JWT Cookies"].map((t) => (
                        <span key={t} className="ap-chip">{t}</span>
                      ))}
                    </div>

                    <div className="wk-actions">
                      <Link to="/work/data-valley-assessment-platform" className="ap-btn ap-btn-primary">
                        Explore case study <ArrowRight size={15} />
                      </Link>
                      <a
                        href="https://dv-assesments.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ap-btn ap-btn-secondary"
                      >
                        Launch assessment <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>

                  <div className="wk-flagship-visual">
                    <div className="ap-browser">
                      <div className="ap-browser-bar">
                        <div className="ap-browser-dots" aria-hidden="true"><span /><span /><span /></div>
                        <span className="ap-browser-domain">dv-assesments.vercel.app</span>
                      </div>
                      <div className="ap-browser-frame">
                        <img src={dvAssessmentImg} alt="Data Valley Engineering Assessment Platform" loading="lazy" />
                      </div>
                      <div className="ap-browser-foot">
                        <span className="ap-live" aria-hidden="true" />
                        <span>40 questions · Delta auto-sync</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ═════════ 3 · DARK INTERACTIVE SYSTEMS CONSOLE ═════════ */}
        <section id="systems-console" className="ap-section ap-section-dark" data-nav-theme="dark">
          <div className="ap-bounds">
            <p className="ap-kicker">Systems console</p>
            <h2 className="ap-h2">
              Seven independent architectures.
              <span className="ap-gradient"> One live inspector.</span>
            </h2>
            <p className="ap-section-sub">
              Select any system from the rail to inspect its pipeline, stack, and live deployment.
            </p>

            <div className="ap-console">
              <div className="ap-rail" role="tablist" aria-label="Independent Platforms">
                {INDEPENDENT_SYSTEMS.map((sys, idx) => (
                  <button
                    key={sys.id}
                    id={sys.anchor}
                    type="button"
                    role="tab"
                    aria-selected={activeConsoleIdx === idx}
                    onClick={() => setActiveConsoleIdx(idx)}
                    className={`ap-rail-btn ${activeConsoleIdx === idx ? "is-active" : ""}`}
                  >
                    <span className="wk-rail-copy">
                      <span className="wk-rail-num">{sys.id}</span>
                      <span>
                        <span className="wk-rail-name">{sys.name}</span>
                        <span className="wk-rail-cat">{sys.category}</span>
                      </span>
                    </span>
                    <ArrowRight size={14} />
                  </button>
                ))}
              </div>

              <div className="wk-inspector">
                <AnimatePresence mode="wait">
                  <Motion.div
                    key={activeConsoleSys.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EASE }}
                  >
                    <div className="ap-browser-bar">
                      <div className="ap-browser-dots" aria-hidden="true"><span /><span /><span /></div>
                      <span className="ap-browser-domain">{activeConsoleSys.domain}</span>
                      <span className="ap-browser-domain">{activeConsoleSys.category}</span>
                    </div>

                    <div className="ap-browser-frame">
                      <img src={activeConsoleSys.img} alt={activeConsoleSys.name} />
                    </div>

                    <div className="wk-inspector-body">
                      <h3 className="wk-inspector-title">{activeConsoleSys.name}</h3>
                      <p className="wk-inspector-tagline">{activeConsoleSys.tagline}</p>
                      <p className="wk-inspector-desc">{activeConsoleSys.desc}</p>

                      <div className="wk-steps-row">
                        {activeConsoleSys.steps.map((st) => (
                          <span key={st} className="wk-step-pill">{st}</span>
                        ))}
                      </div>

                      <div className="wk-inspector-foot">
                        <div className="ap-chips">
                          {activeConsoleSys.stack.map((tech) => (
                            <span key={tech} className="ap-chip ap-chip-dark">{tech}</span>
                          ))}
                        </div>

                        <div className="wk-actions" style={{ marginTop: 0 }}>
                          {activeConsoleSys.route && (
                            <button
                              type="button"
                              className="ap-btn ap-btn-dark-solid"
                              onClick={() => navigate(activeConsoleSys.route)}
                            >
                              Case study <ArrowRight size={14} />
                            </button>
                          )}
                          {activeConsoleSys.live && (
                            <a
                              href={activeConsoleSys.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ap-btn ap-btn-ghost"
                            >
                              Live <ArrowUpRight size={14} />
                            </a>
                          )}
                          {activeConsoleSys.source && (
                            <a
                              href={activeConsoleSys.source}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ap-btn ap-btn-ghost"
                            >
                              Source <ExternalLink size={13} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </Motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════ 4 · FILTERABLE ARCHITECTURE GALLERY ═════════ */}
        <section className="ap-section ap-section-pearl" data-nav-theme="light">
          <div className="ap-bounds">
            <div className="ap-section-head-split">
              <div>
                <p className="ap-kicker">All builds</p>
                <h2 className="ap-h2">Every architecture, up close.</h2>
              </div>

              <div className="ap-segmented" role="tablist" aria-label="Filter projects">
                {[
                  { id: "all", label: "All Systems (07)" },
                  { id: "ai", label: "Applied AI & NLP (05)" },
                  { id: "spatial", label: "3D & Full-Stack (02)" },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === f.id}
                    onClick={() => setActiveFilter(f.id)}
                    className={`ap-seg-btn ${activeFilter === f.id ? "is-active" : ""}`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="ap-bento-3">
              {filteredGridSystems.map((item) => (
                <article key={item.id} className="wk-card">
                  <div className="wk-card-head">
                    <div>
                      <span className="wk-card-cat">{item.id} · {item.category}</span>
                      <h3 className="wk-card-title">{item.name}</h3>
                    </div>
                    <button
                      type="button"
                      className="wk-plus-btn"
                      onClick={() => setInspectSpec(item)}
                      aria-label={`Inspect ${item.name} specification`}
                      title="Quick inspect specification"
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  <div className="wk-card-media" onClick={() => setInspectSpec(item)}>
                    <img src={item.img} alt={item.name} loading="lazy" />
                  </div>

                  <p className="wk-card-tagline">{item.tagline}</p>

                  <div className="wk-card-foot">
                    {item.route ? (
                      <Link to={item.route} className="ap-text-link" style={{ fontSize: 15 }}>
                        Case study <ArrowRight size={14} />
                      </Link>
                    ) : (
                      <a
                        href={item.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ap-text-link"
                        style={{ fontSize: 15 }}
                      >
                        Repository <ArrowUpRight size={14} />
                      </a>
                    )}
                    {item.live && (
                      <a
                        href={item.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ap-text-link"
                        style={{ fontSize: 14, color: "#6e6e73" }}
                      >
                        Live <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════ 5 · SPEC ARCHIVE & ARCHITECTURAL LESSONS ═════════ */}
        <section className="ap-section ap-section-white" data-nav-theme="light">
          <div className="ap-bounds">
            <p className="ap-kicker">Synthesis &amp; archive</p>
            <h2 className="ap-h2">Foundations and lessons.</h2>

            <div className="ap-specs">
              <div className="ap-spec">
                <h3 className="ap-spec-label">
                  Earlier experiments
                  <span className="ap-spec-sub">Historical progression</span>
                </h3>
                <div className="ap-spec-body ap-bento-2" style={{ marginTop: 0 }}>
                  <article className="ap-bento-card">
                    <span className="ap-card-kicker">Machine Learning</span>
                    <h4 className="ap-card-title">Health Prediction</h4>
                    <p className="ap-card-desc">
                      Scikit-learn diagnostic prediction pipeline resolving cardiovascular risk signals across medical datasets.
                    </p>
                    <a
                      href={`${socialLinks.github.url}/Heart-Disease-Prediction`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ap-card-meta"
                    >
                      Python · Flask · Scikit-Learn <ArrowUpRight size={14} />
                    </a>
                  </article>

                  <article className="ap-bento-card">
                    <span className="ap-card-kicker">Enterprise Automation</span>
                    <h4 className="ap-card-title">Smart Leave</h4>
                    <p className="ap-card-desc">
                      Microsoft Power Platform automated workflow resolving multi-day administrative leave approval chains.
                    </p>
                    <span className="ap-card-meta" style={{ color: "#6e6e73" }}>
                      Power Automate · Power Platform
                    </span>
                  </article>
                </div>
              </div>

              <div id="lessons-titanium" className="ap-spec">
                <h3 className="ap-spec-label">
                  What the work taught me
                  <span className="ap-spec-sub">Architectural synthesis</span>
                </h3>
                <div className="ap-spec-body ap-bento-3" style={{ marginTop: 0 }}>
                  {LESSONS.map((ls) => {
                    const LessonIcon = ls.icon;
                    return (
                      <article key={ls.title} className={`ap-bento-card tone-${ls.tone}`}>
                        <span className="ap-icon-tile">
                          <LessonIcon size={20} strokeWidth={2} />
                        </span>
                        <span className="ap-card-kicker">{ls.kicker}</span>
                        <h4 className="ap-card-title">{ls.title}</h4>
                        <p className="ap-card-desc">{ls.desc}</p>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════ 5.5 · KNOWLEDGE TRANSFER (FIELD DELIVERY) ═════════ */}
        <section id="knowledge-transfer" className="ap-section ap-section-pearl" data-nav-theme="light">
          <div className="ap-bounds">
            <Motion.div
              className="ap-section-head-split"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <div>
                <p className="ap-kicker">
                  <span className="ap-live" aria-hidden="true" /> Knowledge transfer
                </p>
                <h2 className="ap-h2">
                  The work also ships
                  <span className="ap-gradient"> in lecture halls.</span>
                </h2>
              </div>
              <p className="ap-section-sub wk-kt-sub">
                {KNOWLEDGE_TRANSFER.role} · {KNOWLEDGE_TRANSFER.dates}
                <br />
                {KNOWLEDGE_TRANSFER.department}, {KNOWLEDGE_TRANSFER.location}.
              </p>
            </Motion.div>

            <Motion.div
              className="wk-kt-grid"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
            >
              <div className="wk-kt-copy">
                <span className="ap-chip ap-chip-outline">{KNOWLEDGE_TRANSFER.role}</span>
                <h3 className="wk-kt-title">{KNOWLEDGE_TRANSFER.title}</h3>
                <p className="wk-kt-org">{KNOWLEDGE_TRANSFER.institution}</p>
                <p className="wk-kt-desc">{KNOWLEDGE_TRANSFER.desc}</p>

                <div className="wk-kt-stats">
                  {KNOWLEDGE_TRANSFER.stats.map((st) => {
                    const StatIcon = st.icon;
                    return (
                      <div key={st.label} className="wk-kt-stat">
                        <span className="wk-kt-stat-icon">
                          <StatIcon size={16} strokeWidth={2} aria-hidden="true" />
                        </span>
                        <span className="wk-kt-stat-val">{st.value}</span>
                        <span className="wk-kt-stat-lbl">{st.label}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="ap-ctas" style={{ marginTop: 26 }}>
                  <Link to="/experience#genai-workshop" className="ap-btn ap-btn-primary">
                    <FileText size={15} /> See the full record
                  </Link>
                  <Link to="/experience#field-theater" className="ap-text-link">
                    All campus engagements <ChevronRight size={16} strokeWidth={2.2} />
                  </Link>
                </div>
              </div>

              <div className="wk-kt-media">
                {KNOWLEDGE_TRANSFER.media.map((mItem) => (
                  <figure
                    key={mItem.caption}
                    className={`wk-kt-shot ${mItem.wide ? "is-wide" : ""} ${
                      mItem.src === workshopLetterImg ? "is-doc" : ""
                    }`}
                  >
                    <img src={mItem.src} alt={mItem.alt} loading="lazy" decoding="async" />
                    <figcaption>{mItem.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </Motion.div>

            <div className="wk-kt-modules">
              {KNOWLEDGE_TRANSFER.modules.map((mod, idx) => (
                <Motion.article
                  key={mod.num}
                  className={`ap-bento-card ap-bento-card-white tone-${mod.tone}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.05 * idx }}
                >
                  <span className="wk-kt-mod-num">{mod.num}</span>
                  <h4 className="ap-card-title">{mod.title}</h4>
                  <p className="ap-card-desc">{mod.desc}</p>
                </Motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════ 6 · CLOSING ═════════ */}
        <section className="ap-closing" data-nav-theme="dark">
          <div className="ap-bounds">
            <h2 className="ap-closing-title">
              Ten architectures.
              <span className="ap-gradient"> One continuing question.</span>
            </h2>
            <p className="ap-closing-sub">
              How do you turn intelligence into resilient systems people trust every day?
            </p>
            <div className="ap-closing-links">
              <Link to="/experience" className="ap-btn ap-btn-primary">
                Explore experience
              </Link>
              <Link to="/resume" className="ap-btn ap-btn-ghost">
                View résumé
              </Link>
              <Link to="/connect" className="ap-text-link ap-text-link-dark">
                Start a conversation <ChevronRight size={16} strokeWidth={2.2} />
              </Link>
            </div>
          </div>
        </section>

        <BrandSignature />

        {/* Quick-Inspect Specification Modal */}
        <AnimatePresence>
          {inspectSpec && (
            <Motion.div
              className="ap-modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setInspectSpec(null)}
            >
              <Motion.div
                className="ap-modal-card"
                role="dialog"
                aria-modal="true"
                aria-label={`${inspectSpec.name} architecture specification`}
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 12 }}
                transition={{ duration: 0.25, ease: EASE }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="wk-card-head">
                  <div>
                    <span className="wk-card-cat">{inspectSpec.id} · {inspectSpec.category}</span>
                    <h3 className="wk-card-title" style={{ fontSize: 28 }}>{inspectSpec.name}</h3>
                  </div>
                  <button
                    type="button"
                    className="ap-modal-close"
                    onClick={() => setInspectSpec(null)}
                    aria-label="Close modal"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="wk-modal-media">
                  <img src={inspectSpec.img} alt={inspectSpec.name} />
                </div>

                <div className="wk-modal-cols">
                  <div>
                    <h4>CHALLENGE</h4>
                    <p>{inspectSpec.challenge}</p>
                  </div>
                  <div>
                    <h4>ARCHITECTURE</h4>
                    <p>{inspectSpec.solution}</p>
                  </div>
                </div>

                <div className="ap-chips" style={{ marginBottom: 22 }}>
                  {inspectSpec.stack.map((t) => (
                    <span key={t} className="ap-chip">{t}</span>
                  ))}
                </div>

                <div className="wk-actions" style={{ marginTop: 0 }}>
                  {inspectSpec.route && (
                    <button
                      type="button"
                      className="ap-btn ap-btn-primary"
                      onClick={() => {
                        const target = inspectSpec.route;
                        setInspectSpec(null);
                        navigate(target);
                      }}
                    >
                      Open case study <ArrowRight size={15} />
                    </button>
                  )}
                  {inspectSpec.live && (
                    <a
                      href={inspectSpec.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ap-btn ap-btn-secondary"
                    >
                      Visit live system <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </Motion.div>
            </Motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
