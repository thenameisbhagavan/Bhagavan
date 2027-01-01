import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { m as Motion, AnimatePresence } from "framer-motion";
import { FileText, ArrowRight, ArrowUpRight, CornerDownLeft, ChevronRight, ChevronLeft } from "lucide-react";
import wordmarkImg from "../assets/bhagavan-wordmark.png";
import resumeNavIcon from "../assets/resume-nav-icon.png";
import { socialLinks } from "../constants/socialLinks";
import "../styles/Navbar.css";
import "../styles/NavbarElevated.css";
import "../styles/AppleGlobalNav.css";

// Shared spring for every gliding indicator in the nav
const NAV_SPRING = { type: "spring", stiffness: 520, damping: 40, mass: 0.7 };

// Category label shown on each search result row
const searchKind = (path) => {
  if (path.startsWith("/work/")) return "Case Study";
  if (path.startsWith("/journal") || path === "/signal") return "Writing";
  if (path === "/resume" || path === "/academic-archive" || path === "/credentials") return "Record";
  return "Page";
};


// ─────────────────────────────────────────────
// DIRECT NAVIGATION ARCHITECTURE (7 DESTINATIONS)
// ─────────────────────────────────────────────
const PRIMARY_NAV = [
  { label: "Overview",       path: "/",           meta: "Home" },
  { label: "Work",           path: "/work",       meta: "10 Builds" },
  { label: "Experience",     path: "/experience", meta: "Data Valley" },
  { label: "Vision",         path: "/vision",     meta: "Thesis" },
  { label: "Innovation",     path: "/innovation", meta: "Labs" },
  { label: "Credentials",    path: "/credentials",meta: "43 Certs" },
  { label: "Connect",        path: "/connect",    meta: "Open" },
];

