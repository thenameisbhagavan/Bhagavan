import React, { useState, useEffect, useRef } from "react";
import { m as Motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  X,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Eye,
  ChevronRight,
} from "lucide-react";
import SEO from "../components/SEO";
import BrandSignature from "../components/BrandSignature";
import SpatialArchitectureCore from "../components/spatial/SpatialArchitectureCore";
import "../styles/ApplePages.css";
import "../styles/Innovation.css";

import vegacodeImg from "../assets/cert-vegacode.png";
import githubImg from "../assets/profile-github.png";
import leetcodeImg from "../assets/profile-leetcode.png";
import linkedInProfileImg from "../assets/link.png";
import trainingCert from "../assets/training.png";

import aimlWorkshopImg from "../assets/cert-aiml-workshop.jpg";
import mobileWorkshopImg from "../assets/cert-mobile-workshop.jpg";
import webWorkshopImg from "../assets/cert-web-workshop.jpg";
import pythonWorkshopImg from "../assets/cert-ds-workshop.jpg";
import powerWorkshopImg from "../assets/cert-power-workshop.jpg";

const EASE = [0.16, 1, 0.3, 1];

const LOOP_STAGES = [
  {
    id: "01",
    step: "Question",
    micro: "Isolate the real friction constraint.",
    detail: "Every build starts with what repeatedly slows real workflows down—fragmented career evaluation, bilingual medical barriers, or unverified LLM outputs.",
    example: "CareerOS · DHEERGAYUSH",
  },
  {
    id: "02",
    step: "Experiment",
    micro: "Prototype minimal working mechanics.",
    detail: "Ship narrow vertical slices in Python, FastAPI, or React first under realistic timeouts, API failures, and data edge cases.",
    example: "VegaCode 24-Hour Build",
  },
  {
    id: "03",
    step: "Observe",
    micro: "Audit actual failure modes.",
    detail: "Measure frame drops, cold-start latency, voice recognition misses in Tanglish, or parser blind spots instead of guessing.",
    example: "SHA-256 TTS Cache · Delta Sync",
  },
  {
    id: "04",
    step: "Refine",
    micro: "Replace hacks with clean invariants.",
    detail: "Lock contracts using TypeScript schemas, stateless API secret bridges, HTTP-only JWT tokens, and deterministic fallbacks.",
    example: "AI Chat Gateway · VERITAS",
  },
  {
    id: "05",
    step: "Build",
    micro: "Elevate verified experiments into products.",
    detail: "Once core reliability holds under load, wrap it inside responsive tactile motion and deploy it cleanly for daily users.",
    example: "DV Labs · VoltDrive",
  },
];

const PUBLIC_TRAILS = [
  {
    kicker: "01 / Code",
    title: "GitHub",
    url: "https://github.com/thenameisbhagavan",
    img: githubImg,
    alt: "GitHub Profile Screenshot",
  },
  {
    kicker: "02 / Algorithms",
    title: "LeetCode",
    url: "https://leetcode.com/u/AxZsDhEeto/",
    img: leetcodeImg,
    alt: "LeetCode Profile Screenshot",
  },
  {
    kicker: "03 / Network",
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/thenameisbhagavan",
    img: linkedInProfileImg,
    alt: "LinkedIn Profile Screenshot",
  },
];

const ARCHIVE_ITEMS = [
  { id: "01", filter: "ai", category: "AI / ML", title: "Artificial Intelligence Workshop", img: aimlWorkshopImg, alt: "AI/ML Workshop Certificate" },
  { id: "02", filter: "ai", category: "Data Science", title: "Python & Data Science Workshop", img: pythonWorkshopImg, alt: "Python & Data Science Workshop Certificate" },
  { id: "03", filter: "web", category: "Web Systems", title: "Web Systems Workshop", img: webWorkshopImg, alt: "Web Development Workshop Certificate" },
  { id: "04", filter: "web", category: "Mobile UI", title: "Mobile Systems Workshop", img: mobileWorkshopImg, alt: "Mobile Development Workshop Certificate" },
  { id: "05", filter: "core", category: "Automation", title: "Power & Automation Workshop", img: powerWorkshopImg, alt: "Power & Automation Workshop Certificate" },
  { id: "06", filter: "core", category: "Foundation", title: "Technical Training Foundation", img: trainingCert, alt: "Comprehensive Professional Training Certificate" },
];

