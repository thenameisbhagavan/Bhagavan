import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Terminal,
  Database,
  Cpu,
  Lock,
  Layers,
  Sparkles,
  Maximize2,
  X,
  Brain,
  Award,
  Compass,
  Code2
} from "lucide-react";
import Reveal from "../../components/motion/Reveal";
import MaskReveal from "../../components/motion/MaskReveal";
import ScaleReveal from "../../components/motion/ScaleReveal";
import MagneticLink from "../../components/motion/MagneticLink";
import BrandSignature from "../../components/BrandSignature";
import "../../styles/DataValleyAssessment.css";

// Visual Asset
import dvLabsHeroImg from "../../assets/dvlabs-hero.jpg";

const DELIVERY_METRICS = [
  { value: "6", label: "Assessment tracks" },
  { value: "600+", label: "Bank questions" },
  { value: "6", label: "Project Hub stages" },
  { value: "122", label: "Offline security checks" },
  { value: "666\u219282 KB", label: "Project Hub first-load JS" },
  { value: "130", label: "Verification scripts" },
];

const OWNED_SYSTEMS = [
  {
    id: "proctoring",
    icon: ShieldCheck,
    tint: "#34c759",
    tag: "ON-DEVICE VISION + AUDIO",
    title: "Proctoring & Integrity Engine",
    desc:
      "Full-screen lock, tab-switch detection, multi-face and gaze monitoring, head-pitch and eye-lowering baselines measured against the candidate's own neutral position, and an on-device audio classifier that flags only human speech correlated with lip movement \u2014 never loudness. The server alone issues warnings and strikes; the candidate watches a live integrity timeline in the exam sidebar.",
    points: [
      "MediaPipe Tasks Vision face & gaze sentinels",
      "MediaPipe AudioClassifier + Web Audio VAD",
      "Lip-movement correlation, environmental-noise rejection",
      "Gaze deviation separated from mobile detection",
      "Server-authoritative three-warnings-then-strikes policy",
      "Unified admin live proctoring dashboard",
    ],
  },
  {
    id: "assessment",
    icon: Clock,
    tint: "#007aff",
    tag: "SERVER-AUTHORITATIVE SCORING",
    title: "Assessment & Evaluation Platform",
    desc:
      "A dedicated candidate portal alongside in-course exams: randomized assignment from six question banks, synchronized timers with server-side duration allocation, continuous delta answer sync so nothing is lost to a dropped connection, tamper-resistant attempt deduplication, and scoring that never leaves the server.",
    points: [
      "60-question engineering assessment, 10-column palette",
      "Randomized assignment across six tracks",
      "Continuous background delta sync \u2014 no answer loss",
      "Tamper-resistant attempt deduplication",
      "Monaco-powered code questions",
      "Review & Submit parity across exam types",
    ],
  },
  {
    id: "viva",
    icon: Brain,
    tint: "#af52de",
    tag: "GRADED AGAINST MODEL ANSWERS",
    title: "AI Viva & Oral Defense",
    desc:
      "Ten project-specific questions and model answers are generated when a project starts, then asked back in Stage 6 and graded one by one against the stored answer \u2014 real marks, never invented ones. Speech synthesis runs behind a watchdog with no cancellation delay and prefetches the first question while the intro audio is still playing.",
    points: [
      "Per-project question bank generated with GPT-4o-mini",
      "Every answer graded against its stored model answer",
      "Speech-synthesis watchdog, zero cancellation delay",
      "Q1 prefetch during intro audio, Skip Intro control",
      "Instant speech-to-text with visual feedback",
      "Viva score derived only from server-stored answers",
    ],
  },
  {
    id: "certificates",
    icon: Award,
    tint: "#ff9500",
    tag: "QR-VERIFIABLE",
    title: "Certificates & Public Verification",
    desc:
      "A reusable Data Valley template across six tracks with a 65% eligibility threshold, authenticated name confirmation before issue, and a public QR verify page backed by a REST API. A zero-network vector-canvas fallback still renders a certificate when the client cannot reach the server.",
    points: [
      "Dual-mode client/server PDF generation",
      "Zero-network vector-canvas fallback",
      "Public verify page and REST verification API",
      "65% eligibility threshold, score-improvement rules",
      "Holder confirms full name before issue",
      "The browser can no longer mint a certificate",
    ],
  },
  {
    id: "project-hub",
    icon: Compass,
    tint: "#5856d6",
    tag: "CAPSTONE PIPELINE",
    title: "Project Hub \u2014 Six Gated Stages",
    desc:
      "The whole capstone pipeline: problem framing, base-paper parsing, abstract, novelty, architecture, implementation, and the review & viva studio \u2014 with stage gating, masterclass studios, video-assessment modals, and a one-click A4 Originality & Authorship report.",
    points: [
      "Six-stage bilingual video tracks with Telugu narration",
      "Stage gating tied to verification baselines",
      "Base-paper parsing via pdfjs-dist / unpdf",
      "Stage 6 Originality & Authorship PDF report",
      "Times New Roman enforced in .docx / .pptx output",
      "AI rubric novelty certificate with a real percentile",
    ],
  },
  {
    id: "publications",
    icon: Sparkles,
    tint: "#e62e2d",
    tag: "HAND-VERIFIED VENUES",
    title: "Publications & Research Intelligence",
    desc:
      "A curated publication-opportunity module with an IEEE filter and pagination, built on a hand-verified venue catalogue carrying real deadlines, hosts and links. External calls surface only when they are genuinely open, with closed and rolling states shown honestly rather than hidden.",
    points: [
      "Hand-verified venue catalogue",
      "WikiCFP integration with a Mongo-backed cache",
      "IEEE filter, pagination, open / closed / rolling states",
      "No invented test results or references in papers",
    ],
  },
];

