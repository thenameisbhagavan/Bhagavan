/**
 * AppleCursor — iPadOS / macOS-style adaptive pointer (laptops & desktops only)
 *
 *  • Idle ......... soft translucent dot that tracks the mouse precisely
 *  • Controls ..... morphs into a rounded highlight that snaps onto buttons,
 *                   links and tabs, with a gentle parallax toward the pointer
 *  • Large cards .. dot grows softly instead of snapping
 *  • Text ......... becomes an I-beam sized to the text under it
 *  • Press ........ shrinks while the mouse button is down
 *  • Dark stages .. switches to light ink automatically
 *
 * Performance: one fixed element, transforms only, a rAF loop that sleeps
 * when nothing moves, and zero React re-renders after mount.
 * Disabled on touch devices and under prefers-reduced-motion.
 */
import { useEffect } from "react";

const CONTROL = "a[href], button, [role='button'], [role='tab'], [role='menuitem'], summary, select, label[for], .ax-cursor-target";
const TEXTY = "p, h1, h2, h3, h4, h5, h6, li, blockquote, td, input:not([type='button']):not([type='submit']):not([type='checkbox']):not([type='radio']), textarea, [contenteditable='true']";
const DARK = "[data-nav-theme='dark'], footer, .theme-obsidian, .es-ik-card.theme-dark, .gn-dark";

const DOT = 18;
const SNAP_MAX_W = 420;
const SNAP_MAX_H = 120;

export default function AppleCursor() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return undefined;

    const root = document.createElement("div");
    root.className = "ax-pointer";
    root.setAttribute("aria-hidden", "true");
    const shape = document.createElement("div");
    shape.className = "ax-pointer-shape";
    root.appendChild(shape);
    document.body.appendChild(root);

    // Live state
    const mouse = { x: -100, y: -100 };
    const cur = { x: -100, y: -100, w: DOT, h: DOT, r: DOT / 2, o: 0 };
    let mode = "dot"; // dot | snap | grow | text
    let target = null;
    let pressed = false;
    let visible = false;
    let raf = null;
    let enabled = false;

    const lerp = (a, b, t) => a + (b - a) * t;

    const resolveTarget = (el) => {
      if (!(el instanceof Element)) return { mode: "dot", target: null };
      const control = el.closest(CONTROL);
      if (control && !control.closest(".ax-pointer")) {
        const r = control.getBoundingClientRect();
        if (r.width <= SNAP_MAX_W && r.height <= SNAP_MAX_H) return { mode: "snap", target: control };
        return { mode: "grow", target: control };
      }
      const texty = el.closest(TEXTY);
      if (texty && !el.closest(CONTROL)) return { mode: "text", target: texty };
      return { mode: "dot", target: null };
    };

    const applyTheme = (el) => {
      const dark = el instanceof Element && !!el.closest(DARK);
      root.classList.toggle("is-dark", dark);
    };

    const tick = () => {
      raf = null;
      let tx = mouse.x;
      let ty = mouse.y;
      let tw = DOT;
      let th = DOT;
      let tr = DOT / 2;
      let k = 0.5; // follow speed: high = crisp, no perceived lag

      if (mode === "snap" && target && target.isConnected) {
        const r = target.getBoundingClientRect();
        const cs = getComputedStyle(target);
        const pad = 6;
        const radius = Math.min(parseFloat(cs.borderTopLeftRadius) || 10, (r.height + pad * 2) / 2);
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        // iPadOS parallax: highlight leans a little toward the pointer
        tx = cx + (mouse.x - cx) * 0.1;
        ty = cy + (mouse.y - cy) * 0.14;
        tw = r.width + pad * 2;
        th = r.height + pad * 2;
        tr = radius + pad;
        k = 0.24;
      } else if (mode === "grow") {
        tw = th = 44;
        tr = 22;
        k = 0.3;
      } else if (mode === "text" && target) {
        const fs = parseFloat(getComputedStyle(target).fontSize) || 16;
        tw = 2.5;
        th = Math.min(Math.max(fs * 1.15, 16), 44);
        tr = 1.5;
        k = 0.55;
      }

      if (pressed) {
        tw *= mode === "snap" ? 0.96 : 0.78;
        th *= mode === "snap" ? 0.96 : 0.78;
      }

      cur.x = lerp(cur.x, tx, k);
      cur.y = lerp(cur.y, ty, k);
      cur.w = lerp(cur.w, tw, 0.28);
      cur.h = lerp(cur.h, th, 0.28);
      cur.r = lerp(cur.r, tr, 0.28);
      cur.o = lerp(cur.o, visible ? 1 : 0, 0.25);

      root.style.transform = `translate3d(${cur.x.toFixed(2)}px, ${cur.y.toFixed(2)}px, 0)`;
      shape.style.width = `${cur.w.toFixed(2)}px`;
      shape.style.height = `${cur.h.toFixed(2)}px`;
      shape.style.borderRadius = `${cur.r.toFixed(2)}px`;
      root.style.opacity = cur.o.toFixed(3);

      const settled =
        Math.abs(cur.x - tx) < 0.1 &&
        Math.abs(cur.y - ty) < 0.1 &&
        Math.abs(cur.w - tw) < 0.1 &&
        Math.abs(cur.h - th) < 0.1 &&
        Math.abs(cur.o - (visible ? 1 : 0)) < 0.01;
      // keep running while snapped (the control may move: magnetic buttons, scroll)
      if (!settled || mode === "snap") raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const setMode = (next) => {
      if (next.mode === mode && next.target === target) return;
      mode = next.mode;
      target = next.target;
      root.dataset.mode = mode;
    };

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      if (!enabled) {
        enabled = true;
        document.documentElement.classList.add("ax-pointer-on");
        cur.x = e.clientX;
        cur.y = e.clientY;
      }
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      visible = true;
      setMode(resolveTarget(e.target));
      applyTheme(e.target);
      kick();
    };

    // Content scrolls under a still mouse → re-resolve what's beneath it
    let scrollRaf = null;
    const onScroll = () => {
      if (!enabled || scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = null;
        const el = document.elementFromPoint(mouse.x, mouse.y);
        setMode(resolveTarget(el));
        applyTheme(el);
        kick();
      });
    };

    const onDown = () => {
      pressed = true;
      kick();
    };
    const onUp = () => {
      pressed = false;
      kick();
    };
    const onLeave = (e) => {
      if (!e.relatedTarget) {
        visible = false;
        kick();
      }
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerout", onLeave, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("blur", onUp);

    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerout", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("blur", onUp);
      if (raf) cancelAnimationFrame(raf);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      document.documentElement.classList.remove("ax-pointer-on");
      root.remove();
    };
  }, []);

  return null;
}
