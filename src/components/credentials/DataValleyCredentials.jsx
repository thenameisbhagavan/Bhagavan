import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { m as Motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  Gauge,
  ListChecks,
  QrCode,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  DV_CERTIFICATES,
  DV_ISSUER,
  DV_STATS,
  DV_TRACKS,
  dvTrackLabel,
} from "../../data/datavalleyCredentials";
import "../../styles/DataValleyCredentials.css";

const EASE = [0.22, 1, 0.36, 1];
const pad = (n) => String(n).padStart(2, "0");

/* ==========================================================================
   VIEWER — full certificate + verification record, keyboard navigable
   ========================================================================== */
export function DVCertificateViewer({ index, onClose, onNavigate }) {
  const c = DV_CERTIFICATES[index];
  const total = DV_CERTIFICATES.length;
  const [copied, setCopied] = useState(false);
  const closeRef = useRef(null);

  const go = useCallback(
    (dir) => onNavigate((index + dir + total) % total),
    [index, onNavigate, total]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => setCopied(false), [index]);

  const copyId = () => {
    navigator.clipboard?.writeText(c.certNo).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const facts = [
    { icon: CalendarDays, label: "Issued", value: c.issuedLabel },
    { icon: Gauge, label: "Score", value: `${c.score} / ${c.outOf} · ${c.percent}%` },
    { icon: Award, label: "Performance", value: c.band },
    { icon: Clock, label: "Duration", value: `${c.durationMin} minutes` },
    { icon: ListChecks, label: "Format", value: `${c.questions} MCQs` },
    { icon: ShieldCheck, label: "Issuer", value: DV_ISSUER.name },
  ];

  return createPortal(
    <Motion.div
      className="dvc-viewer-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <Motion.div
        className="dvc-viewer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dvc-viewer-title"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.4, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="dvc-viewer-bar">
          <span className="dvc-viewer-count">
            <BadgeCheck size={14} />
            Certificate {pad(index + 1)} / {pad(total)}
          </span>
          <div className="dvc-viewer-bar-actions">
            <button type="button" className="dvc-icon-btn" onClick={() => go(-1)} aria-label="Previous certificate">
              <ChevronLeft size={18} />
            </button>
            <button type="button" className="dvc-icon-btn" onClick={() => go(1)} aria-label="Next certificate">
              <ChevronRight size={18} />
            </button>
            <button ref={closeRef} type="button" className="dvc-icon-btn" onClick={onClose} aria-label="Close certificate viewer">
              <X size={18} />
            </button>
          </div>
        </header>

        <div className="dvc-viewer-body">
          <AnimatePresence mode="wait" initial={false}>
            <Motion.a
              key={c.slug}
              href={c.img}
              target="_blank"
              rel="noopener noreferrer"
              className="dvc-viewer-media"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.28, ease: EASE }}
              aria-label={`Open ${c.title} certificate image in a new tab`}
            >
              <img src={c.img} alt={`${DV_ISSUER.name} certificate — ${c.title}, certificate number ${c.certNo}`} />
            </Motion.a>
          </AnimatePresence>

          <aside className="dvc-viewer-panel">
            <span className="dvc-chip">{dvTrackLabel(c.track)}</span>
            <h2 id="dvc-viewer-title" className="dvc-viewer-title">{c.title}</h2>
            <p className="dvc-viewer-summary">{c.summary}</p>

            <div className="dvc-viewer-id">
              <div>
                <span className="dvc-mini-label">Certificate No.</span>
                <code>{c.certNo}</code>
              </div>
              <button type="button" className="dvc-copy-btn" onClick={copyId} aria-label="Copy certificate number">
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <dl className="dvc-facts">
              {facts.map((f) => {
                const FactIcon = f.icon;
                return (
                  <div key={f.label} className="dvc-fact">
                    <dt><FactIcon size={13} /> {f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                );
              })}
            </dl>

            <div className="dvc-viewer-skills">
              <span className="dvc-mini-label">Skills validated · {c.skills.length}</span>
              <ul>
                {c.skills.map((s) => (
                  <li key={s}><Check size={12} /> {s}</li>
                ))}
              </ul>
            </div>

            <div className="dvc-viewer-actions">
              <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="dvc-btn dvc-btn-primary">
                <ShieldCheck size={15} />
                <span>Verify on DV Labs</span>
                <ExternalLink size={13} />
              </a>
              <a href={c.img} target="_blank" rel="noopener noreferrer" className="dvc-btn dvc-btn-ghost">
                <span>Full resolution</span>
                <ExternalLink size={13} />
              </a>
            </div>
            <p className="dvc-viewer-note">
              <QrCode size={13} /> The QR code on the certificate resolves to the same verification record.
            </p>
          </aside>
        </div>
      </Motion.div>
    </Motion.div>,
    document.body
  );
}