const BUILD_TIMELINE = [
  {
    phase: "PHASE 01",
    period: "Oct 2026",
    title: "Assessment engine & certificates",
    desc:
      "The original assessment data model and unified answers array, the dedicated candidate portal, then certificate generation with QR verification, eligibility rules and the publications module.",
  },
  {
    phase: "PHASE 02",
    period: "Nov 2026",
    title: "Proctoring suite & question banks",
    desc:
      "End-to-end proctoring with a background vision sentinel, randomized banks across six tracks, server-side authoritative scoring, the dual-mode certificate generator, and the Scout oral-defense workflow.",
  },
  {
    phase: "PHASE 03",
    period: "Nov 2026",
    title: "Persistence, telemetry & dual databases",
    desc:
      "Faculty dashboard telemetry, multi-collection persistence, strict environment separation across databases, and guaranteed real-time writes to candidate answer records.",
  },
  {
    phase: "PHASE 04",
    period: "Nov 2026",
    title: "60-question engineering assessment",
    desc:
      "Full UI parity with the course assessment, the audio classifier with lip-movement correlation, gaze deviation reclassified away from mobile detection, and six-stage video masterclasses with gated unlocking.",
  },
  {
    phase: "PHASE 05",
    period: "Dec 2026",
    title: "Production hardening & honest scoring",
    desc:
      "Session and ownership checks across APIs, rate-limited login, the 122-check offline security suite, viva graded against stored model answers, verified publication venues, and first-load JavaScript cut from 666 KB to 82 KB.",
  },
];

const ENGINEERING_PRACTICE = [
  {
    icon: CheckCircle2,
    title: "Honest results by default",
    desc:
      "No random feasibility scores, no fabricated test coverage or references, no fake face-check confidence. AI failures are reported rather than papered over, and red placeholders stand where real data does not exist.",
  },
  {
    icon: Lock,
    title: "Security hardening",
    desc:
      "Session and ownership checks across student, team, user and telemetry APIs; rate-limited login; staff-only AI wallet grants; unique per-account passwords; non-enumerating single-use password reset; and a 122-check offline suite in the build.",
  },
  {
    icon: Cpu,
    title: "Performance engineering",
    desc:
      "Project Hub first-load JavaScript cut from 666 KB to 82 KB through code-splitting, lazily loaded charts and previews, right-sized imagery, and polling suspended in hidden tabs.",
  },
  {
    icon: Database,
    title: "Reliability",
    desc:
      "Dual-URI database support with strict environment separation, guaranteed real-time answer writes, startup health checks, and roughly 130 verification and benchmark scripts backing the data model.",
  },
];

