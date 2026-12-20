import React, { useState, useEffect, useRef } from "react";
import { m as Motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "framer-motion";
import {
  X,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  FileText,
  Terminal,
  Brain,
  ShieldCheck,
  Users,
  Check,
  Eye,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import BrandSignature from "../components/BrandSignature";
import AppreciationLetterModal from "../components/AppreciationLetterModal";
import "../styles/ApplePages.css";
import "../styles/Experience.css";

import studyOwlCert from "../assets/cert-studyowl.png";
import blackbucksCert from "../assets/cert-blackbucks.png";
import smartBridgeCert from "../assets/cert-smartbridge.png";
import helsonCert from "../assets/cert-helson.png";
import paceImg from "../assets/pace.jpg";
import datavalleyImg from "../assets/datascience coruse compltetion.jpeg";
import pbrTalkPhoto from "../assets/pbr-vits-ai-talk.jpg";
import pbrLetterImg from "../assets/pbr-vits-appreciation-letter.png";
import dvAssessmentImg from "../assets/datavalley-assessment-platform.png";
import dvLabsHeroImg from "../assets/dvlabs-hero.jpg";

const EASE = [0.16, 1, 0.3, 1];

const ROLE_PILLARS = [
  {
    id: "01",
    tab: "Engineering",
    tone: "blue",
    icon: Terminal,
    title: "DV Labs Product Engineering",
    role: "Developer & AI Solutions · Data Valley",
    desc: "Designing and engineering full-stack web modules with Next.js App Router, React 19, TypeScript, and MongoDB Atlas, powering milestone-locked capstone pipelines and AI viva defense.",
    telemetry: "Next.js 15 · MongoDB Atlas · Viva Workflows",
    img: dvLabsHeroImg,
    stack: ["Next.js", "React 19", "TypeScript", "MongoDB Atlas"],
  },
  {
    id: "02",
    tab: "Assessment",
    tone: "purple",
    icon: ShieldCheck,
    title: "Assessment & Evaluation Canvas",
    role: "End-to-End Platform Architect",
    desc: "Built 40-question synchronized testing UI, HTTP-only JWT session binding, continuous background delta auto-sync (/api/assessment/sync), and server-authoritative evaluation.",
    telemetry: "Delta Sync · Proctored · Server Scoring",
    img: dvAssessmentImg,
    stack: ["JWT Auth", "REST Sync", "Next.js", "Server Scoring"],
  },
  {
    id: "03",
    tab: "Training",
    tone: "green",
    icon: Brain,
    title: "Data Science & Applied AI Cohorts",
    role: "Technical Educator · Data Valley",
    desc: "Delivering project-based engineering cohorts across Python, Pandas, NumPy, Scikit-learn, Deep Learning, NLP, RAG architectures, and Generative AI workflows.",
    telemetry: "Python · ML / DL · Generative AI",
    img: datavalleyImg,
    stack: ["Python", "Scikit-learn", "Deep Learning", "Generative AI"],
  },
  {
    id: "04",
    tab: "Outreach",
    tone: "orange",
    icon: Users,
    title: "Campus Keynotes & Workshops",
    role: "Invited Technical Speaker",
    desc: "Leading intensive campus training workshops (150–300+ students at PACE Ongole) and technical sessions on AI innovation (PBR VITS Kavali, honored by IQAC letter).",
    telemetry: "300+ Students · IQAC Appreciated",
    img: pbrTalkPhoto,
    stack: ["Prompt Engineering", "Agentic AI", "System Architecture"],
  },
];

const FIELD_STAGES = [
  {
    id: "pbr",
    label: "PBR VITS Talk",
    badge: "Invited Technical Talk",
    institution: "P.B.R. Visvodaya Institute of Technology & Science (Autonomous)",
    location: "Kavali · October 2026",
    headline: "AI Innovation & Startup Opportunities",
    summary:
      "Addressed final-year CSE (AI/ML & Data Science) cohorts on applied RAG architectures, LLM deployment economics, and building resilient startup systems—recognized via official IQAC Letter of Appreciation.",
    metrics: [
      { label: "Audience", value: "IV-Year CSE & AI" },
      { label: "Recognition", value: "Official IQAC Letter" },
    ],
    img: pbrTalkPhoto,
    imgAlt: "Technical talk at PBR VITS Kavali",
    docImg: pbrLetterImg,
    hasLetterModal: true,
    pillars: [
      "Real-world AI innovation & startup viability",
      "Applied ML/NLP & RAG system economics",
      "Career architecture & portfolio signals",
      "Production deployment beyond tutorials",
    ],
  },
  {
    id: "pace",
    label: "PACE Workshop",
    badge: "One-Week Hands-On Workshop",
    institution: "PACE Institute of Technology & Sciences",
    location: "Ongole, Andhra Pradesh",
    headline: "Generative AI & Prompt Engineering Bootcamp",
    summary:
      "Led an intensive week-long applied workshop for 150–300+ engineering students covering structured prompting, RAG context retrieval, AI agent workflows, and rapid product prototyping.",
    metrics: [
      { label: "Cohort scale", value: "150–300+ Students" },
      { label: "Format", value: "Hands-On Labs" },
    ],
    img: paceImg,
    imgAlt: "Generative AI workshop at PACE Ongole",
    docImg: null,
    hasLetterModal: false,
    pillars: [
      "Deterministic prompt frameworks",
      "Tool calling & multi-step agent loops",
      "Live Python & LLM API integration",
      "Student capstone concept validation",
    ],
  },
  {
    id: "dv",
    label: "Data Valley Batch",
    badge: "Industry Training Practice",
    institution: "Data Valley Training, Placements & IT Solutions",
    location: "Vijayawada · Aug 2026 – Present",
    headline: "Full-Stack Engineering & Applied Data Science Mentorship",
    summary:
      "Bridging software development and structured cohort delivery—guiding students through Python backends, MongoDB schemas, machine learning baselines, and capstone viva defenses.",
    metrics: [
      { label: "Tenure", value: "Aug 2026 – Present" },
      { label: "Focus", value: "Code + AI Cohorts" },
    ],
    img: datavalleyImg,
    imgAlt: "Data Valley Data Science and AI batch completion",
    docImg: null,
    hasLetterModal: false,
    pillars: [
      "Python, Pandas & feature engineering",
      "FastAPI, Flask & React full-stack labs",
      "Capstone milestone reviews & debugging",
      "Technical interview readiness",
    ],
  },
];

const INTERNSHIPS = [
  {
    company: "StudyOwl Education Pvt. Ltd.",
    role: "Software Development Intern",
    period: "Jan – Apr 2025",
    desc: "Developed RESTful APIs, authentication modules, and backend services using Node.js, Express.js, and MongoDB alongside reusable frontend UI.",
    cert: studyOwlCert,
    label: "StudyOwl Software Development Internship Certificate",
  },
  {
    company: "Blackbucks",
    role: "Machine Learning Intern (Remote)",
    period: "May – Jun 2024",
    desc: "Built structured Python data preprocessing, cleaning, and feature engineering pipelines with Pandas, NumPy, and Scikit-learn.",
    cert: blackbucksCert,
    label: "Blackbucks Machine Learning Internship Certificate",
  },
  {
    company: "SmartBridge",
    role: "Software Engineering Intern",
    period: "2024",
    desc: "Engineered CNN computer vision models with TensorFlow/Keras and exposed inference endpoints through Flask.",
    cert: smartBridgeCert,
    label: "SmartBridge Software Engineering Internship Certificate",
  },
  {
    company: "Helson",
    role: "Enterprise Automation Intern",
    period: "2024",
    desc: "Built automated multi-step organizational workflow systems with Microsoft PowerApps and Power Automate.",
    cert: helsonCert,
    label: "Helson Enterprise Automation Certificate",
  },
];

function ArtifactViewer({ isOpen, onClose, imgSrc, imgAlt }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <Motion.div
          className="ap-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Verified artifact viewer"
        >
          <Motion.div
            className="ap-modal-card"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.25, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <span className="ap-card-kicker">Verified artifact</span>
              <button type="button" className="ap-modal-close" onClick={onClose} aria-label="Close viewer">
                <X size={18} />
              </button>
            </div>
            <img src={imgSrc} alt={imgAlt} className="exp-modal-img" />
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Experience() {
  const heroRef = useRef(null);
  const reduce = useReducedMotion();

  const [activeIdentity, setActiveIdentity] = useState("dual");
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [activeFieldIdx, setActiveFieldIdx] = useState(0);
  const [viewerState, setViewerState] = useState({ isOpen: false, src: "", alt: "" });
  const [isLetterModalOpen, setIsLetterModalOpen] = useState(false);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const cardY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -32]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const openViewer = (src, alt) => setViewerState({ isOpen: true, src, alt });
  const closeViewer = () => setViewerState((prev) => ({ ...prev, isOpen: false }));

  const rise = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, ease: EASE, delay },
  });

  const currentPillar = ROLE_PILLARS[activePillarIdx];
  const currentField = FIELD_STAGES[activeFieldIdx];

  return (
    <>
      <SEO
        title="Experience | TheNameIsBhagavan"
        description="Professional engineering & technical training experience of Siva Satya Sai Bhagavan Gopalajosyula (TheNameIsBhagavan) at Data Valley Training, Placements & IT Solutions."
        keywords="Bhagavan Experience, Developer and Data Science Trainer, Data Valley, PBR VITS, PACE Ongole"
      />

      <ArtifactViewer
        isOpen={viewerState.isOpen}
        onClose={closeViewer}
        imgSrc={viewerState.src}
        imgAlt={viewerState.alt}
      />

      <AppreciationLetterModal
        isOpen={isLetterModalOpen}
        onClose={() => setIsLetterModalOpen(false)}
      />

      <div className="ap-page">
        {/* ═════════ 1 · SPLIT HERO WITH LIVE ROLE SPOTLIGHT ═════════ */}
        <section ref={heroRef} className="ap-hero-wrap" data-nav-theme="light">
          <div className="ap-hero-split">
            <div>
              <Motion.p className="ap-eyebrow" {...rise(0.05)}>
                <span className="ap-live" aria-hidden="true" />
                Data Valley · Vijayawada · Aug 2026 – Present
              </Motion.p>

              <h1 className="ap-hero-title">
                <Motion.span className="ap-line" {...rise(0.12)}>Engineering systems.</Motion.span>
                <Motion.span className="ap-line ap-gradient" {...rise(0.22)}>Teaching how they work.</Motion.span>
              </h1>

              <Motion.p className="ap-hero-sub" {...rise(0.32)}>
                Combining full-stack product engineering (DV Labs, FastAPI, Next.js 15, MongoDB) with structured cohort instruction in Python, Machine Learning, and Generative AI.
              </Motion.p>

              <Motion.div style={{ marginTop: 26 }} {...rise(0.4)}>
                <div className="ap-segmented" role="tablist" aria-label="Practice Identity">
                  {[
                    { id: "dual", label: "Combined Practice" },
                    { id: "eng", label: "Software & AI Engineering" },
                    { id: "edu", label: "Technical Education" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={activeIdentity === item.id}
                      onClick={() => {
                        setActiveIdentity(item.id);
                        if (item.id === "eng") setActivePillarIdx(0);
                        if (item.id === "edu") setActivePillarIdx(2);
                      }}
                      className={`ap-seg-btn ${activeIdentity === item.id ? "is-active" : ""}`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </Motion.div>

              <Motion.div className="ap-ctas" {...rise(0.46)}>
                <a className="ap-btn ap-btn-primary" href="#role-console">
                  Inspect practice
                </a>
                <Link className="ap-btn ap-btn-secondary" to="/resume">
                  View résumé
                </Link>
              </Motion.div>

              <Motion.dl className="ap-stats" {...rise(0.54)}>
                <div><dd>300+</dd><dt>Students trained</dt></div>
                <div><dd>IQAC</dd><dt>Official recognition</dt></div>
                <div><dd>4</dd><dt>Verified internships</dt></div>
              </Motion.dl>
            </div>

            <Motion.div
              className="ap-stage-shell"
              style={{ y: cardY }}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.0, ease: EASE, delay: 0.25 }}
            >
              <div className="ap-glow" aria-hidden="true" />
              <div className="exp-hero-card">
                <div className="exp-hero-media">
                  <AnimatePresence mode="wait">
                    <Motion.img
                      key={currentPillar.id}
                      src={currentPillar.img}
                      alt={currentPillar.title}
                      initial={{ opacity: 0.35 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0.35 }}
                      transition={{ duration: 0.25 }}
                    />
                  </AnimatePresence>
                </div>
                <div className="exp-media-bar">
                  <span className="ap-live" aria-hidden="true" />
                  <span>{currentPillar.telemetry}</span>
                </div>

                <div className="exp-hero-card-body">
                  <span className="exp-hero-card-kicker">{currentPillar.role}</span>
                  <h2 className="exp-hero-card-title">{currentPillar.title}</h2>
                  <p className="exp-hero-card-desc">{currentPillar.desc}</p>
                  <div className="ap-chips" style={{ marginTop: 14 }}>
                    {currentPillar.stack.map((tech) => (
                      <span key={tech} className="ap-chip">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Motion.div>
          </div>
        </section>

        {/* ═════════ 2 · PRIMARY PRACTICE PILLARS ═════════ */}
        <section id="role-console" className="ap-section ap-section-white" data-nav-theme="light">
          <div className="ap-bounds">
            <p className="ap-kicker">Primary practice</p>
            <h2 className="ap-h2">Developer &amp; Data Science Trainer.</h2>
            <p className="ap-section-sub">
              Data Valley Training, Placements &amp; IT Solutions, Vijayawada · August 2026 – Present. Select any pillar to inspect deliverables.
            </p>

            <div className="ap-bento-4" role="tablist" aria-label="Role Pillars">
              {ROLE_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isSelected = activePillarIdx === idx;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActivePillarIdx(idx)}
                    className={`ap-bento-card ap-bento-card-clickable tone-${pillar.tone} ${isSelected ? "is-active" : ""}`}
                  >
                    <span className="ap-icon-tile">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <span className="ap-card-kicker">{pillar.id} · {pillar.tab}</span>
                    <h3 className="ap-card-title">{pillar.title}</h3>
                    <span className="ap-card-meta">
                      {isSelected ? "Active pillar" : "Inspect pillar"} <ArrowRight size={13} />
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <Motion.div
                key={currentPillar.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="ap-card exp-role-detail"
              >
                <div>
                  <span className="ap-card-kicker">{currentPillar.role}</span>
                  <h3 className="ap-h2" style={{ fontSize: "clamp(26px, 3vw, 36px)", marginTop: 6 }}>
                    {currentPillar.title}
                  </h3>
                  <p className="ap-section-sub" style={{ fontSize: 17, marginTop: 12 }}>
                    {currentPillar.desc}
                  </p>

                  <div className="ap-chips" style={{ marginTop: 18 }}>
                    {currentPillar.stack.map((tech) => (
                      <span key={tech} className="ap-chip">{tech}</span>
                    ))}
                  </div>

                  <div className="ap-ctas" style={{ marginTop: 22 }}>
                    <Link to="/work/dv-labs-platform" className="ap-btn ap-btn-primary">
                      Inspect DV Labs <ArrowRight size={15} />
                    </Link>
                    <a
                      href="https://dvlabs.datavalley.ai/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ap-btn ap-btn-secondary"
                    >
                      Visit platform <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>

                <div>
                  <div className="exp-role-media">
                    <img src={currentPillar.img} alt={currentPillar.title} />
                  </div>
                  <div className="exp-media-bar">
                    <span className="ap-live" aria-hidden="true" />
                    <span>{currentPillar.telemetry}</span>
                  </div>
                </div>
              </Motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* ═════════ 3 · DARK FIELD IMPACT THEATER ═════════ */}
        <section id="field-theater" className="ap-section ap-section-dark" data-nav-theme="dark">
          <div className="ap-bounds">
            <div className="ap-section-head-split">
              <div>
                <p className="ap-kicker">Academic outreach</p>
                <h2 className="ap-h2">
                  Evidence across institutions.
                  <span className="ap-gradient"> Documented in the field.</span>
                </h2>
              </div>

              <div className="ap-segmented" role="tablist" aria-label="Field Stage Selector">
                {FIELD_STAGES.map((st, idx) => (
                  <button
                    key={st.id}
                    type="button"
                    role="tab"
                    aria-selected={activeFieldIdx === idx}
                    onClick={() => setActiveFieldIdx(idx)}
                    className={`ap-seg-btn ${activeFieldIdx === idx ? "is-active" : ""}`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <Motion.div
                key={currentField.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE }}
                className="exp-field-grid"
              >
                <div>
                  <button
                    type="button"
                    className="exp-photo-btn"
                    onClick={() => openViewer(currentField.img, currentField.imgAlt)}
                    aria-label={`Inspect ${currentField.institution} photo`}
                  >
                    <img src={currentField.img} alt={currentField.imgAlt} />
                    <span className="exp-zoom-pill">
                      <Eye size={14} /> View photo
                    </span>
                  </button>
                </div>

                <div>
                  <span className="ap-period ap-period-dark">
                    <span className="ap-live-blue" aria-hidden="true" />
                    {currentField.badge}
                  </span>
                  <h3 className="exp-field-title">{currentField.headline}</h3>
                  <p className="exp-field-org">
                    {currentField.institution} · {currentField.location}
                  </p>
                  <p className="exp-field-summary">{currentField.summary}</p>

                  <div className="exp-metrics-row">
                    {currentField.metrics.map((mItem) => (
                      <div key={mItem.label} className="exp-metric-box">
                        <span className="exp-metric-val">{mItem.value}</span>
                        <span className="exp-metric-lbl">{mItem.label}</span>
                      </div>
                    ))}
                  </div>

                  <ul className="exp-pillars-list">
                    {currentField.pillars.map((p) => (
                      <li key={p}>
                        <Check size={15} strokeWidth={2.4} aria-hidden="true" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>

                  {currentField.hasLetterModal && (
                    <div className="ap-ctas" style={{ marginTop: 24 }}>
                      <button
                        type="button"
                        onClick={() => setIsLetterModalOpen(true)}
                        className="ap-btn ap-btn-dark-solid"
                      >
                        <FileText size={15} /> View IQAC appreciation letter
                      </button>
                      <button
                        type="button"
                        onClick={() => openViewer(currentField.docImg, "Official PBR VITS Letter")}
                        className="ap-btn ap-btn-ghost"
                      >
                        Inspect document <ExternalLink size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </Motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* ═════════ 4 · VERIFIED INTERNSHIPS (SPEC RECORD LAYOUT) ═════════ */}
        <section id="internships" className="ap-section ap-section-pearl" data-nav-theme="light">
          <div className="ap-bounds">
            <p className="ap-kicker">Foundational internships (2024 – 2025)</p>
            <h2 className="ap-h2">Verified engineering credentials.</h2>

            <div className="ap-specs">
              {INTERNSHIPS.map((item) => (
                <div key={item.company} className="ap-spec">
                  <div>
                    <h3 className="ap-spec-label">{item.company}</h3>
                    <span className="ap-spec-sub">{item.role}</span>
                    <div style={{ marginTop: 12 }}>
                      <span className="ap-period">{item.period}</span>
                    </div>
                  </div>

                  <div className="ap-spec-body exp-intern-body">
                    <p className="exp-intern-desc">{item.desc}</p>
                    <button
                      type="button"
                      className="exp-cert-thumb"
                      onClick={() => openViewer(item.cert, item.label)}
                      aria-label={`Inspect ${item.label}`}
                    >
                      <img src={item.cert} alt={item.label} loading="lazy" />
                      <span className="exp-cert-caption">
                        <span>View certificate</span>
                        <ArrowUpRight size={14} />
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════ 5 · CLOSING ═════════ */}
        <section className="ap-closing" data-nav-theme="dark">
          <div className="ap-bounds">
            <h2 className="ap-closing-title">
              Engineering depth.
              <span className="ap-gradient"> Educational rigor.</span>
            </h2>
            <p className="ap-closing-sub">
              Still building software. Still mentoring the next generation of builders.
            </p>
            <div className="ap-closing-links">
              <Link to="/work" className="ap-btn ap-btn-primary">
                Explore systems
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
      </div>
    </>
  );
}
