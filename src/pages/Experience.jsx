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
  CalendarDays,
  Sparkles,
  GraduationCap,
  Award,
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
import pbrWorkshopSessionImg from "../assets/pbr-vits-workshop-session.webp";
import pbrWorkshopHallImg from "../assets/pbr-vits-workshop-hall.webp";
import pbrWorkshopLetterImg from "../assets/pbr-vits-workshop-letter.webp";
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
    desc: "Owning the proctoring, assessment, AI viva, certificate and Project Hub systems inside DV Labs \u2014 Next.js App Router, React 19, TypeScript and MongoDB Atlas, hardened with a 122-check security suite and first-load JS cut from 666 KB to 82 KB.",
    telemetry: "6 systems \u00b7 122 security checks \u00b7 666\u219282 KB",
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
    desc: "Built the proctored evaluation canvas: 600+ questions across six tracks, MediaPipe vision and audio integrity sentinels, server-allocated timers, delta auto-sync, and server-authoritative scoring and strikes.",
    telemetry: "600+ Questions \u00b7 MediaPipe Proctoring \u00b7 Server Scoring",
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
    desc: "Resource person for a three-day Prompt Engineering & Generative AI Tools workshop at PBR VITS Kavali (Dec 2026), intensive campus training at PACE Ongole (150\u2013300+ students), and invited AI innovation talks \u2014 twice honoured with IQAC letters.",
    telemetry: "3-Day Workshop \u00b7 2\u00d7 IQAC Appreciated",
    img: pbrWorkshopSessionImg,
    stack: ["Prompt Engineering", "Agentic AI", "System Architecture"],
  },
];

const LETTER_DOCS = {
  pbrTalk: {
    imgSrc: "/images/experience/pbr-vits-appreciation-letter.png",
    downloadSrc: "/images/experience/pbr-vits-appreciation-letter.jpg",
    title: "PBR VITS Appreciation Letter",
    meta: "IQAC \u00b7 October 10, 2026",
    alt: "Official Letter of Appreciation issued by the Internal Quality Assurance Cell, PBR VITS Kavali, for the AI Innovation and Startup Opportunities technical talk",
  },
  pbrWorkshop: {
    imgSrc: "/images/experience/pbr-vits-workshop-letter.webp",
    downloadSrc: "/images/experience/pbr-vits-workshop-letter.webp",
    title: "PBR VITS Workshop Appreciation Letter",
    meta: "IQAC \u00b7 December 24, 2026",
    alt: "Official Letter of Appreciation issued by the Internal Quality Assurance Cell, PBR VITS Kavali, recognising Mr. Bhagavan G as resource person for the three-day workshop on Prompt Engineering and Generative AI Tools",
  },
};

/* Canonical record \u2014 3-day resource-person workshop, PBR VITS Kavali */
const GENAI_WORKSHOP = {
  id: "pbr-genai-workshop",
  eyebrow: "Latest field record",
  badge: "Resource Person \u00b7 22\u201324 December 2026",
  title: "Prompt Engineering & Generative AI Tools",
  institution: "P.B.R. Visvodaya Institute of Technology & Science (Autonomous)",
  accreditation: "Affiliated to JNTUA \u00b7 Approved by AICTE \u00b7 Accredited by NAAC",
  department: "Department of Artificial Intelligence & Machine Learning",
  location: "Kavali, S.P.S.R. Nellore Dist., Andhra Pradesh",
  summary:
    "Three consecutive days as invited Resource Person \u2014 taking a full hall of engineering students and faculty from prompt fundamentals through structured prompting patterns, production generative AI tooling, and applied build exercises.",
  stats: [
    { icon: CalendarDays, value: "3 Days", label: "22\u201324 Dec 2026" },
    { icon: GraduationCap, value: "Students & Faculty", label: "AI&ML Department" },
    { icon: Award, value: "IQAC Letter", label: "Official appreciation" },
  ],
  days: [
    {
      key: "d1",
      tab: "Day 01",
      num: "01",
      title: "Prompt engineering foundations",
      desc: "How large language models actually read an instruction \u2014 tokens, context windows, system framing, and why a precise prompt outperforms a longer one.",
      img: pbrWorkshopSessionImg,
      imgAlt:
        "Bhagavan addressing engineering students during the Prompt Engineering and Generative AI Tools workshop at PBR VITS, Kavali",
      points: ["Tokens & context windows", "System vs. user framing", "Instruction precision over length"],
    },
    {
      key: "d2",
      tab: "Day 02",
      num: "02",
      title: "Structured prompting patterns",
      desc: "Role conditioning, few-shot exemplars, chain-of-thought decomposition, structured output contracts, and disciplined mitigation of hallucination and edge cases.",
      img: pbrWorkshopHallImg,
      imgAlt:
        "Full lecture hall of students and faculty attending the three-day Generative AI workshop at PBR VITS, Kavali",
      points: ["Few-shot & role conditioning", "JSON output contracts", "Edge-case & hallucination control"],
    },
    {
      key: "d3",
      tab: "Day 03",
      num: "03",
      title: "Generative AI tooling in practice",
      desc: "Working hands-on with production GenAI tools and APIs \u2014 assisted coding, document and image workflows, and assembling prompts into repeatable project pipelines.",
      img: pbrWorkshopSessionImg,
      imgAlt:
        "Hands-on generative AI tooling session with students at PBR VITS, Kavali",
      points: ["LLM APIs & assisted coding", "Document & image workflows", "Reusable prompt pipelines"],
    },
  ],
  gallery: [
    {
      src: pbrWorkshopSessionImg,
      alt: "Bhagavan delivering the Prompt Engineering and Generative AI Tools workshop at PBR VITS, Kavali on 22 December 2026",
      caption: "Day one \u00b7 Kavali, 22 Dec 2026",
    },
    {
      src: pbrWorkshopHallImg,
      alt: "Students and faculty seated through the full three-day Generative AI workshop hall at PBR VITS, Kavali",
      caption: "Full hall \u00b7 students & faculty",
    },
    {
      src: pbrWorkshopLetterImg,
      alt: "IQAC Letter of Appreciation from PBR VITS Kavali dated 24 December 2026",
      caption: "IQAC letter \u00b7 24 Dec 2026",
    },
  ],
  letterQuote:
    "The session was highly informative and greatly enriched the knowledge of our students and faculty.",
  letterAttrib: "Internal Quality Assurance Cell (IQAC) \u00b7 PBR VITS, Kavali \u00b7 24 December 2026",
};