// ─────────────────────────────────────────────
// APPLE.COM-STYLE FLYOUT MENUS (one per destination)
//   explore → large bold links   ·   groups → small links with grey headings
// ─────────────────────────────────────────────
const ext = (label, url) => ({ label, url });
const FLYOUTS = {
  "/": {
    explore: { title: "Explore Bhagavan", links: [
      { label: "Overview", path: "/" },
      { label: "Featured Work", path: "/#featured-work" },
      { label: "Innovation Gallery", path: "/#innovation-projects" },
      { label: "Journey", path: "/#journey" },
      { label: "Teaching & Impact", path: "/#education-impact" },
    ] },
    groups: [
      { title: "Documents", links: [
        { label: "Resume", path: "/resume" },
        { label: "Credentials", path: "/credentials" },
        { label: "Academic Archive", path: "/academic-archive" },
      ] },
      { title: "Writing", links: [
        { label: "Engineering Journal", path: "/journal" },
        { label: "Signal", path: "/signal" },
        { label: "Technology Ecosystem", path: "/ecosystem" },
      ] },
    ],
  },
  "/work": {
    explore: { title: "Explore Work", links: [
      { label: "All Work", path: "/work" },
      { label: "DV Labs Platform", path: "/work/dv-labs-platform" },
      { label: "DHEERGAYUSH", path: "/work#dheergayush-work" },
      { label: "Assessment Engine", path: "/work/data-valley-assessment-platform" },
      { label: "CareerOS", path: "/work/careeros" },
    ] },
    groups: [
      { title: "More Systems", links: [
        { label: "AuraOS", path: "/work/auraos" },
        { label: "VERITAS", path: "/work/veritas" },
        { label: "VoltDrive", path: "/work/voltdrive" },
        { label: "Flagship Systems", path: "/work#flagships" },
      ] },
      { title: "Learn More", links: [
        { label: "Architectural Lessons", path: "/work#lessons-titanium" },
        { label: "Technology Ecosystem", path: "/ecosystem" },
        { label: "Engineering Journal", path: "/journal" },
      ] },
    ],
  },
  "/experience": {
    explore: { title: "Explore Experience", links: [
      { label: "Experience", path: "/experience" },
      { label: "Field Talks", path: "/experience#field-theater" },
      { label: "Internships", path: "/experience#internships" },
    ] },
    groups: [
      { title: "Records", links: [
        { label: "Resume", path: "/resume" },
        { label: "Credentials", path: "/credentials" },
        { label: "Academic Archive", path: "/academic-archive" },
      ] },
      { title: "Currently", links: [
        { label: "Data Valley · Vijayawada", path: "/experience" },
        { label: "Teaching & Impact", path: "/#education-impact" },
      ] },
    ],
  },
  "/vision": {
    explore: { title: "Explore Vision", links: [
      { label: "Vision", path: "/vision" },
      { label: "Engineering Thesis", path: "/vision" },
      { label: "What I'm Building", path: "/work" },
    ] },
    groups: [
      { title: "Read", links: [
        { label: "Engineering Journal", path: "/journal" },
        { label: "About the Journal", path: "/journal/about" },
        { label: "Signal", path: "/signal" },
      ] },
    ],
  },
  "/innovation": {
    explore: { title: "Explore Innovation", links: [
      { label: "Innovation Lab", path: "/innovation" },
      { label: "Selected Systems", path: "/innovation" },
      { label: "Workshops", path: "/innovation" },
    ] },
    groups: [
      { title: "Public Trail", links: [
        socialLinks.github && ext("GitHub", socialLinks.github.url),
        socialLinks.linkedin && ext("LinkedIn", socialLinks.linkedin.url),
      ].filter(Boolean) },
      { title: "Related", links: [
        { label: "Technology Ecosystem", path: "/ecosystem" },
        { label: "Credentials", path: "/credentials" },
      ] },
    ],
  },
  "/credentials": {
    explore: { title: "Explore Credentials", links: [
      { label: "Credentials", path: "/credentials" },
      { label: "Certificate Vault", path: "/credentials#vault-section" },
      { label: "Education", path: "/credentials#education-timeline" },
    ] },
    groups: [
      { title: "Documents", links: [
        { label: "Academic Archive", path: "/academic-archive" },
        { label: "Resume", path: "/resume" },
      ] },
    ],
  },
  "/connect": {
    explore: { title: "Get in Touch", links: [
      { label: "Connect", path: "/connect" },
      { label: "Start a Conversation", path: "/connect#conversation-form-section" },
      socialLinks.email && ext("Email Me", socialLinks.email.url),
    ].filter(Boolean) },
    groups: [
      { title: "Channels", links: [
        socialLinks.github && ext("GitHub", socialLinks.github.url),
        socialLinks.linkedin && ext("LinkedIn", socialLinks.linkedin.url),
        socialLinks.twitter && ext("X (Twitter)", socialLinks.twitter.url),
        socialLinks.instagram && ext("Instagram", socialLinks.instagram.url),
      ].filter(Boolean) },
    ],
  },
};

// ─────────────────────────────────────────────
// SEARCH INDEX — Complete Portfolio Surface
// ─────────────────────────────────────────────
const SEARCH_PAGES = [
  { title: "Overview",                  path: "/",                  keywords: "home about profile introduction hero bio software engineer ai data science" },
  { title: "Selected Work & Systems",   path: "/work",              keywords: "projects work portfolio dv labs assessment careeros aurabot veritas voltdrive agrivision flagship" },
  { title: "DV Labs Platform",          path: "/work/dv-labs-platform", keywords: "dv labs company project milestone locked viva defense enterprise platform" },
  { title: "DV Labs Assessment Engine", path: "/work/data-valley-assessment-platform", keywords: "datavalley assessment enterprise evaluation nextjs react mongodb 40 questions timer" },
  { title: "CareerOS",                  path: "/work/careeros",      keywords: "careeros intelligence system career trajectory ai resume parsing" },
  { title: "AuraOS",                    path: "/work/auraos",        keywords: "auraos spatial ai os memory context chatbot generative" },
  { title: "VERITAS",                   path: "/work/veritas",       keywords: "veritas explainable intelligence fact tracing reasoning verification" },
  { title: "VoltDrive - EV Experience", path: "/work/voltdrive",     keywords: "voltdrive electric vehicle ev showroom automotive 3d threejs" },
  { title: "Experience & Timeline",     path: "/experience",        keywords: "experience career timeline data valley technical trainer blackbucks studyowl pbr vits" },
  { title: "Vision & Philosophy",       path: "/vision",            keywords: "future goals mission direction roadmap perspective philosophy thesis" },
  { title: "Innovation & Labs",         path: "/innovation",        keywords: "innovation research engineering lab vegacode experiments patents" },
  { title: "Credentials & Awards",      path: "/credentials",       keywords: "certifications awards credentials data valley verified genai agentic full stack mern java python flutter iot vlsi cyber security google aws infosys ibm academic" },
  { title: "Academic Archive",          path: "/academic-archive",   keywords: "education university degree btech cmm provisional marks transcripts" },
  { title: "Resume & Documents",        path: "/resume",            keywords: "resume cv download pdf curriculum vitae profile summary" },
  { title: "Connect & Collaboration",   path: "/connect",           keywords: "contact email message hire collaboration social github linkedin" },
  { title: "Engineering Journal",       path: "/journal",           keywords: "blog articles engineering journal writing insights systems architecture" },
  { title: "Signal",                    path: "/signal",            keywords: "signal observing workflow tools reading desk current thinking" },
];

