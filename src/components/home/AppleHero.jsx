/**
 * AppleHero — Overview hero in the style of an apple.com product page.
 *
 *  • Centered keynote headline; second line in the Apple-Intelligence gradient
 *  • Apple blue pill buttons + "Learn more ›" text link
 *  • The portrait is the "product": it rises out of a soft glow and grows
 *    slightly as the page scrolls (transform only — compositor friendly)
 *  • Floating glass stat chips drift at different speeds for depth
 */
import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { m as Motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import useIsMobile from "../../hooks/useIsMobile";
import profileHeroImg from "../../assets/profile-hero.jpg";
import "../../styles/AppleHero.css";

const EASE = [0.16, 1, 0.3, 1];

const rise = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE, delay },
});

const STATS = [
  { value: "10", label: "Shipped systems" },
  { value: "300+", label: "Students trained" },
  { value: "600+", label: "Synced assessments" },
];

export default function AppleHero() {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();

  // Below 900px the hero stacks, so the opposing parallax offsets would drive
  // the copy down into the portrait. Keep the layout static there.
  const isStacked = useIsMobile(900);
  const still = reduce || isStacked;

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, still ? 1 : 1.08]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : -40]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 90]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [1, still ? 1 : 0]);

  return (
    <section
      ref={sectionRef}
      className="ah-hero"
      data-nav-theme="light"
      data-ax-skip=""
      aria-labelledby="ah-title"
    >
      <Motion.div className="ah-copy" style={{ y: copyY, opacity: copyOpacity }}>
        <Motion.p className="ah-eyebrow" {...rise(0.05)}>
          <span className="ah-live" aria-hidden="true" />
          Bhagavan · Software Engineer &amp; AI Trainer at Data Valley
        </Motion.p>

        <h1 id="ah-title" className="ah-title">
          <Motion.span className="ah-line" {...rise(0.12)}>
            Engineering Intelligence.
          </Motion.span>
          <Motion.span className="ah-line ah-gradient" {...rise(0.22)}>
            Building What&apos;s Next.
          </Motion.span>
        </h1>

        <Motion.p className="ah-sub" {...rise(0.34)}>
          Intelligent software and applied AI, engineered for real-world impact.
        </Motion.p>

        <Motion.div className="ah-ctas" {...rise(0.44)}>
          <button type="button" className="ah-btn ah-btn-primary" onClick={() => navigate("/work")}>
            Explore my work
          </button>
          <button type="button" className="ah-btn ah-btn-secondary" onClick={() => navigate("/resume")}>
            View résumé
          </button>
        </Motion.div>

        <Motion.button
          type="button"
          className="ah-learn"
          onClick={() => navigate("/experience")}
          {...rise(0.52)}
        >
          Learn about my experience <ChevronRight size={16} strokeWidth={2.2} />
        </Motion.button>

        <Motion.dl className="ah-stats" {...rise(0.6)}>
          {STATS.map((stat) => (
            <div className="ah-stat" key={stat.label}>
              <dt className="ah-stat-label">{stat.label}</dt>
              <dd className="ah-stat-value">{stat.value}</dd>
            </div>
          ))}
        </Motion.dl>
      </Motion.div>

      <Motion.div
        className="ah-stage"
        initial={{ opacity: 0, y: 80, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
      >
        <div className="ah-glow" aria-hidden="true" />

        <Motion.figure className="ah-portrait" style={{ scale: portraitScale, y: portraitY }}>
          <img
            src={profileHeroImg}
            alt="Siva Satya Sai Bhagavan Gopalajosyula — Software Engineer & AI Solutions Developer"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </Motion.figure>

      </Motion.div>
    </section>
  );
}