function ArtifactViewer({ isOpen, onClose, imgSrc, imgAlt }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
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
          aria-label="Verified experiment artifact"
        >
          <Motion.div
            className="ap-modal-card"
            initial={{ scale: 0.96, opacity: 0, y: 14 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.97, opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <span className="ap-card-kicker">Verified experiment artifact</span>
              <button type="button" className="ap-modal-close" onClick={onClose} aria-label="Close viewer">
                <X size={18} />
              </button>
            </div>
            <img src={imgSrc} alt={imgAlt} className="lab-modal-img" />
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}

export default function InnovationJourney() {
  const heroRef = useRef(null);
  const reduce = useReducedMotion();

  const [activeLoopIdx, setActiveLoopIdx] = useState(0);
  const [archiveFilter, setArchiveFilter] = useState("all");
  const [viewer, setViewer] = useState({ isOpen: false, src: "", alt: "" });

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -32]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const openViewer = (src, alt) => setViewer({ isOpen: true, src, alt });
  const closeViewer = () => setViewer((prev) => ({ ...prev, isOpen: false }));

  const rise = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, ease: EASE, delay },
  });

  const activeLoop = LOOP_STAGES[activeLoopIdx];
  const visibleArchive = ARCHIVE_ITEMS.filter((item) =>
    archiveFilter === "all" ? true : item.filter === archiveFilter
  );

  return (
    <>
      <SEO
        title="Innovation | TheNameIsBhagavan"
        description="The experimental layer of Bhagavan (TheNameIsBhagavan). Documenting curiosity, hackathon constraints, public evidence, and experimental archives."
        keywords="Bhagavan Innovation, Experimental Layer, VegaCode Hackathon, AI Systems, GitHub, LeetCode"
      />

      <ArtifactViewer
        isOpen={viewer.isOpen}
        onClose={closeViewer}
        imgSrc={viewer.src}
        imgAlt={viewer.alt}
      />

      <div className="ap-page">
        {/* ═════════ 1 · SPLIT LAB HERO + SPATIAL CORE STAGE ═════════ */}
        <section ref={heroRef} className="ap-hero-wrap" data-nav-theme="light">
          <div className="ap-hero-split">
            <div>
              <Motion.p className="ap-eyebrow" {...rise(0.05)}>
                <span className="ap-live" aria-hidden="true" />
                Lab / 01 · Innovation &amp; Research Layer
              </Motion.p>

              <h1 className="ap-hero-title">
                <Motion.span className="ap-line" {...rise(0.12)}>Curiosity starts</Motion.span>
                <Motion.span className="ap-line ap-gradient" {...rise(0.22)}>the architecture.</Motion.span>
              </h1>

              <Motion.p className="ap-hero-sub" {...rise(0.32)}>
                Experiments, tight constraints, and public engineering signals shape every product I take into production.
              </Motion.p>

              <Motion.div className="ap-ctas" {...rise(0.42)}>
                <a href="#iteration-model" className="ap-btn ap-btn-primary">
                  Explore iteration model
                </a>
                <a href="#workshop-vault" className="ap-btn ap-btn-secondary">
                  Inspect vault
                </a>
              </Motion.div>

              <Motion.div style={{ marginTop: 18 }} {...rise(0.48)}>
                <Link className="ap-text-link" to="/credentials">
                  View verified credentials <ChevronRight size={16} strokeWidth={2.2} />
                </Link>
              </Motion.div>

              <Motion.dl className="ap-stats" {...rise(0.54)}>
                <div><dd>24h</dd><dt>Hackathon constraint</dt></div>
                <div><dd>5</dd><dt>Iteration stages</dt></div>
                <div><dd>6</dd><dt>Workshop archives</dt></div>
              </Motion.dl>
            </div>

            <Motion.div
              className="ap-stage-shell"
              style={{ y: stageY }}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.0, ease: EASE, delay: 0.25 }}
            >
              <div className="ap-glow" aria-hidden="true" />
              <div className="ap-card lab-spatial-card">
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                  <span className="ap-live" aria-hidden="true" />
                  <span className="ap-card-kicker">Selected system architectures · Live archive</span>
                </div>
                <SpatialArchitectureCore />
              </div>
            </Motion.div>
          </div>
        </section>

        {/* ═════════ 2 · DARK ITERATION MODEL CONSOLE ═════════ */}
        <section id="iteration-model" className="ap-section ap-section-dark" data-nav-theme="dark">
          <div className="ap-bounds">
            <p className="ap-kicker">Iteration model</p>
            <h2 className="ap-h2">
              How experiments
              <span className="ap-gradient"> mature into systems.</span>
            </h2>
            <p className="ap-section-sub">
              Every production capability begins as a disciplined loop under real constraints.
            </p>

            <div className="ap-console">
              <div className="ap-rail" role="tablist" aria-label="Experiment Loop">
                {LOOP_STAGES.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activeLoopIdx === idx}
                    onClick={() => setActiveLoopIdx(idx)}
                    className={`ap-rail-btn ${activeLoopIdx === idx ? "is-active" : ""}`}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: "#2997ff" }}>{item.id}</span>
                      <span style={{ fontFamily: "var(--ap-display)", fontSize: 17, fontWeight: 700 }}>
                        {item.step}
                      </span>
                    </span>
                    <ArrowRight size={14} />
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <Motion.div
                  key={activeLoop.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="lab-loop-display"
                >
                  <div className="lab-loop-top">
                    <span className="ap-period ap-period-dark">Step {activeLoop.id} / 05</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#2997ff" }}>{activeLoop.example}</span>
                  </div>
                  <h3 className="lab-loop-word ap-gradient">{activeLoop.step}</h3>
                  <p className="lab-loop-micro">{activeLoop.micro}</p>
                  <p className="lab-loop-detail">{activeLoop.detail}</p>
                </Motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* ═════════ 3 · VEGACODE 24-HOUR CONSTRAINT BENCHMARK ═════════ */}
        <section className="ap-section ap-section-white" data-nav-theme="light">
          <div className="ap-bounds">
            <div className="ap-card" style={{ background: "#fbfbfd" }}>
              <div className="lab-vega-grid">
                <div>
                  <p className="ap-kicker" style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
                    <Clock size={16} color="#0071e3" />
                    Experiment benchmark
                  </p>
                  <h2 className="lab-vega-num ap-gradient">24 HOURS</h2>
                  <p className="lab-vega-quote">
                    &ldquo;Constraints sharpen engineering decisions.&rdquo;
                  </p>

                  <div className="lab-vega-meta">
                    <div>
                      <span className="ap-card-kicker">Event</span>
                      <span style={{ fontWeight: 700, fontSize: 16, marginTop: 4 }}>VegaCode National Hackathon</span>
                    </div>
                    <div>
                      <span className="ap-card-kicker">Signal</span>
                      <span style={{ fontWeight: 700, fontSize: 16, marginTop: 4 }}>Rapid Scoping · Teamwork · Execution</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="lab-artifact-btn is-cert"
                  onClick={() => openViewer(vegacodeImg, "VegaCode National Hackathon Certificate")}
                  aria-label="View VegaCode National Hackathon Certificate"
                >
                  <img src={vegacodeImg} alt="VegaCode National Hackathon Certificate" loading="lazy" />
                  <span className="lab-artifact-pill">
                    <Eye size={14} /> Inspect certificate
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════ 4 · PUBLIC TELEMETRY ═════════ */}
        <section className="ap-section ap-section-pearl" data-nav-theme="light">
          <div className="ap-bounds">
            <p className="ap-kicker">Public telemetry</p>
            <h2 className="ap-h2">Work that leaves a public trail.</h2>

            <div className="ap-bento-3">
              {PUBLIC_TRAILS.map((card) => (
                <article key={card.kicker} className="ap-card" style={{ padding: 22 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 14 }}>
                    <div>
                      <span className="ap-card-kicker">{card.kicker}</span>
                      <h3 className="ap-card-title" style={{ marginTop: 2 }}>{card.title}</h3>
                    </div>
                    <a
                      href={card.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ap-text-link"
                      style={{ fontSize: 14 }}
                    >
                      Live profile <ArrowUpRight size={14} />
                    </a>
                  </div>

                  <button
                    type="button"
                    className="lab-artifact-btn"
                    onClick={() => openViewer(card.img, card.alt)}
                    aria-label={`Inspect ${card.title} snapshot`}
                  >
                    <img src={card.img} alt={card.alt} loading="lazy" />
                    <span className="lab-artifact-pill">
                      <Eye size={13} /> Inspect snapshot
                    </span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════ 5 · FILTERABLE EXPERIMENTAL VAULT ═════════ */}
        <section id="workshop-vault" className="ap-section ap-section-white" data-nav-theme="light">
          <div className="ap-bounds">
            <div className="ap-section-head-split">
              <div>
                <p className="ap-kicker">Experimental vault</p>
                <h2 className="ap-h2">Workshops across disciplines.</h2>
              </div>

              <div className="ap-segmented" role="tablist" aria-label="Filter workshop archive">
                {[
                  { id: "all", label: "All (06)" },
                  { id: "ai", label: "AI & Data (02)" },
                  { id: "web", label: "Web & Mobile (02)" },
                  { id: "core", label: "Automation & Core (02)" },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={archiveFilter === f.id}
                    onClick={() => setArchiveFilter(f.id)}
                    className={`ap-seg-btn ${archiveFilter === f.id ? "is-active" : ""}`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="ap-bento-3">
              {visibleArchive.map((item) => (
                <article key={item.id} className="ap-bento-card" style={{ minHeight: 190 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                    <span className="ap-period">{item.id}</span>
                    <span className="ap-card-kicker" style={{ color: "var(--ap-blue)" }}>{item.category}</span>
                  </div>
                  <h3 className="ap-card-title" style={{ marginTop: 14 }}>{item.title}</h3>
                  <button
                    type="button"
                    className="ap-card-meta"
                    style={{ background: "transparent", border: "none", padding: 0, paddingTop: 12, cursor: "pointer" }}
                    onClick={() => openViewer(item.img, item.alt)}
                  >
                    View certificate <ArrowUpRight size={14} />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════ 6 · CLOSING ═════════ */}
        <section className="ap-closing" data-nav-theme="dark">
          <div className="ap-bounds">
            <h2 className="ap-closing-title">
              Not every experiment becomes a product.
              <span className="ap-gradient"> Every serious experiment upgrades what gets built next.</span>
            </h2>
            <div className="ap-closing-links">
              <Link to="/work" className="ap-btn ap-btn-primary">
                Explore production systems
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
