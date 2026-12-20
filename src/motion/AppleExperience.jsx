/**
 * ════════════════════════════════════════════════════════════════════════
 *  APPLE EXPERIENCE ENGINE
 *  One global layer that gives every route the same Apple-grade motion:
 *
 *   • <PageFrame>          — cinematic route enter / exit (blur · lift · fade)
 *   • <ScrollProgress>     — spring-smoothed reading progress hairline
 *   • <AppleMotionEngine>  — auto-enhancement of page content:
 *        – scroll reveals for headings, copy and cards (staggered per grid)
 *        – cursor spotlight on cards
 *        – magnetic primary buttons
 *        – hero "recede" depth effect while scrolling away
 *
 *  Safety rules (so it never fights existing animation code):
 *   • Uses the individual CSS `translate` / `scale` properties, never
 *     `transform`, so framer-motion / GSAP transforms keep working.
 *   • Skips any element (or ancestor) already driven by inline motion styles.
 *   • Untagged elements are always visible — failure mode is "no animation".
 *   • Fully disabled under prefers-reduced-motion.
 * ════════════════════════════════════════════════════════════════════════
 */
import React, { useEffect, useState, useCallback } from "react";
import { useLocation } from "react-router-dom";
import { m as Motion, useScroll, useSpring, useTransform } from "framer-motion";
import "../styles/AppleExperience.css";

const AX_EASE = [0.16, 1, 0.3, 1];

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const canHover = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ────────────────────────────────────────────────────────────────────────
   1. PAGE FRAME — route-level enter / exit choreography
   ──────────────────────────────────────────────────────────────────────── */
const frameVariants = {
  initial: { opacity: 0, y: 18 },
  enter: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: AX_EASE },
  },
  exit: {
    opacity: 0,
    y: -14,
    transition: { duration: 0.32, ease: [0.4, 0, 1, 1] },
  },
};

export function PageFrame({ children }) {
  if (prefersReduced()) return <>{children}</>;
  return (
    <Motion.div
      className="ax-page-frame"
      variants={frameVariants}
      initial="initial"
      animate="enter"
      exit="exit"
      onAnimationComplete={(def) => {
        if (def === "enter") window.dispatchEvent(new CustomEvent("ax:page-ready"));
      }}
    >
      {children}
    </Motion.div>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   2. SCROLL PROGRESS — spring-smoothed hairline under the navbar
   ──────────────────────────────────────────────────────────────────────── */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });
  const opacity = useTransform(scrollYProgress, [0, 0.015, 0.985, 1], [0, 1, 1, 0.6]);
  return <Motion.div className="ax-scroll-progress" style={{ scaleX, opacity }} aria-hidden="true" />;
}

/* ────────────────────────────────────────────────────────────────────────
   3. MOTION ENGINE — auto-enhances whatever page is mounted
   ──────────────────────────────────────────────────────────────────────── */

// Headings & lead copy that get a soft blur-lift reveal
const TEXT_SELECTOR = [
  "h2",
  "h3",
  "[class*='eyebrow']",
  "[class*='kicker']",
  "[class*='section-label']",
  "[class*='lead']",
  "[class*='sub']:is(p)",
  "[class*='desc']:is(p)",
].join(",");

// Card-like surfaces: a class token whose LAST segment names a surface.
// "es-ik-card" ✓   "cred-cert-tile" ✓   "card-body" ✗   "cards-grid" ✗
const CARD_TOKENS = new Set(["card", "tile", "bento", "panel", "cell"]);
function isCardish(el) {
  const cls = typeof el.className === "string" ? el.className : "";
  if (!cls) return false;
  return cls.split(/\s+/).some((token) => {
    const parts = token.toLowerCase().split(/[-_]+/).filter(Boolean);
    return parts.length > 0 && CARD_TOKENS.has(parts[parts.length - 1]);
  });
}

// Buttons that get the magnetic pull
const MAGNET_SELECTOR = [
  "button[class*='btn']",
  "button[class*='cta']",
  "button[class*='pill']",
  "a[class*='btn']",
  "a[class*='cta']",
  "a[class*='pill']",
].join(",");

const SKIP_ZONE = "footer, header, nav, [role='dialog'], [data-ax-skip], .ax-skip";

