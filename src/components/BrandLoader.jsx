import React, { useRef } from "react";
import { m as Motion } from "framer-motion";
import logoImg from "../assets/logo.png";
import "../styles/BrandLoader.css";

const EASE = [0.16, 1, 0.3, 1];

/**
 * BrandLoader — Apple launch sequence
 *
 * initial  Full-screen launch: the red B lives in a Liquid Glass app-icon tile
 *          wrapped by an Apple-Intelligence glow ring; the wordmark reveals
 *          letter by letter over a slim gradient progress capsule. On exit the
 *          tile zooms toward the viewer like an iOS app opening.
 * route    Lightweight Suspense fallback: a small glass capsule with the logo
 *          and an Apple activity spinner — never a full-screen takeover.
 */
export default function BrandLoader({
  mode = "initial",
  label = "TheNameIsBhagavan",
  isExiting = false,
  onExitComplete,
}) {
  // If the static HTML splash (index.html) is still on screen, the icon is
  // already visible in the exact same spot — continue from it, don't re-enter.
  const continuesSplash = useRef(
    typeof document !== "undefined" && !!document.getElementById("initial-preloader")
  ).current;

  if (mode === "route") {
    return (
      <Motion.div
        className="bl-route"
        role="status"
        aria-live="polite"
        aria-label="Loading page"
        initial={{ opacity: 0, y: -8, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -6, scale: 0.98 }}
        transition={{ duration: 0.28, ease: EASE, delay: 0.12 }}
      >
        <span className="bl-route-tile">
          <img src={logoImg} alt="" width="18" height="18" />
        </span>
        <span className="bl-spinner" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <i key={i} style={{ "--i": i }} />
          ))}
        </span>
        <span className="bl-sr">Loading…</span>
      </Motion.div>
    );
  }

  const letters = label.split("");

  return (
    <Motion.div
      className="bl-overlay"
      role="status"
      aria-live="polite"
      aria-label="Loading TheNameIsBhagavan"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55, ease: EASE, delay: 0.12 } }}
      onAnimationComplete={() => {
        if (isExiting && onExitComplete) onExitComplete();
      }}
    >
      <span className="bl-sr">Loading TheNameIsBhagavan portfolio…</span>
      <div className="bl-wash" aria-hidden="true" />

      <Motion.div
        className="bl-stage"
        exit={{ scale: 1.14, opacity: 0, filter: "blur(10px)", transition: { duration: 0.6, ease: EASE } }}
      >
        {/* App-icon tile + Apple-Intelligence ring */}
        <Motion.div
          className="bl-icon"
          initial={continuesSplash ? false : { scale: 0.62, opacity: 0, filter: "blur(14px)" }}
          animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
          transition={{ type: "spring", stiffness: 260, damping: 22, mass: 0.9 }}
        >
          <span className="bl-ring" aria-hidden="true" />
          <span className="bl-ring-glow" aria-hidden="true" />
          <span className="bl-tile">
            <img src={logoImg} alt="Bhagavan" width="56" height="56" loading="eager" decoding="sync" />
          </span>
        </Motion.div>

        {/* Wordmark — letter-by-letter reveal */}
        <p className="bl-wordmark" aria-hidden="true">
          {letters.map((ch, i) => (
            <Motion.span
              key={i}
              initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.28 + i * 0.028 }}
            >
              {ch}
            </Motion.span>
          ))}
        </p>

        <Motion.p
          className="bl-tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
        >
          Software Engineer · AI Solutions Developer
        </Motion.p>

        {/* Progress capsule */}
        <Motion.div
          className="bl-progress"
          aria-hidden="true"
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.5 }}
        >
          <span className="bl-progress-fill" />
        </Motion.div>
      </Motion.div>
    </Motion.div>
  );
}
