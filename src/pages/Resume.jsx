import React, { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { m as Motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import {
  X, ArrowRight, ArrowUpRight, Download, ZoomIn, ZoomOut, Check, Copy, ChevronRight,
  Briefcase, Layers, GraduationCap, Mic, Eye,
} from "lucide-react";
import SEO from "../components/SEO";
import BrandSignature from "../components/BrandSignature";
import "../styles/Resume.css"; // full-screen viewer styles (lrv-*)
import "../styles/ResumeApple.css";
import { DVCompactStrip } from "../components/credentials/DataValleyCredentials";

import resumePdf from "../assets/Bhagavan_Resume.pdf";
import resumeImage from "../assets/Bhagavan_Resume.jpg";

const EASE = [0.16, 1, 0.3, 1];

/* ─────────────────────────────────────────────────────────────────────────
   RÉSUMÉ CONTENT (single source for the structured record)
   ───────────────────────────────────────────────────────────────────────── */
const SUMMARY =
  "Software Engineer and AI/Data Science Trainer with hands-on experience in Python development, Machine Learning, Deep Learning, NLP, Generative AI, LLM integration, and full-stack application development. Experienced in engineering AI-powered platforms, bilingual voice assistants, assessment automation, and REST APIs using FastAPI, Next.js, React.js, TypeScript, and MongoDB. Contributing to DV Labs, an AI-Guided Capstone-to-Career Platform, through end-to-end product development, AI integration, and engineering workflows — while delivering practical technical training in Python, Data Science, Machine Learning, and Generative AI.";

const EXPERIENCE = [
  {
    role: "Developer & Data Science Trainer",
    org: "Data Valley Training, Placements & IT Solutions",
    place: "Vijayawada",
    period: "Aug 2026 – Present",
    current: true,
    bullets: [
      "Deliver practical, project-based training in Python, Data Science, Machine Learning, Deep Learning, NLP, and Generative AI, translating technical concepts into hands-on coding exercises.",
      "Design structured course materials, technical demonstrations, coding assignments, and assessments that support progressive student learning.",
      "Contribute to application development using Python, FastAPI, Flask, React.js, and MongoDB — REST API integration, authentication, and backend workflows.",
    ],
  },
  {
    role: "Software Development Intern",
    org: "StudyOwl Education Pvt. Ltd.",
    place: "Remote",
    period: "Jan – Apr 2025",
    bullets: ["Developed RESTful APIs, authentication modules, and backend services using Node.js, Express.js, and MongoDB."],
  },
  {
    role: "Machine Learning Intern",
    org: "Blackbucks",
    place: "Remote",
    period: "May – Jun 2024",
    bullets: ["Developed Python data-preprocessing pipelines using Pandas and NumPy for Machine Learning applications."],
  },
];

const PROJECTS = [
  {
    name: "DV Labs",
    kind: "AI-Guided Capstone-to-Career Platform",
    period: "2026 – Present",
    url: "https://labs.datavalley.ai",
    domain: "labs.datavalley.ai",
    stack: ["Next.js", "React", "TypeScript", "MongoDB Atlas", "Scout AI", "AI APIs"],
    bullets: [
      "Built the proctoring and integrity engine: on-device MediaPipe vision and audio sentinels, head-pitch and gaze baselines, speech flagged only when correlated with lip movement, and a server-authoritative warning and strike policy with a live integrity timeline.",
      "Built the assessment platform \u2014 600+ questions randomized across six tracks, server-allocated timers, continuous delta answer sync, tamper-resistant attempt deduplication and server-only scoring \u2014 plus QR-verifiable certificates with a public verification API and an offline render fallback.",
      "Built the AI viva system: ten project-specific questions generated per project and graded individually against stored model answers, with a speech-synthesis watchdog and instant speech-to-text defense flow.",
      "Engineered the six-stage Project Hub and publications module, including bilingual video tracks, stage gating, base-paper parsing and a one-click Originality & Authorship report.",
      "Hardened production with session and ownership checks across APIs, rate-limited login, strict environment separation and a 122-check offline security suite; cut Project Hub first-load JavaScript from 666 KB to 82 KB.",
    ],
  },
  {
    name: "DHEERGAYUSH",
    kind: "Bilingual AI Voice Assistant & 2D Avatar",
    period: "2026",
    url: "https://dheergayush.com",
    domain: "dheergayush.com",
    stack: ["Next.js 15", "React 19", "TypeScript", "OpenAI", "Gemini", "Web Audio API"],
    bullets: [
      "Built an end-to-end interactive 2D doctor avatar with real-time audio-driven lip-sync, facial animation, gestures, and Telugu, English and Tanglish voice interaction.",
      "Integrated GPT-4o-mini, GPT-4o-mini-TTS, Gemini fallback, 24 FAQs, 48 bilingual audio clips, lexical RAG over 70 knowledge records, SHA-256 audio caching, streaming responses, emergency detection and site navigation.",
    ],
  },
];

const SKILLS = [
  { label: "Programming", items: ["Python", "JavaScript", "SQL"] },
  { label: "AI & Data Science", items: ["Machine Learning", "Deep Learning", "NLP", "Generative AI", "LLM Integration", "RAG", "Agentic AI", "Prompt Engineering", "Pandas", "NumPy", "scikit-learn"] },
  { label: "Backend & APIs", items: ["FastAPI", "Flask", "NestJS", "Node.js", "Express.js", "REST APIs", "JWT Auth", "Postman"] },
  { label: "Frontend", items: ["React.js", "Next.js", "TypeScript", "HTML5", "CSS3", "Three.js", "Framer Motion"] },
  { label: "AI & Voice", items: ["OpenAI APIs", "Google Gemini", "Speech Recognition", "Text-to-Speech", "Web Speech API", "Web Audio API"] },
  { label: "Databases", items: ["MongoDB", "PostgreSQL", "MySQL", "Redis"] },
  { label: "Tools & Deployment", items: ["Git", "GitHub", "Jupyter", "Docker", "Vercel", "Render", "Cloudflare", "Power Platform"] },
];

const ACHIEVEMENTS = [
  "Delivered a one-week hands-on workshop on Generative AI and Prompt Engineering to 150+ students at PACE College of Engineering, Ongole.",
  "Delivered a technical talk on AI Innovation and Startup Opportunities at P.B.R. Visvodaya Institute of Technology & Science, Kavali (October 2026) — recognised with an IQAC appreciation letter.",
  "Built and published a personal engineering portfolio at thenameisbhagavan.in.",
];

const GLANCE = [
  { icon: Briefcase, kicker: "Current role", title: "Developer & Data Science Trainer", meta: "Data Valley · Aug 2026 – Present", tone: "blue" },
  { icon: Layers, kicker: "Flagship platforms", title: "DV Labs & DHEERGAYUSH", meta: "Production AI platforms, live today", tone: "purple" },
  { icon: GraduationCap, kicker: "Education", title: "B.Tech, AI & Data Science", meta: "JNTUK · 2022 – 2026 · CGPA 7.5", tone: "green" },
  { icon: Mic, kicker: "Teaching impact", title: "150+ students trained in one workshop", meta: "GenAI & Prompt Engineering · PACE", tone: "orange" },
];

const PROOF = [
  { title: "DV Labs", desc: "The capstone-to-career platform, running in production.", href: "https://labs.datavalley.ai", external: true },
  { title: "DHEERGAYUSH", desc: "Bilingual clinical voice AI with a lip-synced avatar.", href: "https://dheergayush.com", external: true },
  { title: "Credentials", desc: "43 certificates, including 13 QR-verifiable Data Valley assessments, plus academic records.", href: "/credentials" },
  { title: "GitHub", desc: "Code, experiments and engineering in public.", href: "https://github.com/thenameisbhagavan", external: true },
];

/* ─────────────────────────────────────────────────────────────────────────
   FULL-SCREEN VIEWER (Quick Look)
   ───────────────────────────────────────────────────────────────────────── */
function LiveResumeModal({ isOpen, onClose, imgSrc, pdfSrc }) {
  const [zoomLevel, setZoomLevel] = useState(1);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (!isOpen) setZoomLevel(1);
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const zoom = (delta) => (e) => {
    e.stopPropagation();
    setZoomLevel((prev) => Math.min(2.5, Math.max(0.5, prev + delta)));
  };

  return (
    <div className="lrv-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Résumé viewer">
      <div className="lrv-header" onClick={(e) => e.stopPropagation()}>
        <div className="lrv-header-left">
          <button className="lrv-btn-icon lrv-close-btn" onClick={onClose} aria-label="Close viewer">
            <X size={20} />
          </button>
        </div>
        <div className="lrv-header-center">
          <span className="lrv-filename">Bhagavan_Resume.pdf</span>
          <div className="lrv-divider"></div>
          <div className="lrv-zoom-controls">
            <button className="lrv-btn-icon-small" onClick={zoom(-0.25)} aria-label="Zoom out" title="Zoom out">
              <ZoomOut size={14} />
            </button>
            <span
              className="lrv-zoom-text"
              onClick={(e) => {
                e.stopPropagation();
                setZoomLevel(1);
              }}
              title="Reset zoom"
            >
              {Math.round(zoomLevel * 100)}%
            </span>
            <button className="lrv-btn-icon-small" onClick={zoom(0.25)} aria-label="Zoom in" title="Zoom in">
              <ZoomIn size={14} />
            </button>
          </div>
        </div>
        <div className="lrv-header-right">
          <a href={pdfSrc} target="_blank" rel="noopener noreferrer" className="lrv-btn-icon" title="Open PDF in a new tab">
            <ArrowUpRight size={18} />
          </a>
          <a href={pdfSrc} download="Bhagavan_Resume.pdf" className="lrv-btn-icon" title="Download PDF">
            <Download size={18} />
          </a>
        </div>
      </div>
      <div className="lrv-viewport" onClick={onClose}>
        <div className="lrv-document-wrapper" style={{ transform: `scale(${zoomLevel})` }} onClick={(e) => e.stopPropagation()}>
          <img src={imgSrc} alt="Bhagavan — professional résumé" className="lrv-document" loading="eager" />
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   PAGE
   ───────────────────────────────────────────────────────────────────────── */
export default function Resume() {
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [copied, setCopied] = useState(null);
  const heroRef = useRef(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const paperY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -50]);
  const paperRotate = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -3, 0]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const copy = useCallback((value, key) => {
    navigator.clipboard?.writeText(value).then(() => {
      setCopied(key);
      setTimeout(() => setCopied(null), 1800);
    });
  }, []);

  const openViewer = useCallback(() => setIsViewerOpen(true), []);
  const closeViewer = useCallback(() => setIsViewerOpen(false), []);

  const rise = (delay) => ({
    initial: { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay },
  });

  return (
    <>
      <SEO
        title="Resume | TheNameIsBhagavan"
        description="Official professional record of Siva Satya Sai Bhagavan Gopalajosyula (TheNameIsBhagavan) — Software Engineer & AI/Data Science Trainer at Data Valley Training, Placements & IT Solutions."
        keywords="Bhagavan Resume, TheNameIsBhagavan Resume, Software Engineer CV, AI Data Science Trainer, Generative AI, Data Valley Training Placements IT Solutions, Python Developer Resume"
      />

      <LiveResumeModal isOpen={isViewerOpen} onClose={closeViewer} imgSrc={resumeImage} pdfSrc={resumePdf} />

      <div className="rz-page">
        {/* ═════════ 1 · HERO ═════════ */}
        <section ref={heroRef} className="rz-hero" data-nav-theme="light" data-ax-skip="">
          <div className="rz-hero-copy">
            <Motion.p className="rz-eyebrow" {...rise(0.05)}>
              <span className="rz-live" aria-hidden="true" />
              Résumé · Updated 2026
            </Motion.p>
            <h1 className="rz-hero-title">
              <Motion.span className="rz-line" {...rise(0.12)}>One engineer.</Motion.span>
              <Motion.span className="rz-line rz-gradient" {...rise(0.22)}>One record.</Motion.span>
            </h1>
            <Motion.p className="rz-hero-sub" {...rise(0.32)}>
              Software engineering, applied AI and hands-on technical training — documented in one current, verifiable professional record.
            </Motion.p>
            <Motion.div className="rz-ctas" {...rise(0.42)}>
              <button type="button" className="rz-btn rz-btn-primary" onClick={openViewer}>
                View résumé
              </button>
              <a className="rz-btn rz-btn-secondary" href={resumePdf} download="Bhagavan_Resume.pdf">
                Download PDF
              </a>
            </Motion.div>
            <Motion.a className="rz-text-link" href={resumeImage} download="Bhagavan_Resume.jpg" {...rise(0.5)}>
              Download as image <ChevronRight size={16} strokeWidth={2.2} />
            </Motion.a>
            <Motion.dl className="rz-hero-stats" {...rise(0.58)}>
              <div><dd>4</dd><dt>Roles & internships</dt></div>
              <div><dd>2</dd><dt>Production platforms</dt></div>
              <div><dd>150+</dd><dt>Students in one workshop</dt></div>
            </Motion.dl>
          </div>

          <Motion.div
            className="rz-hero-stage"
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.25 }}
          >
            <div className="rz-glow" aria-hidden="true" />
            <Motion.button
              type="button"
              className="rz-paper"
              style={{ y: paperY, rotate: paperRotate }}
              onClick={openViewer}
              aria-label="Open the résumé in the full-screen viewer"
            >
              <img src={resumeImage} alt="Bhagavan — professional résumé, page one" loading="eager" decoding="async" />
              <span className="rz-paper-hint">
                <Eye size={14} strokeWidth={2.2} /> Click to preview
              </span>
            </Motion.button>
          </Motion.div>
        </section>

        {/* ═════════ 2 · AT A GLANCE ═════════ */}
        <section className="rz-section rz-glance-section" data-nav-theme="light">
          <div className="rz-bounds">
            <p className="rz-kicker">At a glance</p>
            <h2 className="rz-h2">The short version.</h2>
            <div className="rz-glance">
              {GLANCE.map((g) => {
                const GlanceIcon = g.icon;
                return (
                  <article className={`rz-glance-card tone-${g.tone}`} key={g.kicker}>
                    <span className="rz-glance-icon">
                      <GlanceIcon size={20} strokeWidth={2} />
                    </span>
                    <span className="rz-glance-kicker">{g.kicker}</span>
                    <h3 className="rz-glance-title">{g.title}</h3>
                    <span className="rz-glance-meta">{g.meta}</span>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═════════ 3 · THE RECORD (tech-specs layout) ═════════ */}
        <section className="rz-section rz-record-section" data-nav-theme="light" id="record">
          <div className="rz-bounds">
            <p className="rz-kicker">The record</p>
            <h2 className="rz-h2">Every detail, in one place.</h2>

            <div className="rz-specs">
              {/* Identity */}
              <div className="rz-spec rz-spec-identity">
                <h3 className="rz-spec-label">Profile</h3>
                <div className="rz-spec-body">
                  <p className="rz-name">Siva Satya Sai Bhagavan Gopalajosyula</p>
                  <p className="rz-title-line">Software Engineer · AI/Data Science Trainer · AI Solutions Developer</p>
                  <p className="rz-muted">Data Valley Training, Placements &amp; IT Solutions · Vijayawada, Andhra Pradesh</p>
                </div>
              </div>

              <div className="rz-spec">
                <h3 className="rz-spec-label">Summary</h3>
                <div className="rz-spec-body">
                  <p className="rz-lead">{SUMMARY}</p>
                </div>
              </div>

              <div className="rz-spec">
                <h3 className="rz-spec-label">Experience</h3>
                <div className="rz-spec-body">
                  <ol className="rz-timeline">
                    {EXPERIENCE.map((job) => (
                      <li key={job.role} className={`rz-job ${job.current ? "is-current" : ""}`}>
                        <div className="rz-job-head">
                          <div>
                            <h4 className="rz-job-role">{job.role}</h4>
                            <p className="rz-job-org">
                              {job.org} <span className="rz-muted">· {job.place}</span>
                            </p>
                          </div>
                          <span className="rz-period">
                            {job.current && <span className="rz-live" aria-hidden="true" />}
                            {job.period}
                          </span>
                        </div>
                        <ul className="rz-bullets">
                          {job.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="rz-spec">
                <h3 className="rz-spec-label">Projects</h3>
                <div className="rz-spec-body rz-projects">
                  {PROJECTS.map((p) => (
                    <article key={p.name} className="rz-project-card">
                      <div className="rz-project-head">
                        <div>
                          <h4 className="rz-project-name">{p.name}</h4>
                          <p className="rz-muted">{p.kind}</p>
                        </div>
                        <span className="rz-period">{p.period}</span>
                      </div>
                      <a className="rz-project-link" href={p.url} target="_blank" rel="noopener noreferrer">
                        {p.domain} <ArrowUpRight size={13} strokeWidth={2.2} />
                      </a>
                      <ul className="rz-bullets">
                        {p.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                      <div className="rz-chips">
                        {p.stack.map((s) => (
                          <span key={s} className="rz-chip">{s}</span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div className="rz-spec">
                <h3 className="rz-spec-label">Skills</h3>
                <div className="rz-spec-body rz-skills">
                  {SKILLS.map((g) => (
                    <div key={g.label} className="rz-skill-group">
                      <h4 className="rz-skill-label">{g.label}</h4>
                      <div className="rz-chips">
                        {g.items.map((s) => (
                          <span key={s} className="rz-chip">{s}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rz-spec">
                <h3 className="rz-spec-label">Education</h3>
                <div className="rz-spec-body">
                  <div className="rz-edu">
                    <div>
                      <h4 className="rz-job-role">B.Tech in Artificial Intelligence and Data Science</h4>
                      <p className="rz-job-org">Ramachandra College of Engineering, Eluru (JNTUK)</p>
                    </div>
                    <div className="rz-edu-meta">
                      <span className="rz-period">2022 – 2026</span>
                      <span className="rz-cgpa">CGPA 7.5 / 10</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rz-spec">
                <h3 className="rz-spec-label">Achievements</h3>
                <div className="rz-spec-body">
                  <ul className="rz-achievements">
                    {ACHIEVEMENTS.map((a) => (
                      <li key={a}>
                        <Check size={16} strokeWidth={2.4} className="rz-check" aria-hidden="true" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rz-spec">
                <h3 className="rz-spec-label">Contact</h3>
                <div className="rz-spec-body rz-contact">
                  <button type="button" className={`rz-copy ${copied === "email" ? "is-copied" : ""}`} onClick={() => copy("thenameisbhagavan@gmail.com", "email")}>
                    {copied === "email" ? <Check size={14} /> : <Copy size={14} />}
                    {copied === "email" ? "Email copied" : "thenameisbhagavan@gmail.com"}
                  </button>
                  <button type="button" className={`rz-copy ${copied === "phone" ? "is-copied" : ""}`} onClick={() => copy("+91-7569205626", "phone")}>
                    {copied === "phone" ? <Check size={14} /> : <Copy size={14} />}
                    {copied === "phone" ? "Number copied" : "+91 75692 05626"}
                  </button>
                  <a className="rz-copy" href="https://linkedin.com/in/thenameisbhagavan" target="_blank" rel="noopener noreferrer">
                    LinkedIn <ArrowUpRight size={13} />
                  </a>
                  <a className="rz-copy" href="https://github.com/thenameisbhagavan" target="_blank" rel="noopener noreferrer">
                    GitHub <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </div>

            <div className="rz-record-cta">
              <button type="button" className="rz-btn rz-btn-primary" onClick={openViewer}>
                View the original document
              </button>
              <a className="rz-btn rz-btn-secondary" href={resumePdf} download="Bhagavan_Resume.pdf">
                <Download size={16} strokeWidth={2} /> Download PDF
              </a>
            </div>
          </div>
        </section>

        {/* ═════════ 4 · VERIFY IT YOURSELF ═════════ */}
        <section className="rz-section rz-proof-section" data-nav-theme="light">
          <div className="rz-bounds">
            <p className="rz-kicker">Evidence</p>
            <h2 className="rz-h2">Don&apos;t take the paper&apos;s word for it.</h2>
            <p className="rz-section-sub">Everything on the résumé is live, public or verifiable. Open it and look.</p>
            <div className="rz-proof">
              {PROOF.map((p) =>
                p.external ? (
                  <a key={p.title} className="rz-proof-card" href={p.href} target="_blank" rel="noopener noreferrer">
                    <span className="rz-proof-title">{p.title}</span>
                    <span className="rz-proof-desc">{p.desc}</span>
                    <span className="rz-proof-go">
                      Open <ArrowUpRight size={15} strokeWidth={2.2} />
                    </span>
                  </a>
                ) : (
                  <Link key={p.title} className="rz-proof-card" to={p.href}>
                    <span className="rz-proof-title">{p.title}</span>
                    <span className="rz-proof-desc">{p.desc}</span>
                    <span className="rz-proof-go">
                      View <ArrowRight size={15} strokeWidth={2.2} />
                    </span>
                  </Link>
                )
              )}
            </div>
            <div style={{ marginTop: "clamp(20px, 3vw, 32px)" }}>
              <DVCompactStrip title="Official certifications — verify any one" />
            </div>
          </div>
        </section>

        {/* ═════════ 5 · CLOSING ═════════ */}
        <section className="rz-closing" data-nav-theme="dark">
          <div className="rz-bounds">
            <h2 className="rz-closing-title">
              The résumé is the summary.
              <span className="rz-gradient"> The portfolio is the evidence.</span>
            </h2>
            <div className="rz-closing-links">
              <Link to="/work" className="rz-btn rz-btn-primary">Explore the work</Link>
              <Link to="/experience" className="rz-btn rz-btn-ghost">View experience</Link>
              <Link to="/connect" className="rz-text-link rz-text-link-dark">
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