/* Hook so any surface can open the viewer with one line. */
function useDVViewer() {
  const [openIdx, setOpenIdx] = useState(null);
  const open = useCallback((slugOrIdx) => {
    const idx =
      typeof slugOrIdx === "number"
        ? slugOrIdx
        : DV_CERTIFICATES.findIndex((c) => c.slug === slugOrIdx);
    if (idx >= 0) setOpenIdx(idx);
  }, []);
  const viewer = (
    <AnimatePresence>
      {openIdx !== null && (
        <DVCertificateViewer
          key="dvc-viewer"
          index={openIdx}
          onNavigate={setOpenIdx}
          onClose={() => setOpenIdx(null)}
        />
      )}
    </AnimatePresence>
  );
  return { open, viewer };
}

/* ==========================================================================
   SHARED PIECES
   ========================================================================== */
export function DVIssuerStrip({ tone = "light" }) {
  return (
    <div className={`dvc-issuer dvc-issuer--${tone}`}>
      <div className="dvc-issuer-main">
        <ShieldCheck size={16} />
        <span>
          Issued by <strong>{DV_ISSUER.name}</strong> · IT Solutions, Trainings &amp; Placements
        </span>
      </div>
      <ul className="dvc-issuer-badges">
        {DV_ISSUER.accreditations.map((a) => (
          <li key={a.id} title={a.sub}>
            <BadgeCheck size={13} />
            {a.label}
          </li>
        ))}
        <li title="Every certificate resolves to a public record on labs.datavalley.ai">
          <QrCode size={13} />
          QR &amp; ID verifiable
        </li>
      </ul>
    </div>
  );
}

export function DVStats({ tone = "light" }) {
  const items = [
    { value: DV_STATS.count, label: "Official certificates" },
    { value: DV_STATS.questions.toLocaleString("en-IN"), label: "Assessment questions" },
    { value: `${DV_STATS.hours}h`, label: "Timed assessment" },
    { value: DV_STATS.skills, label: "Skills validated" },
  ];
  return (
    <dl className={`dvc-stats dvc-stats--${tone}`}>
      {items.map((s) => (
        <div key={s.label} className="dvc-stat">
          <dd>{s.value}</dd>
          <dt>{s.label}</dt>
        </div>
      ))}
    </dl>
  );
}

