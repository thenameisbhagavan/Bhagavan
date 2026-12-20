import React, { useState, useEffect, useCallback } from "react";
import { m as Motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  ChevronRight,
  Wrench,
  Layers,
  MessageSquare,
  Send,
} from "lucide-react";
import SEO from "../components/SEO";
import BrandSignature from "../components/BrandSignature";
import "../styles/ApplePages.css";
import "../styles/Connect.css";
import resumePdf from "../assets/Bhagavan_Resume.pdf";

const EASE = [0.16, 1, 0.3, 1];

// ═══════════════════════════════════════════════════════════════════════════
// PRESERVED EMAILJS CONFIGURATION
// ═══════════════════════════════════════════════════════════════════════════
const EMAILJS_SERVICE_ID = "service_8pg8cek";
const EMAILJS_NOTIFICATION_TEMPLATE_ID = "template_8v4b864";
const EMAILJS_AUTOREPLY_TEMPLATE_ID = "template_bdwrdmc";
const EMAILJS_PUBLIC_KEY = "GOTwySQukEpQEuRa5";

const CONVERSATION_ROUTES = [
  {
    id: "build",
    num: "01",
    tone: "blue",
    icon: Wrench,
    title: "Build",
    desc: "Turn a technical problem into a working system.",
    subject: "Engineering Collaboration — System Build",
  },
  {
    id: "collaborate",
    num: "02",
    tone: "purple",
    icon: Layers,
    title: "Collaborate",
    desc: "Bring engineering, product, or AI work together.",
    subject: "AI & Product Collaboration Inquiry",
  },
  {
    id: "discuss",
    num: "03",
    tone: "green",
    icon: MessageSquare,
    title: "Discuss",
    desc: "Talk through an idea, architecture, or direction.",
    subject: "Technical Workshop / Architecture Discussion",
  },
  {
    id: "connect",
    num: "04",
    tone: "orange",
    icon: Send,
    title: "Connect",
    desc: "Start an open engineering conversation.",
    subject: "General Introduction & Networking",
  },
];

const QUICK_TOPICS = [
  "Software Engineering Role",
  "AI / Voice Agent Project",
  "GenAI Workshop / Talk",
  "Architecture Review",
];

const CURRENT_SIGNAL = [
  { num: "01", label: "Building", value: "AI systems & full-stack product engineering" },
  { num: "02", label: "Exploring", value: "Agentic intelligence & evaluation systems" },
  { num: "03", label: "Documenting", value: "Engineering decisions in the Journal" },
  { num: "04", label: "Shipping", value: "DV Labs · DHEERGAYUSH · CareerOS · VERITAS" },
];

const CHANNELS = [
  { title: "GitHub", desc: "Code, experiments and engineering in public.", href: "https://github.com/thenameisbhagavan", external: true },
  { title: "LinkedIn", desc: "Professional network and career updates.", href: "https://www.linkedin.com/in/thenameisbhagavan/", external: true },
  { title: "Résumé PDF", desc: "Download the current professional record.", href: resumePdf, external: true },
  { title: "Portfolio", desc: "Explore all ten shipped systems.", href: "/work", external: false },
];