/** Is this element (or an ancestor inside main) already driven by inline motion? */
function isMotionDriven(el, stopAt) {
  let node = el;
  let depth = 0;
  while (node && node !== stopAt && depth < 14) {
    if (node.classList?.contains("ax-page-frame")) return false; // route frame, not a reveal
    const s = node.style;
    if (s && (s.opacity !== "" || s.transform !== "" || s.willChange !== "" || s.filter !== "")) {
      return true;
    }
    node = node.parentElement;
    depth += 1;
  }
  return false;
}

function isUsableSize(el) {
  const r = el.getBoundingClientRect();
  return r.width > 24 && r.height > 12 && r.height < window.innerHeight * 1.6;
}

export function AppleMotionEngine() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (prefersReduced()) return undefined;

    const root = document.querySelector("main");
    if (!root) return undefined;

    const tagged = new Set();
    const cleanups = [];

    /* ── Reveal observer ─────────────────────────────────────────── */
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          io.unobserve(el);
          el.setAttribute("data-ax", "in");
          // Hand transitions back to the component's own CSS once settled.
          const delay = parseFloat(el.style.getPropertyValue("--ax-d") || "0") * 1000;
          window.setTimeout(() => {
            if (el.getAttribute("data-ax") === "in") el.setAttribute("data-ax", "done");
          }, 1300 + delay);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    const tagReveal = (el, kind, delay) => {
      if (tagged.has(el) || el.hasAttribute("data-ax")) return;
      tagged.add(el);
      el.setAttribute("data-ax-kind", kind);
      el.style.setProperty("--ax-d", `${delay.toFixed(3)}s`);
      // Already on screen at scan time → reveal immediately (no "pop").
      const r = el.getBoundingClientRect();
      const visibleNow = r.top < window.innerHeight * 0.92 && r.bottom > 0;
      el.setAttribute("data-ax", visibleNow ? "done" : "pending");
      if (!visibleNow) io.observe(el);
    };

    /* ── Spotlight (delegated) ───────────────────────────────────── */
    const attachSpotlight = (card) => {
      if (card.querySelector(":scope > .ax-glow")) return;
      if (getComputedStyle(card).position === "static") card.style.position = "relative";
      const glow = document.createElement("span");
      glow.className = "ax-glow";
      glow.setAttribute("aria-hidden", "true");
      card.appendChild(glow);
      card.setAttribute("data-ax-spot", "");
    };

    /* ── Scan the page ───────────────────────────────────────────── */
    const scan = () => {
      const sections = Array.from(root.querySelectorAll("section"));
      const hero = sections[0];

      sections.forEach((section, sIdx) => {
        if (section.closest(SKIP_ZONE)) return;
        const isHero = sIdx === 0;

        // Text reveals (skip the hero — it has bespoke intro choreography)
        if (!isHero) {
          section.querySelectorAll(TEXT_SELECTOR).forEach((el, i) => {
            if (el.closest(SKIP_ZONE) || isMotionDriven(el, root)) return;
            if (el.closest("[data-ax]") && el.closest("[data-ax]") !== el) return;
            if (!isUsableSize(el)) return;
            tagReveal(el, "text", Math.min(i, 4) * 0.06);
          });
        }

        // Cards — stagger by position among siblings so grids cascade
        const cards = Array.from(section.querySelectorAll("[class]")).filter(isCardish);
        const cardSet = new Set(cards);
        cards.forEach((card) => {
          if (card.closest(SKIP_ZONE)) return;
          // Only the outermost card-like element
          let up = card.parentElement;
          while (up && up !== section) {
            if (cardSet.has(up)) return;
            up = up.parentElement;
          }
          if (!isUsableSize(card)) return;

          if (canHover()) attachSpotlight(card);

          if (isHero || isMotionDriven(card, root)) return;
          if (card.closest("[data-ax]") && card.closest("[data-ax]") !== card) return;
          const siblings = card.parentElement ? Array.from(card.parentElement.children) : [card];
          const idx = Math.max(0, siblings.indexOf(card));
          tagReveal(card, "card", Math.min(idx, 6) * 0.07);
        });
      });

      // Magnetic CTAs
      if (canHover()) {
        root.querySelectorAll(MAGNET_SELECTOR).forEach((btn) => {
          if (btn.closest("footer") || btn.closest("[role='dialog']")) return;
          const r = btn.getBoundingClientRect();
          if (r.width > 320 || r.height > 72) return; // only compact buttons
          btn.setAttribute("data-ax-mag", "");
        });
      }

      return hero;
    };

    /* ── Hero recede (scroll-linked depth) ───────────────────────── */
    let heroLayers = [];
    let heroHeight = 1;
    const setupHero = (hero) => {
      if (!hero || hero.closest(SKIP_ZONE)) return;
      const h = hero.getBoundingClientRect().height;
      if (h > window.innerHeight * 1.5 || h < 280) return;
      heroHeight = h;
      heroLayers = Array.from(hero.children).filter((child) => {
        const cs = getComputedStyle(child);
        return cs.position !== "absolute" && cs.position !== "fixed" && child.style.transform === "";
      });
      heroLayers.forEach((l) => l.setAttribute("data-ax-hero-layer", ""));
    };

    const applyHero = () => {
      if (heroLayers.length === 0) return;
      const p = Math.min(1, Math.max(0, window.scrollY / (heroHeight * 0.95)));
      heroLayers.forEach((layer) => {
        if (p <= 0.001) {
          layer.style.translate = "";
          layer.style.scale = "";
          layer.style.opacity = "";
          return;
        }
        layer.style.translate = `0 ${(p * heroHeight * 0.18).toFixed(1)}px`;
        layer.style.scale = `${(1 - p * 0.05).toFixed(4)}`;
        layer.style.opacity = `${(1 - p * 0.75).toFixed(3)}`;
      });
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        applyHero();

      });
    };

    /* ── WWDC layer C: Apple-Intelligence glow on dark stages ───── */
    const auroras = [];
    const setupAuroras = () => {
      const sections = Array.from(root.querySelectorAll("section[data-nav-theme='dark']"));
      sections.forEach((section) => {
        if (section.closest(SKIP_ZONE) || section.querySelector(":scope > .ax-aurora")) return;
        if (section.parentElement?.closest("section")) return;
        if (getComputedStyle(section).position === "static") section.style.position = "relative";
        section.style.isolation = "isolate";
        const aurora = document.createElement("div");
        aurora.className = "ax-aurora";
        aurora.setAttribute("aria-hidden", "true");
        aurora.innerHTML = '<span class="ax-aurora-line"></span><span class="ax-aurora-bloom"></span>';
        section.insertBefore(aurora, section.firstChild);
        auroras.push(aurora);
      });
    };

    /* ── WWDC layer C2: titanium ink on dark-stage headlines ────── */
    const inked = new Set();
    const setupInk = () => {
      root.querySelectorAll("section[data-nav-theme='dark'] h2").forEach((h) => {
        if (inked.has(h) || h.closest(SKIP_ZONE)) return;
        const onlyText = Array.from(h.children).every((c) => c.tagName === "BR");
        if (!onlyText) return;
        const cs = getComputedStyle(h);
        if (cs.backgroundClip === "text" || cs.webkitBackgroundClip === "text") return;
        inked.add(h);
        h.setAttribute("data-ax-ink", "");
      });
    };

    /* ── Phone layer: iOS page dots under swipe decks ───────────── */
    const decks = []; // { scroller, dots, onScroll }
    const setupDecks = () => {
      if (window.innerWidth > 760) return;
      root.querySelectorAll("*").forEach((el) => {
        if (el.closest(SKIP_ZONE) || el.hasAttribute("data-ax-deck")) return;
        const cs = getComputedStyle(el);
        if (cs.overflowX !== "auto" && cs.overflowX !== "scroll") return;
        if (el.scrollWidth <= el.clientWidth + 40) return;
        const items = Array.from(el.children).filter((c) => getComputedStyle(c).display !== "none");
        if (items.length < 2 || items.length > 12) return;
        // decks of cards only — pill strips & chip rows keep their own look
        if (items[0].getBoundingClientRect().width < el.clientWidth * 0.55) return;
        // respect components that already ship a pager / counter
        const host = el.parentElement;
        if (host && host.querySelector("[class*='dot'], [class*='indicator'], [class*='pager'], [class*='counter']")) return;

        el.setAttribute("data-ax-deck", "");
        const dark = !!el.closest("[data-nav-theme='dark']");
        const dots = document.createElement("div");
        dots.className = `ax-deck-dots${dark ? " is-dark" : ""}`;
        dots.setAttribute("role", "tablist");
        dots.setAttribute("aria-label", "Cards");
        items.forEach((item, i) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "ax-deck-dot";
          b.setAttribute("aria-label", `Show card ${i + 1} of ${items.length}`);
          b.addEventListener("click", () => {
            el.scrollTo({ left: item.offsetLeft - items[0].offsetLeft, behavior: "smooth" });
          });
          dots.appendChild(b);
        });
        el.insertAdjacentElement("afterend", dots);

        const sync = () => {
          const left = el.scrollLeft;
          const base = items[0].offsetLeft;
          let best = 0;
          let bestDist = Infinity;
          items.forEach((item, i) => {
            const d = Math.abs(item.offsetLeft - base - left);
            if (d < bestDist) {
              bestDist = d;
              best = i;
            }
          });
          if (left + el.clientWidth >= el.scrollWidth - 4) best = items.length - 1;
          Array.from(dots.children).forEach((d, i) => d.classList.toggle("is-active", i === best));
        };
        let raf = null;
        const onDeckScroll = () => {
          if (raf) return;
          raf = requestAnimationFrame(() => {
            raf = null;
            sync();
          });
        };
        el.addEventListener("scroll", onDeckScroll, { passive: true });
        sync();
        decks.push({ scroller: el, dots, onDeckScroll });
      });
    };

    /* ── WWDC layer D: counting stats ────────────────────────────── */
    const NUM_RE = /^(\d{1,4})(\+|%|K\+?|x)?$/;
    const counterIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          counterIO.unobserve(entry.target);
          const node = entry.target.firstChild;
          const final = node.nodeValue;
          const [, digits, suffix = ""] = final.trim().match(NUM_RE) || [];
          if (!digits) return;
          const target = parseInt(digits, 10);
          const t0 = performance.now();
          const dur = Math.min(1800, 700 + target * 2);
          const tick = (now) => {
            if (!node.isConnected) return;
            const k = Math.min(1, (now - t0) / dur);
            const v = Math.round(target * (1 - Math.pow(1 - k, 4)));
            node.nodeValue = k >= 1 ? final : `${v}${suffix}`;
            if (k < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.6 }
    );
    const counted = new Set();
    const setupCounters = () => {
      root.querySelectorAll("span, strong, div, p, b").forEach((el) => {
        if (counted.has(el) || el.childNodes.length !== 1 || el.firstChild.nodeType !== 3) return;
        const txt = el.firstChild.nodeValue.trim();
        const m = txt.match(NUM_RE);
        if (!m || m[1].startsWith("0")) return;
        const n = parseInt(m[1], 10);
        if (n < 10 || (n >= 1900 && n <= 2100)) return; // skip tiny values & years
        if (parseFloat(getComputedStyle(el).fontSize) < 18) return; // only display stats
        if (el.closest(SKIP_ZONE)) return;
        counted.add(el);
        counterIO.observe(el);
      });
    };

    /* ── Pointer: spotlight + magnet (single delegated handler) ──── */
    let magnetEl = null;
    let magnetTarget = { x: 0, y: 0 };
    let magnetCurrent = { x: 0, y: 0 };
    let magnetRaf = null;

    const runMagnet = () => {
      magnetCurrent.x += (magnetTarget.x - magnetCurrent.x) * 0.18;
      magnetCurrent.y += (magnetTarget.y - magnetCurrent.y) * 0.18;
      const settled =
        Math.abs(magnetTarget.x - magnetCurrent.x) < 0.05 &&
        Math.abs(magnetTarget.y - magnetCurrent.y) < 0.05;
      if (magnetEl) {
        magnetEl.style.translate =
          settled && magnetTarget.x === 0 && magnetTarget.y === 0
            ? ""
            : `${magnetCurrent.x.toFixed(2)}px ${magnetCurrent.y.toFixed(2)}px`;
      }
      if (!settled) magnetRaf = requestAnimationFrame(runMagnet);
      else {
        magnetRaf = null;
        if (magnetTarget.x === 0 && magnetTarget.y === 0) magnetEl = null;
      }
    };
    const kickMagnet = () => {
      if (!magnetRaf) magnetRaf = requestAnimationFrame(runMagnet);
    };

    // Card lift: spring each hovered card up toward the viewer
    const lifts = new Map(); // el -> { cur, target }
    let liftRaf = null;
    let liftedEl = null;
    const runLift = () => {
      let moving = false;
      lifts.forEach((st, el) => {
        st.cur += (st.target - st.cur) * 0.16;
        if (Math.abs(st.target - st.cur) < 0.002) st.cur = st.target;
        else moving = true;
        if (el.getAttribute("data-ax") === "pending" || el.getAttribute("data-ax") === "in") return;
        if (st.cur === 0) {
          el.style.translate = "";
          el.style.scale = "";
        } else {
          el.style.translate = `0 ${(-4 * st.cur).toFixed(2)}px`;
          el.style.scale = (1 + 0.012 * st.cur).toFixed(4);
        }
        if (st.cur === 0 && st.target === 0) lifts.delete(el);
      });
      liftRaf = moving ? requestAnimationFrame(runLift) : null;
    };
    const setLift = (el, value) => {
      if (!el) return;
      const st = lifts.get(el) || { cur: 0, target: 0 };
      st.target = value;
      lifts.set(el, st);
      if (!liftRaf) liftRaf = requestAnimationFrame(runLift);
    };

    const onPointerMove = (e) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;

      const spot = target.closest("[data-ax-spot]");
      if (spot !== liftedEl) {
        setLift(liftedEl, 0);
        // only lift cards that are compact enough to feel like objects
        const r = spot?.getBoundingClientRect();
        liftedEl = spot && r && r.height < window.innerHeight * 0.75 && r.width < window.innerWidth * 0.6 ? spot : null;
        setLift(liftedEl, 1);
      }
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--ax-mx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--ax-my", `${e.clientY - r.top}px`);
      }

      const mag = target.closest("[data-ax-mag]");
      if (mag !== magnetEl) {
        if (magnetEl) {
          // release previous button with a spring back
          const prev = magnetEl;
          prev.style.translate = "";
        }
        magnetEl = mag;
        magnetCurrent = { x: 0, y: 0 };
      }
      if (mag) {
        const r = mag.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        magnetTarget = { x: dx * 0.22, y: dy * 0.32 };
        kickMagnet();
      }
    };

    const onPointerOut = (e) => {
      if (!e.relatedTarget && liftedEl) {
        setLift(liftedEl, 0);
        liftedEl = null;
      }
      if (!magnetEl) return;
      const to = e.relatedTarget instanceof Element ? e.relatedTarget : null;
      if (to && magnetEl.contains(to)) return;
      if (e.target instanceof Element && magnetEl.contains(e.target)) {
        magnetTarget = { x: 0, y: 0 };
        kickMagnet();
      }
    };

    /* ── Boot: scan after the page frame has painted ─────────────── */
    // The previous route is still exiting when pathname changes, so wait for
    // <PageFrame> to announce the new page has entered (timer = fallback).
    const timers = [];
    let booted = false;
    const boot = () => {
      if (booted) return;
      booted = true;
      const hero = scan();
      setupHero(hero);
      setupAuroras();
      setupInk();
      setupCounters();
      setupDecks();
      onScroll();
      // Second pass for lazily-rendered content (images, data-driven grids)
      timers.push(
        window.setTimeout(() => {
          scan();
          setupCounters();
          onScroll();
        }, 1200)
      );
    };
    window.addEventListener("ax:page-ready", boot);
    timers.push(window.setTimeout(boot, 2200));
    cleanups.push(() => window.removeEventListener("ax:page-ready", boot));

    window.addEventListener("scroll", onScroll, { passive: true });
    if (canHover()) {
      document.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerout", onPointerOut, { passive: true });
    }

    cleanups.push(() => {
      timers.forEach(clearTimeout);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerout", onPointerOut);
      if (magnetRaf) cancelAnimationFrame(magnetRaf);
      counterIO.disconnect();
      auroras.forEach((a) => a.remove());
      decks.forEach(({ scroller, dots, onDeckScroll }) => {
        scroller.removeEventListener("scroll", onDeckScroll);
        scroller.removeAttribute("data-ax-deck");
        dots.remove();
      });
      inked.forEach((h) => h.removeAttribute("data-ax-ink"));
      if (liftRaf) cancelAnimationFrame(liftRaf);
      lifts.forEach((st, el) => {
        el.style.translate = "";
        el.style.scale = "";
      });
      heroLayers.forEach((l) => {
        l.style.translate = "";
        l.style.scale = "";
        l.style.opacity = "";
        l.removeAttribute("data-ax-hero-layer");
      });
      // Anything still pending becomes visible (never leave content hidden)
      tagged.forEach((el) => {
        if (el.getAttribute("data-ax") === "pending") el.setAttribute("data-ax", "done");
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return null;
}

/* ────────────────────────────────────────────────────────────────────────
   4. CHAPTER RAIL — Apple-style section navigator built from the page
   ──────────────────────────────────────────────────────────────────────── */
const labelFor = (section) => {
  const explicit = section.getAttribute("aria-label");
  const h2 = section.querySelector("h2");
  const raw = (h2?.getAttribute("aria-label") || h2?.innerText || h2?.textContent || explicit || "").trim();
  if (!raw) return null;
  const clean = raw.replace(/\s+/g, " ");
  return clean.length > 34 ? `${clean.slice(0, 32).trim()}…` : clean;
};

export function ChapterRail() {
  const { pathname } = useLocation();
  const [chapters, setChapters] = useState([]);
  const [active, setActive] = useState(0);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    setChapters([]);
    setActive(0);
    let io = null;
    const build = () => {
      const root = document.querySelector("main");
      if (!root) return;
      const found = Array.from(root.querySelectorAll("section"))
        .filter((sec) => !sec.closest("footer, [role='dialog']") && !sec.parentElement?.closest("section"))
        .filter((sec) => sec.getBoundingClientRect().height > 240)
        .map((sec, i) => ({ el: sec, label: i === 0 ? "Introduction" : labelFor(sec) }))
        .filter((c) => c.label);
      if (found.length < 3) return;
      setChapters(found);

      io?.disconnect();
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const idx = found.findIndex((c) => c.el === entry.target);
            if (idx >= 0) {
              setActive(idx);
              setTheme(entry.target.getAttribute("data-nav-theme") === "dark" ? "dark" : "light");
            }
          });
        },
        { rootMargin: "-48% 0px -48% 0px" }
      );
      found.forEach((c) => io.observe(c.el));
    };
    window.addEventListener("ax:page-ready", build);
    const t = window.setTimeout(build, 2400);
    return () => {
      window.removeEventListener("ax:page-ready", build);
      window.clearTimeout(t);
      io?.disconnect();
    };
  }, [pathname]);

  const jump = useCallback(
    (idx) => {
      const target = chapters[idx]?.el;
      if (!target) return;
      const top = target.getBoundingClientRect().top + window.scrollY - 52;
      window.scrollTo({ top, behavior: prefersReduced() ? "auto" : "smooth" });
    },
    [chapters]
  );

  if (chapters.length < 3) return null;

  return (
    <Motion.nav
      className={`ax-rail ax-rail--${theme}`}
      aria-label="Page chapters"
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: AX_EASE }}
    >
      {chapters.map((c, i) => (
        <button
          key={`${pathname}-${i}`}
          type="button"
          className={`ax-rail-item ${i === active ? "is-active" : ""}`}
          onClick={() => jump(i)}
          aria-label={`Jump to ${c.label}`}
          aria-current={i === active ? "true" : undefined}
        >
          <span className="ax-rail-label">{c.label}</span>
          <span className="ax-rail-tick">
            {i === active && (
              <Motion.span
                layoutId="ax-rail-active"
                className="ax-rail-active"
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
              />
            )}
          </span>
        </button>
      ))}
    </Motion.nav>
  );
}
