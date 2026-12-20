/**
 * FlagshipShowcase — apple.com product-tile presentation for the two flagships.
 *
 *  ┌──────────────────────────────────────────────┐
 *  │        eyebrow · TITLE · tagline · copy       │  centred headline block
 *  │        [Explore …]   Visit live site ↗        │  Apple blue pill + link
 *  │   ┌──────────── Safari window ────────────┐   │  the product, large
 *  │   │ ● ● ●        🔒 domain.com             │   │
 *  │   │            screenshot                  │   │
 *  │   └────────────────────────────────────────┘   │
 *  │   [ 01 highlight ][ 02 highlight ][ 03 … ]     │  auto-advancing highlights
 *  │   Stack · Role                                 │  spec row
 *  └──────────────────────────────────────────────┘
 */
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { m as Motion, AnimatePresence, useInView } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import dvLabsHeroImg from "../../assets/dvlabs-hero.jpg";
import dvAssessmentImg from "../../assets/datavalley-assessment-platform.png";
import dheergayushHeroImg from "../../assets/dheergayush-hero.jpg";
import "../../styles/FlagshipShowcase.css";

const EASE = [0.16, 1, 0.3, 1];
const AUTOPLAY_MS = 5200;

const FLAGSHIPS = [
  {
    id: "dvlabs",
    theme: "light",
    eyebrow: "Company flagship · Data Valley",
    status: "Live in production",
    title: "DV Labs",
    tagline: "Where vision meets execution.",
    desc: "An AI-guided capstone-to-career platform where cohorts build, verify and defend real software through milestone-locked sprints and automated viva evaluation.",
    cta: { label: "Explore DV Labs", path: "/work/dv-labs-platform" },
    stack: ["Next.js", "React 19", "TypeScript", "MongoDB Atlas"],
    role: "Software Engineer — web modules, AI viva pipelines, assessment sync",
    highlights: [
      {
        title: "Milestone-locked sprints",
        desc: "Every capstone stage unlocks only after architectural review.",
        img: dvLabsHeroImg,
        alt: "DV Labs platform — Where vision meets execution",
        domain: "dvlabs.datavalley.ai",
        url: "https://dvlabs.datavalley.ai/",
      },
      {
        title: "AI viva defense",
        desc: "Real-time technical interrogation verifies true code ownership.",
        img: dvLabsHeroImg,
        alt: "DV Labs automated AI viva defense workflow",
        domain: "dvlabs.datavalley.ai",
        url: "https://dvlabs.datavalley.ai/",
      },
      {
        title: "Assessment canvas",
        desc: "40-question timed exams with JWT security and zero-loss auto-sync.",
        img: dvAssessmentImg,
        alt: "DV Labs assessment platform — timed testing canvas",
        domain: "dv-assesments.vercel.app",
        url: "https://dv-assesments.vercel.app/",
        path: "/work/data-valley-assessment-platform",
      },
    ],
  },
  {
    id: "dheergayush",
    theme: "dark",
    eyebrow: "Healthcare intelligence · Clinical AI",
    status: "Voice & multimodal",
    title: "DHEERGAYUSH",
    tagline: "Healthcare interaction. In every language.",
    desc: "A bilingual clinical voice system bridging Telugu and English for rural telemedicine — GPT-4o-mini reasoning with a real-time, lip-synced doctor avatar.",
    cta: { label: "Explore the architecture", path: "/work#dheergayush-work" },
    stack: ["Next.js 15", "OpenAI", "Gemini", "Web Audio API"],
    role: "AI Developer — bilingual voice pipeline, RAG triage, avatar sync",
    highlights: [
      {
        title: "Bilingual voice pipeline",
        desc: "Low-latency speech bridging native Telugu and clinical English.",
        img: dheergayushHeroImg,
        alt: "DHEERGAYUSH — consult a certified Vaidya from wherever you are",
        domain: "dheergayush.com",
        caption: "Telugu ↔ English · voice synthesis",
      },
      {
        title: "Clinical reasoning & RAG",
        desc: "Grounded medical and Ayurvedic retrieval with GPT-4o-mini triage.",
        img: dheergayushHeroImg,
        alt: "DHEERGAYUSH clinical reasoning",
        domain: "dheergayush.com",
        caption: "GPT-4o-mini · medical RAG engine",
      },
      {
        title: "Audio-driven 2D avatar",
        desc: "Real-time lip sync gives warm, reassuring visual guidance.",
        img: dheergayushHeroImg,
        alt: "DHEERGAYUSH audio-driven avatar",
        domain: "dheergayush.com",
        caption: "Audio-driven 2D lip synchronization",
      },
    ],
  },
];