export default function Connect() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");
  const [copiedKey, setCopiedKey] = useState(null);
  const [activeRoute, setActiveRoute] = useState("build");

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    const templateParams = {
      name: formData.name,
      email: formData.email,
      company: formData.company || "Not Provided",
      subject: formData.subject,
      message: formData.message,
      portfolio_link: window.location.origin,
      linkedin_link: "https://www.linkedin.com/in/thenameisbhagavan/",
      github_link: "https://github.com/thenameisbhagavan",
    };

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_NOTIFICATION_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_AUTOREPLY_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      setStatus("success");
      setFormData({ name: "", email: "", company: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 6000);
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 6000);
    }
  };

  const scrollToForm = useCallback((route = null) => {
    if (route) {
      setActiveRoute(route.id);
      setFormData((prev) => ({ ...prev, subject: route.subject }));
    }
    document.getElementById("conversation-form-section")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const copyValue = useCallback((value, key) => {
    navigator.clipboard?.writeText(value).then(() => {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    });
  }, []);

  const rise = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, ease: EASE, delay },
  });

  return (
    <>
      <SEO
        title="Connect | TheNameIsBhagavan"
        description="Connect with Siva Satya Sai Bhagavan Gopalajosyula (TheNameIsBhagavan) — Software Engineer & AI/Data Science Trainer at Data Valley Training, Placements & IT Solutions. Open to engineering collaborations, technical workshops, and consulting discussions."
        keywords="Contact Bhagavan, TheNameIsBhagavan Contact, Software Engineer, AI Data Science Trainer, Data Valley Training Placements IT Solutions, Vijayawada"
      />

      <div className="ap-page">
        {/* PRESERVED NOTIFICATIONS */}
        <AnimatePresence>
          {status === "success" && (
            <Motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="con-toast con-toast--success"
              role="status"
            >
              <div className="con-toast-title">Message delivered</div>
              <div className="con-toast-desc">Thank you for reaching out. I will respond as soon as possible.</div>
            </Motion.div>
          )}
          {status === "error" && (
            <Motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="con-toast con-toast--error"
              role="alert"
            >
              <div className="con-toast-title">Delivery failed — try direct email</div>
              <div className="con-toast-desc">There was an issue sending your message. Please reach out via LinkedIn or email directly.</div>
            </Motion.div>
          )}
        </AnimatePresence>

        {/* ═════════ 1 · SPLIT HERO & CURRENT AVAILABILITY ═════════ */}
        <section className="ap-hero-wrap" data-nav-theme="light">
          <div className="ap-hero-split">
            <div>
              <Motion.p className="ap-eyebrow" {...rise(0.05)}>
                <span className="ap-live" aria-hidden="true" />
                Open channel · 2024 – Present
              </Motion.p>

              <h1 className="ap-hero-title">
                <Motion.span className="ap-line" {...rise(0.12)}>Open to learning.</Motion.span>
                <Motion.span className="ap-line ap-gradient" {...rise(0.22)}>Ready to build.</Motion.span>
              </h1>

              <Motion.p className="ap-hero-sub" {...rise(0.32)}>
                If you&apos;re building software, evaluating AI applications in production, or exploring practical technical training — I&apos;d love to connect.
              </Motion.p>

              <Motion.div className="ap-ctas" {...rise(0.42)}>
                <button
                  type="button"
                  className="ap-btn ap-btn-primary"
                  onClick={() => scrollToForm()}
                >
                  Start a conversation
                </button>
                <button
                  type="button"
                  className="ap-btn ap-btn-secondary"
                  onClick={() => copyValue("thenameisbhagavan@gmail.com", "hero-email")}
                >
                  {copiedKey === "hero-email" ? <Check size={16} /> : <Copy size={16} />}
                  {copiedKey === "hero-email" ? "Email copied" : "Copy email"}
                </button>
              </Motion.div>

              <Motion.div style={{ marginTop: 18 }} {...rise(0.48)}>
                <Link className="ap-text-link" to="/resume">
                  View full résumé <ChevronRight size={16} strokeWidth={2.2} />
                </Link>
              </Motion.div>
            </div>

            <Motion.div
              className="ap-stage-shell"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.0, ease: EASE, delay: 0.25 }}
            >
              <div className="ap-glow" aria-hidden="true" />
              <div className="ap-card con-status-card">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                  <span className="ap-card-kicker">Current status</span>
                  <span className="ap-period">
                    <span className="ap-live" aria-hidden="true" />
                    Available
                  </span>
                </div>

                <div className="con-status-list">
                  <div className="con-status-row">
                    <span className="con-status-label">Engagement</span>
                    <span className="con-status-value">Software Engineer &amp; AI/Data Science Trainer at Data Valley</span>
                  </div>
                  <div className="con-status-row">
                    <span className="con-status-label">Building</span>
                    <span className="con-status-value">AI applications &amp; Python backends</span>
                  </div>
                  <div className="con-status-row">
                    <span className="con-status-label">Teaching</span>
                    <span className="con-status-value">Data Science, AI/ML &amp; Generative AI</span>
                  </div>
                  <div className="con-status-row">
                    <span className="con-status-label">Exploring</span>
                    <span className="con-status-value">Agentic workflows &amp; LLM evaluations</span>
                  </div>
                  <div className="con-status-row">
                    <span className="con-status-label">Response</span>
                    <span className="con-status-value">Email is fastest · Reply as soon as reasonably possible</span>
                  </div>
                </div>
              </div>
            </Motion.div>
          </div>
        </section>

        {/* ═════════ 2 · CONVERSATION ROUTES ═════════ */}
        <section className="ap-section ap-section-white" data-nav-theme="light">
          <div className="ap-bounds">
            <p className="ap-kicker">Routes</p>
            <h2 className="ap-h2">Pick a starting point.</h2>
            <p className="ap-section-sub">
              Choose a conversation track below to prefill the subject and jump straight to the message composer.
            </p>

            <div className="ap-bento-4">
              {CONVERSATION_ROUTES.map((route) => {
                const Icon = route.icon;
                const isSelected = activeRoute === route.id;
                return (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => scrollToForm(route)}
                    className={`ap-bento-card ap-bento-card-clickable tone-${route.tone} ${isSelected ? "is-active" : ""}`}
                  >
                    <span className="ap-icon-tile">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <span className="ap-card-kicker">{route.num}</span>
                    <h3 className="ap-card-title">{route.title}</h3>
                    <p className="ap-card-desc">{route.desc}</p>
                    <span className="ap-card-meta">
                      Select route <ArrowUpRight size={14} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═════════ 3 · CONVERSATION COMPOSER ═════════ */}
        <section id="conversation-form-section" className="ap-section ap-section-pearl" data-nav-theme="light">
          <div className="ap-bounds">
            <p className="ap-kicker">Message composer</p>
            <h2 className="ap-h2">Start a conversation.</h2>

            <div className="con-composer-grid">
              <div className="ap-card">
                <span className="ap-card-kicker">Quick topic selection</span>
                <div className="con-topic-pills" role="group" aria-label="Quick Subject Selection">
                  {QUICK_TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      className={`con-topic-pill ${formData.subject === topic ? "is-active" : ""}`}
                      onClick={() => setFormData((prev) => ({ ...prev, subject: topic }))}
                    >
                      {topic}
                    </button>
                  ))}
                </div>

                <form className="con-form" onSubmit={handleSubmit}>
                  <div className="con-form-row">
                    <div className="con-field">
                      <label htmlFor="name">01 / Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="con-input"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="con-field">
                      <label htmlFor="email">02 / Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="con-input"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="con-form-row">
                    <div className="con-field">
                      <label htmlFor="company">03 / Company or organization</label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        className="con-input"
                        placeholder="Optional"
                        value={formData.company}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="con-field">
                      <label htmlFor="subject">04 / Subject</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        className="con-input"
                        placeholder="What are we discussing?"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="con-field">
                    <label htmlFor="message">05 / Message</label>
                    <textarea
                      id="message"
                      name="message"
                      className="con-textarea"
                      placeholder="Share the problem, context, or timeline..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div style={{ marginTop: 6 }}>
                    <button type="submit" className="ap-btn ap-btn-primary" disabled={status === "loading"}>
                      {status === "loading" ? "Sending..." : "Send message"}
                      {status !== "loading" && <ArrowRight size={16} />}
                    </button>
                  </div>
                </form>
              </div>

              <div className="con-side-stack">
                <div className="ap-card">
                  <span className="ap-card-kicker">Direct channels</span>
                  <h3 className="ap-card-title" style={{ marginTop: 6 }}>Reach out directly.</h3>
                  <p className="ap-card-desc">Email is the fastest way to start a conversation.</p>

                  <div className="ap-chips" style={{ marginTop: 18 }}>
                    <button
                      type="button"
                      className={`ap-copy ${copiedKey === "email" ? "is-copied" : ""}`}
                      onClick={() => copyValue("thenameisbhagavan@gmail.com", "email")}
                    >
                      {copiedKey === "email" ? <Check size={14} /> : <Copy size={14} />}
                      {copiedKey === "email" ? "Email copied" : "thenameisbhagavan@gmail.com"}
                    </button>

                    <button
                      type="button"
                      className={`ap-copy ${copiedKey === "phone" ? "is-copied" : ""}`}
                      onClick={() => copyValue("+91-7569205626", "phone")}
                    >
                      {copiedKey === "phone" ? <Check size={14} /> : <Copy size={14} />}
                      {copiedKey === "phone" ? "Number copied" : "+91 75692 05626"}
                    </button>
                  </div>
                </div>

                <div className="ap-bento-card">
                  <span className="ap-card-kicker">Context guide</span>
                  <h3 className="ap-card-title">Good conversations usually have:</h3>
                  <ul className="con-guide-list">
                    <li>
                      <Check size={16} strokeWidth={2.4} className="con-guide-check" aria-hidden="true" />
                      <div>
                        <span className="con-guide-title">A problem</span>
                        <span className="con-guide-desc">What are you trying to solve?</span>
                      </div>
                    </li>
                    <li>
                      <Check size={16} strokeWidth={2.4} className="con-guide-check" aria-hidden="true" />
                      <div>
                        <span className="con-guide-title">A context</span>
                        <span className="con-guide-desc">What already exists?</span>
                      </div>
                    </li>
                    <li>
                      <Check size={16} strokeWidth={2.4} className="con-guide-check" aria-hidden="true" />
                      <div>
                        <span className="con-guide-title">A direction</span>
                        <span className="con-guide-desc">What are you hoping to build?</span>
                      </div>
                    </li>
                    <li>
                      <Check size={16} strokeWidth={2.4} className="con-guide-check" aria-hidden="true" />
                      <div>
                        <span className="con-guide-title">A question</span>
                        <span className="con-guide-desc">What would you like to discuss?</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════ 4 · CURRENT SIGNAL & CHANNELS ═════════ */}
        <section className="ap-section ap-section-white" data-nav-theme="light">
          <div className="ap-bounds">
            <p className="ap-kicker">Signal &amp; links</p>
            <h2 className="ap-h2">Where to find my work.</h2>

            <div className="ap-specs">
              <div className="ap-spec">
                <h3 className="ap-spec-label">
                  Current signal
                  <span className="ap-spec-sub">Active focus</span>
                </h3>
                <div className="ap-spec-body ap-bento-2" style={{ marginTop: 0 }}>
                  {CURRENT_SIGNAL.map((sig) => (
                    <div key={sig.num} className="ap-bento-card">
                      <span className="ap-card-kicker">{sig.num} · {sig.label}</span>
                      <p className="ap-card-title" style={{ fontSize: 18 }}>{sig.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="ap-proof">
              {CHANNELS.map((ch) =>
                ch.external ? (
                  <a key={ch.title} className="ap-proof-card" href={ch.href} target="_blank" rel="noopener noreferrer">
                    <span className="ap-proof-title">{ch.title}</span>
                    <span className="ap-proof-desc">{ch.desc}</span>
                    <span className="ap-proof-go">
                      Open <ArrowUpRight size={15} strokeWidth={2.2} />
                    </span>
                  </a>
                ) : (
                  <Link key={ch.title} className="ap-proof-card" to={ch.href}>
                    <span className="ap-proof-title">{ch.title}</span>
                    <span className="ap-proof-desc">{ch.desc}</span>
                    <span className="ap-proof-go">
                      View <ArrowRight size={15} strokeWidth={2.2} />
                    </span>
                  </Link>
                )
              )}
            </div>
          </div>
        </section>

        {/* ═════════ 5 · CLOSING ═════════ */}
        <section className="ap-closing" data-nav-theme="dark">
          <div className="ap-bounds">
            <h2 className="ap-closing-title">
              I build, I break things, and I learn fast.
              <span className="ap-gradient"> Let&apos;s solve the next problem.</span>
            </h2>
            <p className="ap-closing-sub">
              Channel open · TNB — Engineering &amp; Applied AI.
            </p>

            <div className="con-system-links">
              <Link to="/work/data-valley-assessment-platform" className="con-system-chip">DV Assessments</Link>
              <Link to="/work/careeros" className="con-system-chip">CareerOS</Link>
              <Link to="/work/auraos" className="con-system-chip">AuraOS</Link>
              <Link to="/work/veritas" className="con-system-chip">VERITAS</Link>
              <Link to="/work/voltdrive" className="con-system-chip">VoltDrive</Link>
            </div>

            <div className="ap-closing-links">
              <button type="button" className="ap-btn ap-btn-primary" onClick={() => scrollToForm()}>
                Write a message
              </button>
              <Link to="/work" className="ap-btn ap-btn-ghost">
                Explore the work
              </Link>
            </div>
          </div>
        </section>

        <BrandSignature />
      </div>
    </>
  );
}