function DVCertCard({ c, onOpen }) {
  return (
    <article className="dvc-card">
      <button
        type="button"
        className="dvc-card-media"
        onClick={onOpen}
        aria-label={`View certificate: ${c.title}`}
      >
        <img src={c.thumb} alt="" loading="lazy" decoding="async" width="720" height="480" />
        <span className="dvc-card-zoom">View certificate</span>
      </button>
      <div className="dvc-card-body">
        <div className="dvc-card-top">
          <span className="dvc-card-track">{dvTrackLabel(c.track)}</span>
          <span className="dvc-card-date">{c.issuedLabel}</span>
        </div>
        <h3 className="dvc-card-title">{c.title}</h3>
        <code className="dvc-card-id">{c.certNo}</code>
        <div className="dvc-card-actions">
          <button type="button" className="dvc-link-btn" onClick={onOpen}>
            Details <ArrowRight size={13} />
          </button>
          <a
            href={c.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="dvc-verify-link"
            aria-label={`Verify ${c.title} certificate on DV Labs`}
          >
            <ShieldCheck size={13} /> Verify
          </a>
        </div>
      </div>
    </article>
  );
}

/* ==========================================================================
   CREDENTIALS PAGE — full suite: stats, filters, gallery, verification ledger
   ========================================================================== */
export function DVCredentialsSuite({ label = "01 · OFFICIAL CERTIFICATIONS" }) {
  const [track, setTrack] = useState("all");
  const { open, viewer } = useDVViewer();

  const tabs = useMemo(
    () => [
      { id: "all", label: "All", count: DV_CERTIFICATES.length },
      ...DV_TRACKS.map((t) => ({
        id: t.id,
        label: t.label,
        count: DV_CERTIFICATES.filter((c) => c.track === t.id).length,
      })),
    ],
    []
  );

  const visible = useMemo(
    () =>
      DV_CERTIFICATES.map((c, idx) => ({ c, idx })).filter(
        ({ c }) => track === "all" || c.track === track
      ),
    [track]
  );

  return (
    <section id="datavalley-certifications" className="dvc-suite" data-nav-theme="light">
      {viewer}
      <div className="dvc-bounds">
        <div className="dvc-suite-head">
          <div>
            <span className="dvc-label">{label}</span>
            <h2 className="dvc-suite-title">
              Thirteen assessments.
              <br />
              <span>Every one verifiable.</span>
            </h2>
            <p className="dvc-suite-lead">
              Timed, 90-question assessments issued by {DV_ISSUER.name} across AI, full-stack engineering,
              systems, security and professional communication. Each certificate carries a unique ID that
              resolves to a public verification record.
            </p>
          </div>
          <DVStats />
        </div>

        <DVIssuerStrip />

        <div className="dvc-tabs" role="tablist" aria-label="Filter certificates by track">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={track === t.id}
              className={`dvc-tab ${track === t.id ? "is-active" : ""}`}
              onClick={() => setTrack(t.id)}
            >
              {t.label}
              <span className="dvc-tab-count">{pad(t.count)}</span>
            </button>
          ))}
        </div>

        <Motion.div layout className="dvc-grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map(({ c, idx }) => (
              <Motion.div
                key={c.slug}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.32, ease: EASE }}
              >
                <DVCertCard c={c} onOpen={() => open(idx)} />
              </Motion.div>
            ))}
          </AnimatePresence>
        </Motion.div>

        <div className="dvc-ledger">
          <div className="dvc-ledger-head">
            <div>
              <span className="dvc-label">Verification ledger</span>
              <h3>Check any certificate in one click.</h3>
            </div>
            <a href={DV_ISSUER.verifyPortal} target="_blank" rel="noopener noreferrer" className="dvc-link-btn">
              labs.datavalley.ai <ExternalLink size={12} />
            </a>
          </div>
          <div className="dvc-ledger-scroll">
            <table className="dvc-ledger-table">
              <thead>
                <tr>
                  <th scope="col">Program</th>
                  <th scope="col">Certificate No.</th>
                  <th scope="col">Issued</th>
                  <th scope="col">Result</th>
                  <th scope="col"><span className="dvc-sr">Verify</span></th>
                </tr>
              </thead>
              <tbody>
                {DV_CERTIFICATES.map((c, idx) => (
                  <tr key={c.slug}>
                    <th scope="row">
                      <button type="button" className="dvc-ledger-name" onClick={() => open(idx)}>
                        {c.title}
                      </button>
                    </th>
                    <td><code>{c.certNo}</code></td>
                    <td>{c.issuedLabel}</td>
                    <td>{c.percent}% · {c.band}</td>
                    <td>
                      <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="dvc-verify-link">
                        <ShieldCheck size={13} /> Verify
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   HOME — showcase: fanned certificate stage + stats + continuous rail
   ========================================================================== */
export function DVHomeShowcase() {
  const { open, viewer } = useDVViewer();
  const reduceMotion = useReducedMotion();
  const stageRef = useRef(null);
  const inView = useInView(stageRef, { margin: "-15% 0px" });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = DV_CERTIFICATES.length;

  useEffect(() => {
    if (reduceMotion || paused || !inView) return undefined;
    const t = setInterval(() => setActive((i) => (i + 1) % total), 4200);
    return () => clearInterval(t);
  }, [reduceMotion, paused, inView, total]);

  const current = DV_CERTIFICATES[active];
  const stack = [0, 1, 2].map((o) => DV_CERTIFICATES[(active + o) % total]);

  return (
    <section id="certifications" className="dvc-home" data-nav-theme="light">
      {viewer}
      <div className="dvc-bounds">
        <div className="dvc-home-grid">
          <div className="dvc-home-copy">
            <span className="dvc-eyebrow">
              <BadgeCheck size={13} /> OFFICIAL CERTIFICATIONS · {DV_ISSUER.name.toUpperCase()}
            </span>
            <h2 className="dvc-home-title">
              Verified across <span>{DV_STATS.count} disciplines.</span>
            </h2>
            <p className="dvc-home-lead">
              From Generative AI and agentic systems to full-stack, IoT, VLSI and cyber security — each
              credential is a timed, 90-question assessment with a public verification record.
            </p>

            <DVStats />

            <div className="dvc-home-actions">
              <Link to="/credentials#datavalley-certifications" className="dvc-btn dvc-btn-dark">
                <span>View all certificates</span>
                <ArrowRight size={15} />
              </Link>
              <a href={current.verifyUrl} target="_blank" rel="noopener noreferrer" className="dvc-btn dvc-btn-ghost">
                <ShieldCheck size={15} />
                <span>Verify this one</span>
              </a>
            </div>
          </div>

          <div
            ref={stageRef}
            className="dvc-fan"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className="dvc-fan-stage">
              <AnimatePresence initial={false}>
              {stack
                .map((c, depth) => ({ c, depth }))
                .reverse()
                .map(({ c, depth }) => (
                  <Motion.button
                    key={c.slug}
                    type="button"
                    className={`dvc-fan-card depth-${depth}`}
                    tabIndex={depth === 0 ? 0 : -1}
                    aria-hidden={depth !== 0}
                    aria-label={depth === 0 ? `View certificate: ${c.title}` : undefined}
                    onClick={() => depth === 0 && open(c.slug)}
                    initial={false}
                    animate={{
                      x: depth * 26,
                      y: depth * -20,
                      rotate: depth * 3.2,
                      scale: 1 - depth * 0.06,
                      opacity: 1 - depth * 0.22,
                    }}
                    exit={{ x: -70, y: 24, rotate: -6, opacity: 0, transition: { duration: 0.5, ease: EASE } }}
                    transition={{ duration: 0.7, ease: EASE }}
                    style={{ zIndex: 3 - depth }}
                  >
                    <img src={depth === 0 ? c.img : c.thumb} alt="" draggable="false" />
                  </Motion.button>
                ))}
              </AnimatePresence>
            </div>

            <div className="dvc-fan-caption" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <Motion.div
                  key={current.slug}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="dvc-chip">{dvTrackLabel(current.track)}</span>
                  <strong>{current.title}</strong>
                  <code>{current.certNo}</code>
                </Motion.div>
              </AnimatePresence>
              <div className="dvc-fan-dots" role="tablist" aria-label="Choose certificate">
                {DV_CERTIFICATES.map((c, i) => (
                  <button
                    key={c.slug}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-label={c.short}
                    className={i === active ? "is-active" : ""}
                    onClick={() => setActive(i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`dvc-rail ${reduceMotion ? "is-static" : ""}`}>
        <div className="dvc-rail-track">
          {[0, 1].map((loop) =>
            DV_CERTIFICATES.map((c, idx) => (
              <button
                key={`${loop}-${c.slug}`}
                type="button"
                className="dvc-rail-item"
                onClick={() => open(idx)}
                aria-hidden={loop === 1}
                tabIndex={loop === 1 ? -1 : 0}
                aria-label={loop === 0 ? `View certificate: ${c.title}` : undefined}
              >
                <img src={c.thumb} alt="" loading="lazy" decoding="async" width="720" height="480" />
                <span>{c.short}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   COMPACT — inline strip for Resume / other record pages
   ========================================================================== */
export function DVCompactStrip({ title = "Official Data Valley certifications" }) {
  const { open, viewer } = useDVViewer();
  return (
    <div className="dvc-compact">
      {viewer}
      <div className="dvc-compact-head">
        <div>
          <span className="dvc-label">
            <BadgeCheck size={12} /> {DV_STATS.count} verified · {DV_STATS.skills} skills
          </span>
          <h3>{title}</h3>
        </div>
        <Link to="/credentials#datavalley-certifications" className="dvc-link-btn">
          All certificates <ArrowRight size={13} />
        </Link>
      </div>
      <ul className="dvc-compact-list">
        {DV_CERTIFICATES.map((c, idx) => (
          <li key={c.slug}>
            <button type="button" onClick={() => open(idx)} className="dvc-compact-item">
              <img src={c.thumb} alt="" loading="lazy" decoding="async" width="720" height="480" />
              <span className="dvc-compact-text">
                <strong>{c.short}</strong>
                <code>{c.certNo}</code>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