const QUICK_LINKS = [
  { label: "Work",              path: "/work" },
  { label: "Experience",        path: "/experience" },
  { label: "Vision",            path: "/vision" },
  { label: "Innovation",        path: "/innovation" },
  { label: "Credentials",       path: "/credentials" },
  { label: "Resume",            path: "/resume" },
  { label: "Connect",           path: "/connect" },
];

// Minimal Precision Apple Search SVG Icon (14px)
const SearchSVG = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M14.5 14.5L11.2 11.2M12.8 6.9C12.8 10.1585 10.1585 12.8 6.9 12.8C3.64152 12.8 1 10.1585 1 6.9C1 3.64152 3.64152 1 6.9 1C10.1585 1 12.8 3.64152 12.8 6.9Z"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [scrolled,         setScrolled]         = useState(false);
  const [mobileOpen,       setMobileOpen]       = useState(false);
  const [searchOpen,       setSearchOpen]       = useState(false);
  const [searchQuery,      setSearchQuery]      = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const searchInputRef = useRef(null);

  // ── Scroll elevation detection ──
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ── Lock body scroll when mobile sheet or search modal is open ──
  useEffect(() => {
    if (mobileOpen || searchOpen) {
      document.body.classList.add("nav-locked");
    } else {
      document.body.classList.remove("nav-locked");
    }
    return () => document.body.classList.remove("nav-locked");
  }, [mobileOpen, searchOpen]);

  // ── Focus search input on open ──
  useEffect(() => {
    if (searchOpen) {
      setHighlightedIndex(0);
      const timer = setTimeout(() => searchInputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    } else {
      setSearchQuery("");
      setHighlightedIndex(0);
    }
  }, [searchOpen]);

  // ── Route change reset ──
  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  const go = useCallback(
    (path) => {
      setMobileOpen(false);
      setSearchOpen(false);
      navigate(path);
    },
    [navigate]
  );

  // ── Keyboard shortcuts: ⌘K or / to open search, Escape to close ──
  useEffect(() => {
    const handleKeyDown = (e) => {
      // ⌘K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }

      // '/' to open search (when not in an active input/textarea)
      if (
        e.key === "/" &&
        !searchOpen &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }

      // Escape key closes modals
      if (e.key === "Escape") {
        if (searchOpen) {
          e.preventDefault();
          setSearchOpen(false);
        } else if (mobileOpen) {
          e.preventDefault();
          setMobileOpen(false);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [searchOpen, mobileOpen]);

  // ── Search filtering ──
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return SEARCH_PAGES.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.keywords.toLowerCase().includes(q) ||
        p.path.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Reset highlight index when results change
  useEffect(() => {
    setHighlightedIndex(0);
  }, [searchResults.length]);

  // Handle arrow key navigation in search results
  const handleSearchKeyDown = (e) => {
    const items = searchQuery.trim() ? searchResults : QUICK_LINKS;
    if (items.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % items.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev - 1 + items.length) % items.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = items[highlightedIndex];
      if (target) {
        go(target.path);
      }
    }
  };

  // ── Active destination checker ──
  const isActive = (path) => {
    if (path === "/") {
      return (
        location.pathname === "/" ||
        location.pathname === "/overview" ||
        location.pathname === "/home"
      );
    }
    if (path === "/work") {
      return location.pathname === "/work" || location.pathname.startsWith("/work/");
    }
    return location.pathname === path;
  };

  // ── Dynamic theme detection for pages with dark canvas ──
  const [activeNavTheme, setActiveNavTheme] = useState("light");

  useEffect(() => {
    const defaultIsDark =
      location.pathname.startsWith("/work/voltdrive") ||
      location.pathname.startsWith("/work/careeros") ||
      location.pathname.startsWith("/work/auraos") ||
      location.pathname.startsWith("/work/veritas") ||
      location.pathname === "/journal";
    const fallbackTheme = defaultIsDark ? "dark" : "light";

    // Query live on every check: during route transitions the previous page is
    // still mounted (exiting), so a cached element list would go stale.
    const resolveThemeAtNavbar = () => {
      const probeY = 24;
      const themed = document.querySelectorAll("main [data-nav-theme], footer[data-nav-theme]");
      for (let i = themed.length - 1; i >= 0; i--) {
        const rect = themed[i].getBoundingClientRect();
        if (rect.height > 0 && rect.top <= probeY && rect.bottom >= probeY) {
          setActiveNavTheme(themed[i].getAttribute("data-nav-theme") || fallbackTheme);
          return;
        }
      }
      setActiveNavTheme(fallbackTheme);
    };

    let themeRaf = null;
    const onThemeScroll = () => {
      if (themeRaf) return;
      themeRaf = requestAnimationFrame(() => {
        themeRaf = null;
        resolveThemeAtNavbar();
      });
    };

    const timer = setTimeout(resolveThemeAtNavbar, 100);
    window.addEventListener("scroll", onThemeScroll, { passive: true });
    window.addEventListener("resize", onThemeScroll, { passive: true });
    window.addEventListener("ax:page-ready", onThemeScroll);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onThemeScroll);
      window.removeEventListener("resize", onThemeScroll);
      window.removeEventListener("ax:page-ready", onThemeScroll);
      if (themeRaf) cancelAnimationFrame(themeRaf);
    };
  }, [location.pathname]);

  // ── apple.com flyout state ──
  const [openMenu, setOpenMenu] = useState(null);      // desktop flyout key
  const [mobileSub, setMobileSub] = useState(null);    // mobile submenu key
  const openTimer = useRef(null);
  const closeTimer = useRef(null);

  const scheduleOpen = useCallback((key) => {
    clearTimeout(closeTimer.current);
    clearTimeout(openTimer.current);
    // Opening is instant once a menu is already showing (apple.com behaviour)
    openTimer.current = setTimeout(() => setOpenMenu(key), openMenu ? 0 : 140);
  }, [openMenu]);
  const scheduleClose = useCallback(() => {
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 160);
  }, []);
  const keepOpen = useCallback(() => clearTimeout(closeTimer.current), []);

  useEffect(() => () => {
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileSub(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) setMobileSub(null);
  }, [mobileOpen]);

  useEffect(() => {
    if (!openMenu) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openMenu]);

  // Flyout panel height animates to its content (apple.com "drawer" feel)
  const flyoutInnerRef = useRef(null);
  const [flyoutHeight, setFlyoutHeight] = useState(0);
  useEffect(() => {
    if (!openMenu || !flyoutInnerRef.current) return undefined;
    const el = flyoutInnerRef.current;
    const measure = () => setFlyoutHeight(el.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [openMenu]);

  const follow = useCallback(
    (link) => {
      setOpenMenu(null);
      if (link.url) {
        if (link.url.startsWith("mailto:")) window.location.href = link.url;
        else window.open(link.url, "_blank", "noopener,noreferrer");
        return;
      }
      go(link.path);
    },
    [go]
  );

  const isDark = activeNavTheme === "dark" && !mobileOpen && !openMenu;
  const activeFlyout = openMenu ? FLYOUTS[openMenu] : null;
  const subFlyout = mobileSub ? FLYOUTS[mobileSub] : null;
  const subItem = mobileSub ? PRIMARY_NAV.find((n) => n.path === mobileSub) : null;

  const LinkEl = ({ link, className, style, onClick }) => (
    <a
      href={link.url || link.path}
      className={className}
      style={style}
      target={link.url && !link.url.startsWith("mailto:") ? "_blank" : undefined}
      rel={link.url ? "noopener noreferrer" : undefined}
      onClick={(e) => {
        e.preventDefault();
        (onClick || follow)(link);
      }}
    >
      {link.label}
      {link.url && <ArrowUpRight size={11} strokeWidth={2.2} className="gn-ext" aria-hidden="true" />}
    </a>
  );

  return (
    <>
      {/* ── Apple Spotlight Search Command Palette ── */}
      <AnimatePresence>
        {searchOpen && (
          <>
            <Motion.div
              className="nav-search-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setSearchOpen(false)}
              aria-hidden="true"
            />
            <div className="nav-search-modal-container">
              <Motion.div
                className="nav-search-modal"
                initial={{ opacity: 0, scale: 0.94, y: -14, filter: "blur(6px)" }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.97, y: -8, filter: "blur(4px)", transition: { duration: 0.16 } }}
                transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.8 }}
                role="dialog"
                aria-modal="true"
                aria-label="Search Portfolio"
              >
                {/* Search Input Bar */}
                <div className="nav-search-input-wrap">
                  <span className="nav-search-input-icon">
                    <SearchSVG size={15} />
                  </span>
                  <input
                    ref={searchInputRef}
                    className="nav-search-input"
                    type="text"
                    placeholder="Search systems, articles, experience, credentials..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleSearchKeyDown}
                    aria-label="Search query"
                  />
                  <kbd className="nav-search-kbd">ESC</kbd>
                  <button
                    className="nav-search-cancel-btn"
                    onClick={() => setSearchOpen(false)}
                    aria-label="Close search"
                  >
                    Cancel
                  </button>
                </div>

                {/* Search Results / Quick Links Pane */}
                <div className="nav-search-results-pane">
                  {!searchQuery.trim() ? (
                    <>
                      <div className="nav-search-group-title">Quick Destinations</div>
                      {QUICK_LINKS.map((link, idx) => (
                        <Motion.button
                          key={link.label}
                          className={`nav-search-item ${idx === highlightedIndex ? "highlighted" : ""}`}
                          onClick={() => go(link.path)}
                          onMouseEnter={() => setHighlightedIndex(idx)}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.04 + idx * 0.025, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        >
                          {idx === highlightedIndex && (
                            <Motion.span layoutId="nav-search-hl" className="nav-search-hl" transition={NAV_SPRING} />
                          )}
                          <div className="nav-search-item-left">
                            <span className="nav-search-item-title">{link.label}</span>
                            <span className="nav-search-item-path">{link.path}</span>
                          </div>
                          <div className="nav-search-item-right">
                            <span className="nav-search-kind">{searchKind(link.path)}</span>
                            <ArrowRight size={13} strokeWidth={2} />
                          </div>
                        </Motion.button>
                      ))}
                    </>
                  ) : searchResults.length > 0 ? (
                    <>
                      <div className="nav-search-group-title">
                        Results ({searchResults.length})
                      </div>
                      {searchResults.map((page, idx) => (
                        <button
                          key={page.path}
                          className={`nav-search-item ${idx === highlightedIndex ? "highlighted" : ""}`}
                          onClick={() => go(page.path)}
                          onMouseEnter={() => setHighlightedIndex(idx)}
                        >
                          {idx === highlightedIndex && (
                            <Motion.span layoutId="nav-search-hl" className="nav-search-hl" transition={NAV_SPRING} />
                          )}
                          <div className="nav-search-item-left">
                            <span className="nav-search-item-title">{page.title}</span>
                            <span className="nav-search-item-path">{page.path}</span>
                          </div>
                          <div className="nav-search-item-right">
                            <span className="nav-search-kind">{searchKind(page.path)}</span>
                            <ArrowRight size={13} strokeWidth={2} />
                          </div>
                        </button>
                      ))}
                    </>
                  ) : (
                    <div className="nav-search-empty">
                      No matching pages found for "{searchQuery}".
                    </div>
                  )}
                </div>

                {/* Keyboard legend */}
                <div className="nav-search-legend" aria-hidden="true">
                  <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
                  <span><kbd><CornerDownLeft size={10} strokeWidth={2.4} /></kbd> Open</span>
                  <span><kbd>esc</kbd> Close</span>
                  <span className="nav-search-legend-brand">⌘K anywhere</span>
                </div>
              </Motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* ── apple.com page curtain: blurs the page while a flyout is open ── */}
      <AnimatePresence>
        {openMenu && (
          <Motion.div
            className="gn-curtain"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.4, 0, 0.6, 1] }}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* ── Global navigation (apple.com) ── */}
      <header
        className={[
          "gn",
          scrolled ? "gn-scrolled" : "",
          isDark ? "gn-dark" : "",
          openMenu ? "gn-flyout-open" : "",
          mobileOpen ? "gn-menu-open" : "",
        ].filter(Boolean).join(" ")}
        role="banner"
        onMouseLeave={scheduleClose}
      >
        <nav className="gn-content" aria-label="Global">
          <ul className="gn-list">
            <li className="gn-item gn-item-logo">
              <a
                href="/"
                className="gn-link gn-logo"
                aria-label="TheNameIsBhagavan — Home"
                onClick={(e) => { e.preventDefault(); go("/"); }}
                onMouseEnter={scheduleClose}
              >
                <img src={wordmarkImg} alt="Bhagavan" width="586" height="160" />
              </a>
            </li>

            {PRIMARY_NAV.map((item) => (
              <li key={item.path} className="gn-item gn-item-menu">
                <a
                  href={item.path}
                  className={`gn-link ${isActive(item.path) ? "is-current" : ""} ${openMenu === item.path ? "is-open" : ""}`}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  aria-expanded={openMenu === item.path}
                  aria-haspopup="true"
                  onMouseEnter={() => scheduleOpen(item.path)}
                  onFocus={() => setOpenMenu(item.path)}
                  onClick={(e) => { e.preventDefault(); go(item.path); }}
                >
                  {item.label}
                </a>
              </li>
            ))}

            <li className="gn-item gn-item-icon">
              <button
                type="button"
                className="gn-link gn-icon-btn"
                onClick={() => { setOpenMenu(null); setMobileOpen(false); setSearchOpen(true); }}
                onMouseEnter={scheduleClose}
                aria-label="Search portfolio (⌘K)"
                title="Search (⌘K)"
              >
                <SearchSVG size={15} />
              </button>
            </li>
            <li className="gn-item gn-item-icon">
              <a
                href="/resume"
                className="gn-link gn-icon-btn gn-resume"
                onClick={(e) => { e.preventDefault(); go("/resume"); }}
                onMouseEnter={scheduleClose}
                aria-label="Resume"
                title="Resume"
              >
                <img
                  src={resumeNavIcon}
                  alt=""
                  className="gn-resume-icon"
                  width="128"
                  height="128"
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </li>
            <li className="gn-item gn-item-toggle">
              <button
                type="button"
                className={`gn-link gn-icon-btn gn-toggle ${mobileOpen ? "is-open" : ""}`}
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
              >
                <span className="gn-toggle-bar top" />
                <span className="gn-toggle-bar bottom" />
              </button>
            </li>
          </ul>
        </nav>

        {/* Desktop flyout drawer */}
        <Motion.div
          className="gn-flyout"
          initial={false}
          animate={{ height: openMenu ? flyoutHeight : 0 }}
          transition={{ duration: openMenu ? 0.42 : 0.3, ease: [0.4, 0, 0.6, 1] }}
          onMouseEnter={keepOpen}
          aria-hidden={!openMenu}
        >
          <AnimatePresence mode="wait">
            {activeFlyout && (
              <Motion.div
                key={openMenu}
                ref={flyoutInnerRef}
                className="gn-flyout-inner"
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.025 } } }}
              >
                <div className="gn-flyout-col gn-flyout-explore">
                  <Motion.h2
                    className="gn-flyout-heading"
                    variants={{ hidden: { opacity: 0, y: -6 }, show: { opacity: 1, y: 0 } }}
                  >
                    {activeFlyout.explore.title}
                  </Motion.h2>
                  <ul>
                    {activeFlyout.explore.links.map((link) => (
                      <Motion.li
                        key={link.label}
                        variants={{ hidden: { opacity: 0, y: -8 }, show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } } }}
                      >
                        <LinkEl link={link} className="gn-flyout-link-lg" />
                      </Motion.li>
                    ))}
                  </ul>
                </div>
                {activeFlyout.groups.map((group) => (
                  <div className="gn-flyout-col" key={group.title}>
                    <Motion.h2
                      className="gn-flyout-heading"
                      variants={{ hidden: { opacity: 0, y: -6 }, show: { opacity: 1, y: 0 } }}
                    >
                      {group.title}
                    </Motion.h2>
                    <ul>
                      {group.links.map((link) => (
                        <Motion.li
                          key={link.label}
                          variants={{ hidden: { opacity: 0, y: -8 }, show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } } }}
                        >
                          <LinkEl link={link} className="gn-flyout-link-sm" />
                        </Motion.li>
                      ))}
                    </ul>
                  </div>
                ))}
              </Motion.div>
            )}
          </AnimatePresence>
        </Motion.div>

        {/* Mobile full-height menu (apple.com on iPhone) */}
        <AnimatePresence>
          {mobileOpen && (
            <Motion.div
              className="gn-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "calc(100dvh - 48px)" }}
              exit={{ opacity: 0, height: 0, transition: { duration: 0.32, ease: [0.4, 0, 0.6, 1] } }}
              transition={{ duration: 0.45, ease: [0.4, 0, 0.6, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                {!subFlyout ? (
                  <Motion.div
                    key="root"
                    className="gn-menu-panel"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24, transition: { duration: 0.18 } }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ul className="gn-menu-list">
                      {PRIMARY_NAV.map((item, idx) => (
                        <Motion.li
                          key={item.path}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.06 + idx * 0.03, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <button
                            type="button"
                            className={`gn-menu-link ${isActive(item.path) ? "is-current" : ""}`}
                            onClick={() => setMobileSub(item.path)}
                          >
                            <span>{item.label}</span>
                            <ChevronRight size={20} strokeWidth={1.8} className="gn-menu-chevron" />
                          </button>
                        </Motion.li>
                      ))}
                    </ul>
                    <Motion.div
                      className="gn-menu-footer"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.32, duration: 0.4 }}
                    >
                      <button type="button" className="gn-menu-cta primary" onClick={() => go("/resume")}>
                        <FileText size={14} strokeWidth={2} /> Resume
                      </button>
                      <button type="button" className="gn-menu-cta" onClick={() => go("/connect")}>
                        Let&apos;s Talk
                      </button>
                    </Motion.div>
                  </Motion.div>
                ) : (
                  <Motion.div
                    key={`sub-${mobileSub}`}
                    className="gn-menu-panel"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 24, transition: { duration: 0.18 } }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <button type="button" className="gn-menu-back" onClick={() => setMobileSub(null)}>
                      <ChevronLeft size={18} strokeWidth={2} /> <span>{subItem?.label}</span>
                    </button>
                    <h2 className="gn-menu-heading">{subFlyout.explore.title}</h2>
                    <ul className="gn-menu-list">
                      {subFlyout.explore.links.map((link, idx) => (
                        <Motion.li
                          key={link.label}
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.04 + idx * 0.03, duration: 0.3 }}
                        >
                          <LinkEl link={link} className="gn-menu-link gn-menu-link-sub" />
                        </Motion.li>
                      ))}
                    </ul>
                    {subFlyout.groups.map((group) => (
                      <div className="gn-menu-group" key={group.title}>
                        <h3 className="gn-menu-heading gn-menu-heading-sm">{group.title}</h3>
                        <ul>
                          {group.links.map((link) => (
                            <li key={link.label}>
                              <LinkEl link={link} className="gn-menu-link-sm" />
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </Motion.div>
                )}
              </AnimatePresence>
            </Motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