const FIELD_STAGES = [
  {
    id: "pbr-workshop",
    label: "PBR VITS Workshop",
    badge: "Three-Day Resource Person Workshop",
    institution: "P.B.R. Visvodaya Institute of Technology & Science (Autonomous)",
    location: "Kavali \u00b7 22\u201324 December 2026",
    headline: "Prompt Engineering & Generative AI Tools",
    summary:
      "Invited as Resource Person by the Department of Artificial Intelligence & Machine Learning for a three-day workshop spanning prompt foundations, structured prompting patterns, and production generative AI tooling \u2014 recognised with an official IQAC Letter of Appreciation.",
    metrics: [
      { label: "Duration", value: "3 Days \u00b7 Dec 2026" },
      { label: "Recognition", value: "Official IQAC Letter" },
    ],
    img: pbrWorkshopSessionImg,
    imgAlt: "Prompt Engineering and Generative AI Tools workshop at PBR VITS Kavali",
    docImg: pbrWorkshopLetterImg,
    hasLetterModal: true,
    letterKey: "pbrWorkshop",
    pillars: [
      "Prompt foundations: tokens, context & framing",
      "Structured output contracts & few-shot patterns",
      "Hands-on generative AI tooling and APIs",
      "Applied exercises mapped to student projects",
    ],
  },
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
    letterKey: "pbrTalk",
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
  const [activeLetterKey, setActiveLetterKey] = useState(null);
  const [activeDayIdx, setActiveDayIdx] = useState(0);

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
  const currentDay = GENAI_WORKSHOP.days[activeDayIdx];

  return (
    <>
      <SEO
        title="Experience | TheNameIsBhagavan"
        description="Professional engineering & technical training experience of Siva Satya Sai Bhagavan Gopalajosyula (TheNameIsBhagavan) at Data Valley Training, Placements & IT Solutions."
        keywords="Bhagavan Experience, Developer and Data Science Trainer, Data Valley, PBR VITS Kavali, Prompt Engineering Workshop, Generative AI Tools Workshop, PACE Ongole"
      />

      <ArtifactViewer
        isOpen={viewerState.isOpen}
        onClose={closeViewer}
        imgSrc={viewerState.src}
        imgAlt={viewerState.alt}
      />

      <AppreciationLetterModal
        isOpen={Boolean(activeLetterKey)}
        onClose={() => setActiveLetterKey(null)}
        {...(activeLetterKey ? LETTER_DOCS[activeLetterKey] : LETTER_DOCS.pbrTalk)}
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
                        onClick={() => setActiveLetterKey(currentField.letterKey || "pbrTalk")}
                        className="ap-btn ap-btn-dark-solid"
                      >
                        <FileText size={15} /> View IQAC appreciation letter
                      </button>
                      <button
                        type="button"
                        onClick={() => openViewer(currentField.docImg, `Official PBR VITS letter \u2014 ${currentField.headline}`)}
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

        {/* ═════════ 3.5 · THREE-DAY GENERATIVE AI WORKSHOP (LATEST RECORD) ═════════ */}
        <section id="genai-workshop" className="ap-section ap-section-pearl" data-nav-theme="light">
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
                  <span className="ap-live" aria-hidden="true" /> {GENAI_WORKSHOP.eyebrow}
                </p>
                <h2 className="ap-h2">
                  Three days in Kavali.
                  <span className="ap-gradient"> One generative AI curriculum.</span>
                </h2>
              </div>
              <p className="ap-section-sub exp-ws-head-sub">{GENAI_WORKSHOP.summary}</p>
            </Motion.div>

            {/* Marquee record card */}
            <Motion.article
              className="exp-ws-stage"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
            >
              <div className="exp-ws-stage-media">
                <AnimatePresence mode="wait">
                  <Motion.img
                    key={currentDay.key}
                    src={currentDay.img}
                    alt={currentDay.imgAlt}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    loading="lazy"
                    decoding="async"
                  />
                </AnimatePresence>
                <span className="exp-ws-stage-scrim" aria-hidden="true" />
                <span className="exp-ws-stage-badge">
                  <Sparkles size={13} strokeWidth={2.2} aria-hidden="true" />
                  {GENAI_WORKSHOP.badge}
                </span>
                <button
                  type="button"
                  className="exp-ws-stage-zoom"
                  onClick={() => openViewer(currentDay.img, currentDay.imgAlt)}
                  aria-label="Inspect workshop photograph"
                >
                  <Eye size={14} aria-hidden="true" /> View photo
                </button>
              </div>

              <div className="exp-ws-stage-body">
                <h3 className="exp-ws-title">{GENAI_WORKSHOP.title}</h3>
                <p className="exp-ws-org">{GENAI_WORKSHOP.institution}</p>
                <p className="exp-ws-meta">
                  {GENAI_WORKSHOP.department} · {GENAI_WORKSHOP.location}
                </p>
                <p className="exp-ws-accred">{GENAI_WORKSHOP.accreditation}</p>

                <div className="exp-ws-stats">
                  {GENAI_WORKSHOP.stats.map((st) => {
                    const StatIcon = st.icon;
                    return (
                      <div key={st.label} className="exp-ws-stat">
                        <span className="exp-ws-stat-icon">
                          <StatIcon size={16} strokeWidth={2} aria-hidden="true" />
                        </span>
                        <span className="exp-ws-stat-val">{st.value}</span>
                        <span className="exp-ws-stat-lbl">{st.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Motion.article>

            {/* Day-by-day curriculum ladder */}
            <div className="exp-ws-days">
              <div className="ap-segmented exp-ws-daytabs" role="tablist" aria-label="Workshop day selector">
                {GENAI_WORKSHOP.days.map((d, idx) => (
                  <button
                    key={d.key}
                    type="button"
                    role="tab"
                    aria-selected={activeDayIdx === idx}
                    onClick={() => setActiveDayIdx(idx)}
                    className={`ap-seg-btn ${activeDayIdx === idx ? "is-active" : ""}`}
                  >
                    {d.tab}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <Motion.div
                  key={currentDay.key}
                  className="exp-ws-day-panel"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <span className="exp-ws-day-num">{currentDay.num}</span>
                  <div>
                    <h4 className="exp-ws-day-title">{currentDay.title}</h4>
                    <p className="exp-ws-day-desc">{currentDay.desc}</p>
                    <ul className="exp-ws-day-points">
                      {currentDay.points.map((pt) => (
                        <li key={pt}>
                          <Check size={14} strokeWidth={2.4} aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Motion.div>
              </AnimatePresence>
            </div>

            {/* Recognition strip */}
            <Motion.div
              className="exp-ws-letter"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <button
                type="button"
                className="exp-ws-letter-thumb"
                onClick={() => setActiveLetterKey("pbrWorkshop")}
                aria-label="Open the IQAC letter of appreciation"
              >
                <img src={pbrWorkshopLetterImg} alt={GENAI_WORKSHOP.gallery[2].alt} loading="lazy" decoding="async" />
              </button>

              <div className="exp-ws-letter-body">
                <span className="ap-card-kicker">Official recognition</span>
                <blockquote className="exp-ws-quote">“{GENAI_WORKSHOP.letterQuote}”</blockquote>
                <p className="exp-ws-attrib">{GENAI_WORKSHOP.letterAttrib}</p>
                <div className="ap-ctas" style={{ marginTop: 18 }}>
                  <button
                    type="button"
                    onClick={() => setActiveLetterKey("pbrWorkshop")}
                    className="ap-btn ap-btn-primary"
                  >
                    <FileText size={15} /> Read the letter
                  </button>
                  <Link to="/work#knowledge-transfer" className="ap-text-link">
                    See the teaching practice <ChevronRight size={16} strokeWidth={2.2} />
                  </Link>
                </div>
              </div>
            </Motion.div>

            {/* Documentary gallery */}
            <div className="exp-ws-gallery">
              {GENAI_WORKSHOP.gallery.map((g) => (
                <button
                  key={g.caption}
                  type="button"
                  className="exp-ws-gal-card"
                  onClick={() => openViewer(g.src, g.alt)}
                  aria-label={`Inspect ${g.caption}`}
                >
                  <img src={g.src} alt={g.alt} loading="lazy" decoding="async" />
                  <span className="exp-ws-gal-cap">
                    <span>{g.caption}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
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