export default function DVLabsPlatform() {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsLightboxOpen(false);
    };
    if (isLightboxOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isLightboxOpen]);

  const canonicalUrl = "https://thenameisbhagavan.in/work/dv-labs-platform";

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${canonicalUrl}#software`,
        "name": "DV Labs Platform",
        "headline": "Where vision meets execution. Milestone-locked projects defended in viva.",
        "description": "An advanced company engineering ecosystem designed to bridge academic coursework with production engineering rigor through stage-gated milestones, automated AI viva defenses, and verifiable deliverables.",
        "applicationCategory": "WebApplication",
        "operatingSystem": "All modern browsers",
        "creator": {
          "@type": "Person",
          "name": "Siva Satya Sai Bhagavan Gopalajosyula",
          "alternateName": "TheNameIsBhagavan",
          "jobTitle": "Software Engineer & AI/Data Science Trainer",
          "url": "https://thenameisbhagavan.in/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Data Valley Training, Placements & IT Solutions",
          "url": "https://dvlabs.datavalley.ai/"
        },
        "url": canonicalUrl,
        "image": "https://thenameisbhagavan.in/images/work/dvlabs-hero.jpg"
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://thenameisbhagavan.in"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Work",
            "item": "https://thenameisbhagavan.in/work"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "DV Labs Platform",
            "item": canonicalUrl
          }
        ]
      }
    ]
  };

  return (
    <div className="dva-case-study">
      <Helmet>
        <title>DV Labs Platform — AI-Guided Capstone-to-Career Platform | TheNameIsBhagavan</title>
        <meta
          name="description"
          content="Official engineering case study of DV Labs Platform at Data Valley Training, Placements & IT Solutions: milestone-locked projects, AI viva defense systems, and production engineering verification."
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="DV Labs Platform — Where Vision Meets Execution" />
        <meta
          property="og:description"
          content="Milestone-locked projects. Defended in viva. Built for the real world. A Data Valley company development initiative at Data Valley Training, Placements & IT Solutions."
        />
        <meta property="og:image" content="https://thenameisbhagavan.in/images/work/dvlabs-hero.jpg" />
        <meta property="og:type" content="article" />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      {/* ─── Hero Header ─── */}
      <section className="dva-hero">
        <div className="dva-bounds">
          <div className="dva-back-nav">
            <Link to="/work" className="dva-back-link">
              <ArrowLeft size={14} />
              <span>Back to Systems Exhibition</span>
            </Link>
          </div>

          <div className="dva-hero-meta-row">
            <span className="dva-badge-org">COMPANY PROJECT &middot; DATA VALLEY TRAINING, PLACEMENTS &amp; IT SOLUTIONS</span>
            <span className="dva-badge-role">CONTRIBUTION: SOFTWARE ENGINEER | DATA VALLEY ENGINEERING TEAM</span>
            <span className="dva-badge-live">
              <span className="dva-live-dot"></span>
              ONGOING DEVELOPMENT &middot; COMPANY PLATFORM
            </span>
          </div>

          <div className="dva-brand-badge-row">
            <span className="dva-brand-mark" aria-hidden="true">D</span>
            <h2 className="dva-brand-name">
              DV <span className="serif-accent">Labs</span>
            </h2>
          </div>

          <MaskReveal duration={1.1}>
            <h1 className="dva-tagline-quote">
              "Where vision meets execution."
            </h1>
          </MaskReveal>

          <Reveal y={20} duration={0.9} delay={0.2}>
            <p className="dva-hero-sub">
              <strong>Milestone-locked projects. Defended in viva. Built for the real world.</strong><br />
              A Data Valley company development initiative designed to transform engineering capstone development through AI-powered mentorship, research intelligence, structured project engineering, technical evaluation, and career readiness at Data Valley Training, Placements &amp; IT Solutions.
            </p>
          </Reveal>

          <Reveal y={20} duration={0.9} delay={0.3}>
            <div className="dva-hero-actions">
              <MagneticLink strength={0.25}>
                <a
                  href="https://dvlabs.datavalley.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dva-btn-primary apple-pressable"
                >
                  <span>Explore DV Labs Environment</span>
                  <ExternalLink size={15} />
                </a>
              </MagneticLink>

              <MagneticLink strength={0.25}>
                <button
                  className="dva-btn-secondary apple-pressable"
                  onClick={() => setIsLightboxOpen(true)}
                  type="button"
                >
                  <Maximize2 size={15} />
                  <span>Inspect Visual Environment</span>
                </button>
              </MagneticLink>
            </div>
          </Reveal>

          {/* Quick Technical Facts */}
          <div className="dva-facts-grid">
            <div className="dva-fact-item">
              <span className="dva-fact-label">PRODUCT OWNERSHIP</span>
              <span className="dva-fact-value">Data Valley Training, Placements &amp; IT Solutions</span>
            </div>
            <div className="dva-fact-item">
              <span className="dva-fact-label">PROJECT STATUS</span>
              <span className="dva-fact-value" style={{ color: '#1b8738', fontWeight: '700' }}>
                Active Ongoing Development
              </span>
            </div>
            <div className="dva-fact-item">
              <span className="dva-fact-label">MY ROLE</span>
              <span className="dva-fact-value">Software Engineer | Data Valley Engineering Team</span>
            </div>
            <div className="dva-fact-item">
              <span className="dva-fact-label">CORE ARCHITECTURE</span>
              <span className="dva-fact-value">Next.js App Router &middot; React 19 &middot; TypeScript</span>
            </div>
            <div className="dva-fact-item">
              <span className="dva-fact-label">PERSISTENCE</span>
              <span className="dva-fact-value">MongoDB Atlas Cluster</span>
            </div>
            <div className="dva-fact-item">
              <span className="dva-fact-label">DEFENSE WORKFLOW</span>
              <span className="dva-fact-value">AI Viva Questioning &middot; STT Analysis</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Hero Screenshot Section ─── */}
      <section className="dva-screenshot-section">
        <div className="dva-bounds">
          <ScaleReveal>
            <div className="dva-browser-frame">
              <div className="dva-chrome-bar">
                <div className="dva-chrome-dots">
                  <span className="dva-chrome-dot dot-red"></span>
                  <span className="dva-chrome-dot dot-yellow"></span>
                  <span className="dva-chrome-dot dot-green"></span>
                </div>
                <div className="dva-chrome-address">
                  https://dvlabs.datavalley.ai/ &bull; COMPANY PROJECT &middot; ONGOING
                </div>
                <button
                  className="dva-chrome-zoom-btn"
                  onClick={() => setIsLightboxOpen(true)}
                  type="button"
                  aria-label="Enlarge brand environment"
                >
                  <Maximize2 size={13} />
                  <span>Zoom</span>
                </button>
              </div>

              <div
                className="dva-screenshot-img-wrap"
                onClick={() => setIsLightboxOpen(true)}
                title="Click to view full-resolution environment image"
              >
                <img
                  src={dvLabsHeroImg}
                  alt="DV Labs — Where vision meets execution. Milestone-locked projects defended in viva. Built for the real world."
                  className="dva-screenshot-img"
                  loading="eager"
                />
              </div>

              <div className="dva-screenshot-caption">
                <span>
                  <strong>Figure 1.0:</strong> Official DV Labs product environment — mountain sunrise workspace capturing the brand identity: <em>"Where vision meets execution. Milestone-locked projects. Defended in viva. Built for the real world."</em>
                </span>
                <span style={{ fontSize: "11px", fontWeight: "600", color: "#e62e2d" }}>
                  OFFICIAL BRAND ARTIFACT &middot; DATA VALLEY TRAINING, PLACEMENTS &amp; IT SOLUTIONS
                </span>
              </div>
            </div>
          </ScaleReveal>
        </div>
      </section>

      {/* ─── Section 01: Product Overview ─── */}
      <section className="dva-section">
        <div className="dva-bounds">
          <Reveal y={20} duration={0.9}>
            <span className="dva-section-label">SECTION 01 · PRODUCT OVERVIEW</span>
            <h2 className="dva-section-title">Bridging Coursework with Production Engineering</h2>
          </Reveal>

          <Reveal y={20} duration={0.9} delay={0.15}>
            <p className="dva-body-p">
              <strong>DV Labs</strong> is a company development initiative developed at <strong>Data Valley Training, Placements &amp; IT Solutions</strong>. It tackles one of the greatest challenges in contemporary technical education: the chasm between textbook programming exercises and real-world engineering rigor.
            </p>
            <p className="dva-body-p">
              In typical learning environments, students build superficial tutorial clones that fall apart when tested with boundary conditions, schema migrations, or oral interview questions. DV Labs restructures the entire project lifecycle into <strong>sequential, verifiable engineering gates</strong> paired with <strong>automated AI viva interrogations</strong>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ─── Delivery Metrics Band ─── */}
      <section className="dvl-metrics-band">
        <div className="dva-bounds">
          <Reveal y={18} duration={0.8}>
            <span className="dvl-band-label">THE RECORD IN NUMBERS</span>
          </Reveal>
          <div className="dvl-metrics-grid">
            {DELIVERY_METRICS.map((metric, idx) => (
              <Reveal key={metric.label} y={18} duration={0.8} delay={0.05 * idx}>
                <div className="dvl-metric">
                  <span className="dvl-metric-value">{metric.value}</span>
                  <span className="dvl-metric-label">{metric.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Section 02: Systems Owned End-to-End ─── */}
      <section className="dva-section" style={{ background: "#fafafc" }}>
        <div className="dva-bounds">
          <Reveal y={20} duration={0.9}>
            <span className="dva-section-label">SECTION 02 · SYSTEMS OWNED END-TO-END</span>
            <h2 className="dva-section-title">Six systems, built and maintained</h2>
          </Reveal>

          <Reveal y={20} duration={0.9} delay={0.12}>
            <p className="dva-body-p">
              Everything assessment, proctoring, viva, certificate, publication and Project-Hub-stage related in DV Labs is mine \u2014 designed, built, hardened and kept running in production across roughly 28 commits between October and December 2026.
            </p>
          </Reveal>

          <div className="dvl-systems-grid">
            {OWNED_SYSTEMS.map((sys, idx) => {
              const SysIcon = sys.icon;
              return (
                <Reveal key={sys.id} y={22} duration={0.85} delay={0.05 * idx}>
                  <article className="dvl-system-card">
                    <div className="dvl-system-head">
                      <span className="dvl-system-icon" style={{ color: sys.tint, background: `${sys.tint}16` }}>
                        <SysIcon size={18} strokeWidth={2} aria-hidden="true" />
                      </span>
                      <span className="dvl-system-tag" style={{ color: sys.tint }}>{sys.tag}</span>
                    </div>
                    <h3 className="dvl-system-title">{sys.title}</h3>
                    <p className="dvl-system-desc">{sys.desc}</p>
                    <ul className="dvl-system-points">
                      {sys.points.map((pt) => (
                        <li key={pt}>
                          <CheckCircle2 size={14} strokeWidth={2.2} aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Section 03: Build Timeline ─── */}
      <section className="dva-section">
        <div className="dva-bounds">
          <Reveal y={20} duration={0.9}>
            <span className="dva-section-label">SECTION 03 · BUILD TIMELINE</span>
            <h2 className="dva-section-title">How it was built, phase by phase</h2>
          </Reveal>

          <div className="dvl-timeline">
            {BUILD_TIMELINE.map((ph, idx) => (
              <Reveal key={ph.phase} y={20} duration={0.85} delay={0.05 * idx}>
                <div className="dvl-timeline-row">
                  <div className="dvl-timeline-marker" aria-hidden="true">
                    <span className="dvl-timeline-dot" />
                    {idx < BUILD_TIMELINE.length - 1 && <span className="dvl-timeline-line" />}
                  </div>
                  <div className="dvl-timeline-body">
                    <div className="dvl-timeline-meta">
                      <span className="dvl-timeline-phase">{ph.phase}</span>
                      <span className="dvl-timeline-period">{ph.period}</span>
                    </div>
                    <h3 className="dvl-timeline-title">{ph.title}</h3>
                    <p className="dvl-timeline-desc">{ph.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Section 03b: Engineering Practice ─── */}
      <section className="dva-section" style={{ background: "#fafafc" }}>
        <div className="dva-bounds">
          <Reveal y={20} duration={0.9}>
            <span className="dva-section-label">SECTION 04 · ENGINEERING PRACTICE</span>
            <h2 className="dva-section-title">The standards that run through all of it</h2>
          </Reveal>

          <div className="dvl-practice-grid">
            {ENGINEERING_PRACTICE.map((pr, idx) => {
              const PrIcon = pr.icon;
              return (
                <Reveal key={pr.title} y={20} duration={0.85} delay={0.05 * idx}>
                  <article className="dvl-practice-card">
                    <span className="dvl-practice-icon">
                      <PrIcon size={18} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <h3 className="dvl-practice-title">{pr.title}</h3>
                    <p className="dvl-practice-desc">{pr.desc}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Section 05: Stack ─── */}
      <section className="dva-section">
        <div className="dva-bounds">
          <Reveal y={20} duration={0.9}>
            <span className="dva-section-label">SECTION 05 · STACK PULLED IN</span>
            <h2 className="dva-section-title">What the work required</h2>
          </Reveal>

          <Reveal y={20} duration={0.9} delay={0.12}>
            <div className="dvl-stack-groups">
              <div className="dvl-stack-group">
                <h4 className="dvl-stack-label"><Terminal size={14} aria-hidden="true" /> Core platform</h4>
                <div className="dvl-chips">
                  {["Next.js App Router", "React 19", "TypeScript", "Node.js", "Tailwind CSS", "Vercel"].map((t) => (
                    <span key={t} className="dvl-chip">{t}</span>
                  ))}
                </div>
              </div>
              <div className="dvl-stack-group">
                <h4 className="dvl-stack-label"><ShieldCheck size={14} aria-hidden="true" /> Proctoring</h4>
                <div className="dvl-chips">
                  {["MediaPipe Tasks Vision", "MediaPipe Tasks Audio", "Web Audio API", "Head-pitch baselines"].map((t) => (
                    <span key={t} className="dvl-chip">{t}</span>
                  ))}
                </div>
              </div>
              <div className="dvl-stack-group">
                <h4 className="dvl-stack-label"><Code2 size={14} aria-hidden="true" /> Evaluation & deliverables</h4>
                <div className="dvl-chips">
                  {["Monaco Editor", "GPT-4o-mini", "jsPDF", "pdf-lib", "qrcode", "docx", "pptxgenjs", "pdfjs-dist"].map((t) => (
                    <span key={t} className="dvl-chip">{t}</span>
                  ))}
                </div>
              </div>
              <div className="dvl-stack-group">
                <h4 className="dvl-stack-label"><Database size={14} aria-hidden="true" /> Data & auth</h4>
                <div className="dvl-chips">
                  {["MongoDB Atlas", "Dual-URI connections", "JWT", "bcryptjs", "Recharts"].map((t) => (
                    <span key={t} className="dvl-chip">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── Section 04: Sister Project Recommendation ─── */}
      <section className="dva-section" style={{ background: "#fafafc" }}>
        <div className="dva-bounds">
          <Reveal y={20} duration={0.9}>
            <span className="dva-section-label">SECTION 06 · CONNECTED COMPANY PROJECT</span>
            <h2 className="dva-section-title">Companion Evaluation Engine</h2>
          </Reveal>

          <Reveal y={20} duration={0.9} delay={0.15}>
            <p className="dva-body-p">
              Alongside the DV Labs Platform, I engineered the <strong>DV Labs Assessment Platform</strong> — a live, production-grade technical evaluation web application delivering 40 timed coding challenges with continuous background auto-save and tamper-proof server scoring.
            </p>
            <div style={{ marginTop: '20px' }}>
              <Link to="/work/data-valley-assessment-platform" className="dva-next-project-card" style={{ display: 'block', textDecoration: 'none' }}>
                <span className="dva-next-label">EXPLORE COMPANION SYSTEM</span>
                <h3 className="dva-next-title">DV Labs Assessment Platform &rarr;</h3>
                <p style={{ color: "#6e6e73", margin: "6px 0 0", fontSize: "14.5px" }}>
                  Candidate authentication with HTTP-only cookies, live synchronized countdown timer (00:48:12), background delta sync via /api/assessment/sync, and 100% server-side evaluation.
                </p>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── Section 05: Product Ownership & Credits ─── */}
      <section className="dva-section">
        <div className="dva-bounds">
          <Reveal y={20} duration={0.9}>
            <span className="dva-section-label">SECTION 07 · CREDITS &amp; OWNERSHIP</span>
            <h2 className="dva-section-title">Company Product Ownership</h2>
          </Reveal>

          <Reveal y={20} duration={0.9} delay={0.15}>
            <div className="dva-ownership-box">
              <div className="dva-ownership-icon">
                <Award size={20} />
              </div>
              <div>
                <h4 className="dva-ownership-title">COMPANY INTELLECTUAL PROPERTY NOTICE</h4>
                <p className="dva-ownership-text">
                  <strong>DV LABS</strong> is a proprietary product and engineering platform owned by <strong>Data Valley Training, Placements &amp; IT Solutions</strong>. All branding, terminology ("Where vision meets execution", "Milestone-locked projects", "Defended in viva"), trademarks, and corporate assets belong exclusively to the company. My presentation on this portfolio documents my verified engineering contributions as a <strong>Software Engineer | Data Valley Engineering Team</strong>.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── Bottom Navigation Bar ─── */}
      <section className="dva-bottom-bar">
        <div className="dva-bounds">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "24px", marginBottom: "40px" }}>
            <div>
              <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.1em", color: "#86868b", textTransform: "uppercase" }}>
                COMPANY PROJECT &middot; ONGOING DEVELOPMENT
              </span>
              <h3 style={{ fontSize: "22px", fontWeight: "700", color: "#1d1d1f", margin: "4px 0 0" }}>
                DV Labs &middot; Data Valley Training, Placements &amp; IT Solutions
              </h3>
            </div>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <a
                href="https://dvlabs.datavalley.ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="dva-btn-primary apple-pressable"
              >
                <span>Visit DV Labs Platform</span>
                <ExternalLink size={14} />
              </a>
              <Link to="/work" className="dva-btn-secondary apple-pressable">
                <span>All Projects</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BrandSignature />

      {/* ─── Lightbox Modal ─── */}
      {isLightboxOpen && (
        <div
          className="dva-modal-overlay"
          onClick={() => setIsLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged DV Labs Environment"
        >
          <div className="dva-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="dva-modal-header">
              <span className="dva-modal-title">
                DV Labs — Official Product Environment &middot; Data Valley Training, Placements &amp; IT Solutions
              </span>
              <button
                className="dva-modal-close-btn"
                onClick={() => setIsLightboxOpen(false)}
                type="button"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>
            <div className="dva-modal-body">
              <img
                src={dvLabsHeroImg}
                alt="Full resolution view of DV Labs Platform Environment"
                className="dva-modal-img"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