export default function FlagshipShowcase() {
  return (
    <div className="fx-stack">
      {FLAGSHIPS.map((f) => (
        <FlagshipTile key={f.id} flagship={f} />
      ))}
    </div>
  );
}

function FlagshipTile({ flagship }) {
  const navigate = useNavigate();
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const current = flagship.highlights[active];
  const dark = flagship.theme === "dark";

  // Apple "highlights" autoplay: advance while visible, stop once the user picks one
  useEffect(() => {
    if (!autoplay || !inView) return undefined;
    const t = setTimeout(() => setActive((i) => (i + 1) % flagship.highlights.length), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [active, autoplay, inView, flagship.highlights.length]);

  const pick = (i) => {
    setAutoplay(false);
    setActive(i);
  };

  const ctaPath = current.path || flagship.cta.path;
  const liveUrl = current.url;

  return (
    <article
      ref={ref}
      className={`fx-tile ${dark ? "fx-dark" : "fx-light"}`}
      data-nav-theme={dark ? "dark" : undefined}
      data-ax-skip=""
      aria-labelledby={`fx-${flagship.id}-title`}
    >
      {dark && <div className="fx-glow" aria-hidden="true" />}

      <Motion.header
        className="fx-head"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <p className="fx-eyebrow">
          <span className="fx-dot" aria-hidden="true" />
          {flagship.status}
          <span className="fx-sep" aria-hidden="true">·</span>
          <span className="fx-eyebrow-muted">{flagship.eyebrow}</span>
        </p>
        <h3 id={`fx-${flagship.id}-title`} className="fx-title">
          {flagship.title}
        </h3>
        <p className="fx-tagline">{flagship.tagline}</p>
        <p className="fx-desc">{flagship.desc}</p>
        <div className="fx-ctas">
          <button type="button" className="fx-btn" onClick={() => navigate(ctaPath)}>
            {current.path ? "Explore the assessment system" : flagship.cta.label}
          </button>
          {liveUrl && (
            <a className="fx-link" href={liveUrl} target="_blank" rel="noopener noreferrer">
              Visit live site <ArrowUpRight size={15} strokeWidth={2.2} />
            </a>
          )}
        </div>
      </Motion.header>

      {/* The product, in a Safari window */}
      <Motion.div
        className="fx-device"
        initial={{ opacity: 0, y: 60, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.1, ease: EASE, delay: 0.1 }}
      >
        <div className="fx-chrome">
          <span className="fx-lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="fx-url">
            <Lock size={11} strokeWidth={2.4} aria-hidden="true" />
            <AnimatePresence mode="wait" initial={false}>
              <Motion.span
                key={current.domain}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                {current.domain}
              </Motion.span>
            </AnimatePresence>
          </span>
          <span className="fx-chrome-end">
            {current.caption && (
              <AnimatePresence mode="wait" initial={false}>
                <Motion.span
                  key={current.caption}
                  className="fx-caption"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25, ease: EASE }}
                >
                  <span className="fx-dot" aria-hidden="true" />
                  {current.caption}
                </Motion.span>
              </AnimatePresence>
            )}
          </span>
        </div>
        <div className="fx-screen">
          <AnimatePresence mode="wait" initial={false}>
            <Motion.img
              key={`${current.img}-${active}`}
              src={current.img}
              alt={current.alt}
              loading="lazy"
              decoding="async"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
            />
          </AnimatePresence>
        </div>
      </Motion.div>

      {/* Highlights */}
      <div className="fx-highlights" role="tablist" aria-label={`${flagship.title} highlights`}>
        {flagship.highlights.map((h, i) => {
          const isActive = i === active;
          return (
            <button
              key={h.title}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`fx-hl ${isActive ? "is-active" : ""}`}
              onClick={() => pick(i)}
            >
              <span className="fx-hl-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="fx-hl-title">{h.title}</span>
              <span className="fx-hl-desc">{h.desc}</span>
              <span className="fx-hl-track" aria-hidden="true">
                {isActive && (
                  <span
                    key={`${active}-${autoplay && inView}`}
                    className={`fx-hl-progress ${autoplay && inView ? "is-running" : "is-full"}`}
                    style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Spec row */}
      <dl className="fx-specs">
        <div>
          <dt>Built with</dt>
          <dd>{flagship.stack.join(" · ")}</dd>
        </div>
        <div>
          <dt>My role</dt>
          <dd>{flagship.role}</dd>
        </div>
      </dl>
    </article>
  );
}
