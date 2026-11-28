import React, { useState, useEffect, useRef } from 'react';
import {
  Home,
  GitFork,
  Eye,
  Monitor,
  Award,
  Download,
  Send,
  Menu,
  ArrowLeft,
  X,
  ExternalLink,
  GraduationCap,
  BookOpen,
  Building2,
  Code2,
  Layers,
  Compass,
  Sparkles,
  Mail,
  CheckCircle2,
  Briefcase,
  Phone,
  Globe
} from 'lucide-react';
import {
  portfolioInfo,
  journeySteps,
  projects,
  certifications
} from './data/portfolioData';
import { sound } from './utils/sound';
import nitinPhoto from './assets/nitin_editorial.png';
import nitinOriginal from './assets/nitin.jpg';
import './App.css';

// Custom Brand SVGs
const GithubIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const LeetcodeIcon = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 5.845a1.375 1.375 0 0 0 0 1.944 1.375 1.375 0 0 0 1.945 0l4.422-4.422 4.422 4.422a1.375 1.375 0 0 0 1.944 0 1.375 1.375 0 0 0 0-1.944L14.444.438A1.374 1.374 0 0 0 13.483 0zm-8.24 6.745a1.375 1.375 0 0 0-1.375 1.375v8.76a1.375 1.375 0 0 0 1.375 1.375h8.76a1.375 1.375 0 0 0 1.375-1.375v-8.76a1.375 1.375 0 0 0-1.375-1.375H5.243zm8.24 10.51a1.375 1.375 0 0 0-.961.438l-4.422 4.422a1.375 1.375 0 0 0 0 1.944 1.375 1.375 0 0 0 1.945 0l4.422-4.422 4.422 4.422a1.375 1.375 0 0 0 1.944 0 1.375 1.375 0 0 0 0-1.944l-5.385-5.407a1.374 1.374 0 0 0-.965-.438z"/>
  </svg>
);

// --- 3D tilt (fine pointers only; disabled on touch / small screens) ---
const canTilt =
  typeof window !== 'undefined' &&
  window.matchMedia('(pointer: fine)').matches;
const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const tiltProps = (max = 8) => {
  if (!canTilt) return {};
  return {
    onMouseMove: (e) => {
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateZ(10px)`;
    },
    onMouseLeave: (e) => {
      e.currentTarget.style.transform = '';
    },
  };
};

// Map of icon components for timeline
const iconMap = {
  GraduationCap: GraduationCap,
  BookOpen: BookOpen,
  Building2: Building2,
  Code2: Code2,
  Layers: Layers,
  Compass: Compass
};

// --- Animated walking person (pure inline SVG + CSS, no images) ---
// Flat-style figure: skin-tone head with hair, shirt in the step colour,
// dark trousers. Legs/arms swing via CSS classes (see App.css).
const WalkingPerson = ({ color }) => (
  <svg className="walker-svg" viewBox="0 0 48 74" aria-hidden="true">
    {/* ground shadow (stays put while the figure bobs) */}
    <ellipse cx="24" cy="70" rx="13" ry="3" fill="rgba(0,0,0,0.14)" />
    <g className="walker-figure">
      {/* back leg */}
      <g className="walker-leg walker-leg-back">
        <rect x="21.6" y="38" width="4.8" height="23" rx="2.4" fill="#4b5563" />
        <ellipse cx="24" cy="62" rx="4.2" ry="2.4" fill="#1f2937" />
      </g>
      {/* back arm */}
      <g className="walker-arm walker-arm-back">
        <rect x="21.8" y="20" width="4.4" height="19" rx="2.2" fill={color} opacity="0.65" />
      </g>
      {/* torso */}
      <rect x="17" y="15" width="14" height="25" rx="7" fill={color} />
      {/* front leg */}
      <g className="walker-leg walker-leg-front">
        <rect x="21.6" y="38" width="4.8" height="23" rx="2.4" fill="#262626" />
        <ellipse cx="24" cy="62" rx="4.2" ry="2.4" fill="#111111" />
      </g>
      {/* front arm */}
      <g className="walker-arm walker-arm-front">
        <rect x="21.8" y="20" width="4.4" height="19" rx="2.2" fill={color} />
      </g>
      {/* head: hair peeking above the face */}
      <circle cx="24" cy="7.5" r="7" fill="#262626" />
      <circle cx="24" cy="10" r="6.5" fill="#F2C49B" />
      <circle cx="21.6" cy="9.5" r="0.9" fill="#262626" />
      <circle cx="26.4" cy="9.5" r="0.9" fill="#262626" />
      <path d="M21.5 12.5 Q24 14.5 26.5 12.5" stroke="#262626" strokeWidth="1" fill="none" strokeLinecap="round" />
    </g>
  </svg>
);

export default function App() {
  // Full-page navigation: profile | journey | journeyDetail | about |
  // projects | projectDetail | certifications | certDetail | contact
  const [activeView, setActiveView] = useState('profile');
  const [activeModal, setActiveModal] = useState(null); // 'download' only (download dialog)
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedStep, setSelectedStep] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close the download dialog on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // --- Walking person on the Journey timeline ---
  // The person stands on the timeline axis at the current step (idle bob).
  // Tapping a step makes them walk along the axis to it — in that step's
  // colour, with a dotted trail — and only then does the detail page open.
  const stepLeft = (i) => ((i + 0.5) / journeySteps.length) * 100;
  const [walker, setWalker] = useState({
    step: 0,
    left: stepLeft(0),
    color: journeySteps[0].color,
    walking: false,
    facing: 1,
    trail: null, // { left, width } in % of the timeline canvas
    duration: 700,
  });
  const walkerStepRef = useRef(0);
  const walkerTimer = useRef(null);
  const walkerElRef = useRef(null);
  const timelineViewportRef = useRef(null);
  const timelineCanvasRef = useRef(null);
  const nodeRefs = useRef({});

  // Real centre of a timeline node, in % of the canvas width.
  const nodeCenterPercent = (stepId) => {
    const el = nodeRefs.current[stepId];
    const canvas = timelineCanvasRef.current;
    if (!el || !canvas) {
      const idx = journeySteps.findIndex((s) => s.step === stepId);
      return stepLeft(idx === -1 ? 0 : idx);
    }
    const er = el.getBoundingClientRect();
    const cr = canvas.getBoundingClientRect();
    return ((er.left + er.width / 2 - cr.left) / cr.width) * 100;
  };

  // Where the walker is standing right now (visual position, not the target).
  const currentWalkerPercent = () => {
    const el = walkerElRef.current;
    const canvas = timelineCanvasRef.current;
    if (!el || !canvas) return stepLeft(walkerStepRef.current);
    const er = el.getBoundingClientRect();
    const cr = canvas.getBoundingClientRect();
    const pct = ((er.left + er.width / 2 - cr.left) / cr.width) * 100;
    return Math.max(0, Math.min(100, pct));
  };

  // Cleanup any pending walker navigation on unmount
  useEffect(() => () => {
    if (walkerTimer.current) clearTimeout(walkerTimer.current);
  }, []);

  // Snap the walker onto the real node position whenever the Journey page opens
  useEffect(() => {
    if (activeView !== 'journey') return;
    const pct = nodeCenterPercent(journeySteps[walkerStepRef.current].step);
    setWalker((w) => ({ ...w, left: pct }));
  }, [activeView]);

  const handleStepClick = (item) => {
    const idx = journeySteps.findIndex((s) => s.step === item.step);
    if (idx === -1) return;
    // Reduced motion: no walk, open the detail page at once
    if (prefersReducedMotion) {
      walkerStepRef.current = idx;
      setWalker((w) => ({
        ...w, step: idx, left: nodeCenterPercent(item.step), color: item.color, walking: false, trail: null,
      }));
      openJourneyStep(item);
      return;
    }
    if (walkerTimer.current) clearTimeout(walkerTimer.current);
    const fromPct = currentWalkerPercent();
    const toPct = nodeCenterPercent(item.step);
    // Already standing there: open at once
    if (Math.abs(toPct - fromPct) < 0.5) {
      openJourneyStep(item);
      return;
    }
    const dist = Math.abs(idx - walkerStepRef.current);
    const duration = Math.min(900, Math.max(550, 380 + dist * 120));
    walkerStepRef.current = idx;
    setWalker({
      step: idx,
      left: toPct,
      color: item.color,
      walking: true,
      facing: toPct >= fromPct ? 1 : -1,
      trail: { left: Math.min(fromPct, toPct), width: Math.abs(toPct - fromPct) },
      duration,
    });
    // On narrow screens the timeline scrolls: bring the target step into view
    const vp = timelineViewportRef.current;
    const canvas = timelineCanvasRef.current;
    if (vp && canvas) {
      const targetX = ((idx + 0.5) / journeySteps.length) * canvas.scrollWidth;
      vp.scrollTo({ left: Math.max(0, targetX - vp.clientWidth / 2), behavior: 'smooth' });
    }
    // Walk first, detail page after — always navigates, even if state glitches
    walkerTimer.current = setTimeout(() => {
      setWalker((w) => ({ ...w, walking: false, trail: { left: toPct, width: 0 } }));
      openJourneyStep(item);
    }, duration);
  };

  const go = (fn) => {
    fn();
    setMobileMenuOpen(false);
  };

  const switchView = (view) => {
    sound.click();
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProject = (p) => {
    sound.click();
    setSelectedProject(p);
    setActiveView('projectDetail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openJourneyStep = (item) => {
    sound.click();
    setSelectedStep(item);
    setActiveView('journeyDetail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCert = (c) => {
    sound.click();
    setSelectedCert(c);
    setActiveView('certDetail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEmail = () => {
    sound.chime();
    navigator.clipboard.writeText(portfolioInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleDownloadProfile = () => {
    sound.chime();
    setActiveModal('download');
  };

  const isNavActive = (...views) => (views.includes(activeView) ? 'active' : '');

  // One timeline card (used for the top and bottom rows of the timeline)
  const JourneyCard = ({ item }) => {
    const IconComponent = iconMap[item.icon] || GraduationCap;
    return (
      <div
        className="journey-card clickable tilt-3d"
        {...tiltProps(7)}
        onClick={() => handleStepClick(item)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter') handleStepClick(item); }}
        title="Tap to open the full page"
      >
        <div className="card-top-row">
          <span className="card-icon-wrap" style={{ color: item.color }}>
            <IconComponent size={18} />
          </span>
          <span className="card-category-tag" style={{ color: item.textColor }}>
            {item.step} • {item.category}
          </span>
        </div>

        <h3 className="card-main-title">{item.title}</h3>
        <div className="card-institution">{item.subtitle}</div>

        {item.badge && (
          <div
            className="card-badge-pill"
            style={{
              backgroundColor: item.badgeBg,
              color: item.textColor
            }}
          >
            {item.badge}
          </div>
        )}

        <p className="card-description">{item.description}</p>

        {item.tags && item.tags.length > 0 && (
          <div className="card-tags-row">
            {item.tags.map((tag, tIdx) => (
              <span key={tIdx} className="tech-chip">
                {tag}
              </span>
            ))}
          </div>
        )}

        <span className="card-open-hint">Tap to explore →</span>
      </div>
    );
  };

  return (
    <div className="portfolio-app">
      {/* ==========================================================
          SCROLLING TOP NAVIGATION BAR (full-width, sticky)
          ========================================================== */}
      <header className="top-nav-bar" aria-label="Main Navigation">
        <div className="nav-inner">
          <button
            className="nav-brand"
            onClick={() => go(() => switchView('profile'))}
            title="Nitinkumar Hiremath — Home"
          >
            <span className="nav-brand-mark">NH</span>
            <span className="nav-brand-name">Nitinkumar Hiremath</span>
          </button>

          <nav className="nav-links" aria-label="Sections">
            <button
              className={`nav-link ${isNavActive('profile')}`}
              onClick={() => go(() => switchView('profile'))}
            >
              Home
            </button>
            <button
              className={`nav-link ${isNavActive('journey', 'journeyDetail')}`}
              onClick={() => go(() => switchView('journey'))}
            >
              Journey
            </button>
            <button
              className={`nav-link ${isNavActive('about')}`}
              onClick={() => go(() => switchView('about'))}
            >
              About
            </button>
            <button
              className={`nav-link ${isNavActive('projects', 'projectDetail')}`}
              onClick={() => go(() => switchView('projects'))}
            >
              Projects
            </button>
            <button
              className={`nav-link ${isNavActive('certifications', 'certDetail')}`}
              onClick={() => go(() => switchView('certifications'))}
            >
              Certifications
            </button>
            <button
              className={`nav-link ${isNavActive('contact')}`}
              onClick={() => go(() => switchView('contact'))}
            >
              Contact
            </button>
          </nav>

          <div className="nav-actions">
            <button
              className="nav-resume-btn"
              onClick={() => go(handleDownloadProfile)}
              title="Download Resume (PDF)"
            >
              <Download size={15} />
              <span>Resume</span>
            </button>
            <button
              className="nav-hamburger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="nav-mobile-menu" aria-label="Mobile sections">
            <button onClick={() => go(() => switchView('profile'))}>Home</button>
            <button onClick={() => go(() => switchView('journey'))}>Journey</button>
            <button onClick={() => go(() => switchView('about'))}>About</button>
            <button onClick={() => go(() => switchView('projects'))}>Projects</button>
            <button onClick={() => go(() => switchView('certifications'))}>Certifications</button>
            <button onClick={() => go(() => switchView('contact'))}>Contact</button>
            <button onClick={() => go(handleDownloadProfile)}>Download Resume</button>
          </nav>
        )}
      </header>

      {/* ==========================================================
          VIEW: PROFILE / HOME PAGE
          ========================================================== */}
      {activeView === 'profile' && (
        <div className="view-container profile-view">
          {/* Subtle Watermark Behind */}
          <div className="profile-watermark" aria-hidden="true">
            {portfolioInfo.name}
          </div>

          <div className="profile-hero-content">
            {/* Left Column: Name, Tagline, Socials, Download, Quote */}
            <div className="profile-left-col">
              {/* Massive Name Title */}
              <h1 className="profile-name-title">
                {portfolioInfo.name}
              </h1>

              {/* Tagline */}
              <div className="profile-tagline">
                {portfolioInfo.tagline}
              </div>

              {/* Social Icons Row */}
              <div className="profile-social-row">
                <a
                  href={portfolioInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon-btn"
                  title="LinkedIn"
                  onClick={() => sound.click()}
                >
                  <LinkedinIcon size={16} />
                </a>

                <a
                  href={portfolioInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon-btn"
                  title="GitHub"
                  onClick={() => sound.click()}
                >
                  <GithubIcon size={16} />
                </a>

                <a
                  href={portfolioInfo.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon-btn"
                  title="LeetCode"
                  onClick={() => sound.click()}
                >
                  <LeetcodeIcon size={16} color="currentColor" />
                </a>

                <button
                  className="social-icon-btn"
                  onClick={handleCopyEmail}
                  title={`Copy Email: ${portfolioInfo.email}`}
                >
                  <Mail size={16} />
                </button>
              </div>

              {/* Download Profile Button (themed black pill) */}
              <div className="profile-action-row">
                <button
                  className="download-profile-btn tilt-3d"
                  {...tiltProps(5)}
                  onClick={handleDownloadProfile}
                >
                  <Download size={18} className="download-btn-icon" />
                  <span className="download-btn-text">DOWNLOAD PROFILE</span>
                  <span className="download-pdf-badge">PDF</span>
                </button>
              </div>

              {/* Quote Block */}
              <div className="profile-quote-block">
                <div className="quote-mark">“</div>
                <p className="quote-body-text">
                  {portfolioInfo.quote}
                </p>
              </div>
            </div>

            {/* Right Column: Nitin's Portrait Photo with Seamless Bottom Fade */}
            <div className="profile-right-col">
              <div className="portrait-container tilt-3d" {...tiltProps(10)}>
                <img
                  src={nitinPhoto}
                  alt={`${portfolioInfo.name} — Portrait`}
                  className="portrait-img"
                  onError={(e) => {
                    e.currentTarget.src = nitinOriginal;
                  }}
                />
              </div>
            </div>
          </div>

          {/* Bottom Bar: Black "MY JOURNEY" Banner + 3 Stat Badges */}
          <footer className="profile-bottom-bar">
            {/* Left Black Block - Clicking it navigates straight to My Journey */}
            <div
              className="bottom-journey-block"
              onClick={() => switchView('journey')}
              title="Click to view My Journey"
            >
              <span className="journey-block-tag">— MY JOURNEY</span>
              <h3 className="journey-block-title">Learning, Exploring & Building</h3>
            </div>

            {/* Right Off-White Stats Row */}
            <div className="bottom-stats-row">
              {portfolioInfo.stats.map((stat, idx) => (
                <div key={idx} className="stat-card tilt-3d" {...tiltProps(8)}>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-sub">{stat.sub}</div>
                </div>
              ))}
            </div>
          </footer>
        </div>
      )}

      {/* ==========================================================
          VIEW: EDUCATION / "MY JOURNEY" PAGE
          ========================================================== */}
      {activeView === 'journey' && (
        <div className="view-container journey-view page-view">
          {/* Top Actions & Return Home Button */}
          <div className="journey-top-actions">
            <button
              className="return-home-btn"
              onClick={() => switchView('profile')}
              title="Return to Home Profile"
            >
              <ArrowLeft size={15} />
              <span>Return Home</span>
            </button>
          </div>

          {/* Centered Heading */}
          <header className="journey-header">
            <div className="about-me-badge">
              <Sparkles size={12} className="sparkle-icon" />
              <span>ABOUT ME</span>
            </div>
            <h1 className="journey-main-title">MY JOURNEY</h1>
            <p className="journey-subtitle">
              Every step is a part of my growth, learning and achievements. Tap any card to open its full page.
            </p>
          </header>

          {/* Horizontal Alternating Timeline Canvas */}
          <div className="timeline-viewport" ref={timelineViewportRef}>
            <div className="timeline-canvas" ref={timelineCanvasRef}>
              {/* Central Horizontal Colored Line */}
              <div className="timeline-horizontal-axis" />

              {/* Dotted trail left behind while the person walks */}
              <div
                className="walker-trail"
                aria-hidden="true"
                style={{
                  left: `${walker.trail ? walker.trail.left : walker.left}%`,
                  width: `${walker.trail ? walker.trail.width : 0}%`,
                  opacity: walker.walking ? 1 : 0,
                  borderColor: walker.color,
                  transition: walker.walking
                    ? `left ${walker.duration}ms cubic-bezier(0.45,0,0.2,1), width ${walker.duration}ms cubic-bezier(0.45,0,0.2,1), opacity 0.35s ease`
                    : 'opacity 0.35s ease',
                }}
              />
              {/* Animated walking person standing / strolling on the axis */}
              <div
                ref={walkerElRef}
                className={`walker ${walker.walking ? 'is-walking' : 'is-idle'}`}
                aria-hidden="true"
                style={{
                  left: `${walker.left}%`,
                  transition: walker.walking
                    ? `left ${walker.duration}ms cubic-bezier(0.45,0,0.2,1)`
                    : 'none',
                }}
              >
                <div
                  className="walker-flip"
                  style={{ transform: walker.facing < 0 ? 'scaleX(-1)' : 'none' }}
                >
                  <WalkingPerson color={walker.color} />
                </div>
              </div>

              {/* The 6 Sequential Milestone Steps */}
              <div className="timeline-steps-grid">
                {journeySteps.map((item) => {
                  const isTop = item.position === 'top';

                  return (
                    <div
                      key={item.step}
                      className={`timeline-step-column ${isTop ? 'col-top' : 'col-bottom'}`}
                      style={{
                        '--step-color': item.color,
                        '--step-bg': item.bgColor,
                        '--step-badge-bg': item.badgeBg,
                        '--step-text': item.textColor
                      }}
                    >
                      {/* CARD (Positioned Top if isTop) */}
                      {isTop && (
                        <div className="journey-card-wrapper card-top">
                          <JourneyCard item={item} />
                          {/* Vertical Connector Line UP */}
                          <div className="connector-vertical conn-up" style={{ backgroundColor: item.color }} />
                        </div>
                      )}

                      {/* CIRCULAR TIMELINE NODE ON THE AXIS */}
                      <div
                        ref={(el) => { if (el) nodeRefs.current[item.step] = el; }}
                        className="timeline-node-circle"
                        style={{
                          borderColor: item.color,
                          color: item.textColor
                        }}
                      >
                        <span>{item.step}</span>
                      </div>

                      {/* CARD (Positioned Bottom if !isTop) */}
                      {!isTop && (
                        <div className="journey-card-wrapper card-bottom">
                          {/* Vertical Connector Line DOWN */}
                          <div className="connector-vertical conn-down" style={{ backgroundColor: item.color }} />
                          <JourneyCard item={item} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================================
          VIEW: JOURNEY DETAIL (full page for one education step)
          ========================================================== */}
      {activeView === 'journeyDetail' && selectedStep && (
        <div className="view-container page-view detail-view">
          <div className="page-top-actions">
            <button
              className="return-home-btn"
              onClick={() => switchView('journey')}
              title="Back to My Journey"
            >
              <ArrowLeft size={15} />
              <span>Back to Journey</span>
            </button>
          </div>

          <header
            className="detail-hero"
            style={{
              '--detail-color': selectedStep.color,
              '--detail-bg': selectedStep.bgColor,
              '--detail-badge-bg': selectedStep.badgeBg,
              '--detail-text': selectedStep.textColor
            }}
          >
            <span className="detail-kicker" style={{ color: selectedStep.textColor }}>
              {selectedStep.step} • {selectedStep.category} • {selectedStep.years}
            </span>
            <h1 className="detail-title">{selectedStep.title}</h1>
            <p className="detail-subtitle">{selectedStep.subtitle}</p>
            <span
              className="detail-badge-pill"
              style={{ backgroundColor: selectedStep.badgeBg, color: selectedStep.textColor }}
            >
              {selectedStep.badge}
            </span>
          </header>

          <div className="detail-body">
            <section className="detail-section">
              <h2 className="detail-section-title">About this step</h2>
              <p className="detail-text">{selectedStep.description}</p>
            </section>

            <section className="detail-section">
              <h2 className="detail-section-title">Highlights</h2>
              <ul className="detail-bullets">
                {(selectedStep.highlights || []).map((h, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={16} className="bullet-icon" style={{ color: selectedStep.color }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>

            {(selectedStep.tags && selectedStep.tags.length > 0) && (
              <section className="detail-section">
                <h2 className="detail-section-title">Focus areas</h2>
                <div className="card-tags-row">
                  {selectedStep.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="tech-chip large-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </section>
            )}

            <section className="detail-section">
              <h2 className="detail-section-title">Score</h2>
              <p className="detail-text"><strong>{selectedStep.score}</strong> • {selectedStep.years}</p>
            </section>
          </div>
        </div>
      )}

      {/* ==========================================================
          VIEW: ABOUT (full page)
          ========================================================== */}
      {activeView === 'about' && (
        <div className="view-container page-view about-view">
          <div className="page-top-actions">
            <button
              className="return-home-btn"
              onClick={() => switchView('profile')}
              title="Back to Home"
            >
              <ArrowLeft size={15} />
              <span>Back to Home</span>
            </button>
          </div>

          <header className="page-header">
            <span className="page-kicker">ABOUT & PHILOSOPHY</span>
            <h1 className="page-title">{portfolioInfo.name}</h1>
            <div className="page-tagline">{portfolioInfo.tagline}</div>
          </header>

          <div className="page-body">
            <p className="page-text">{portfolioInfo.bio}</p>
            <blockquote className="page-quote">
              “{portfolioInfo.quote}”
            </blockquote>

            <div className="about-meta-grid">
              <div>
                <strong>Institution:</strong> {portfolioInfo.college}
              </div>
              <div>
                <strong>Degree:</strong> {portfolioInfo.degree}
              </div>
              <div>
                <strong>Location:</strong> {portfolioInfo.location}
              </div>
              <div>
                <strong>Status:</strong> Active Undergraduate Developer
              </div>
              <div>
                <strong>Email:</strong> {portfolioInfo.email}
              </div>
              <div>
                <strong>Phone:</strong> {portfolioInfo.phone}
              </div>
            </div>

            <div className="about-stats-row">
              {portfolioInfo.stats.map((stat, idx) => (
                <div key={idx} className="stat-card tilt-3d" {...tiltProps(8)}>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-sub">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==========================================================
          VIEW: PROJECTS (full page grid)
          ========================================================== */}
      {activeView === 'projects' && (
        <div className="view-container page-view projects-view">
          <div className="page-top-actions">
            <button
              className="return-home-btn"
              onClick={() => switchView('profile')}
              title="Back to Home"
            >
              <ArrowLeft size={15} />
              <span>Back to Home</span>
            </button>
          </div>

          <header className="page-header">
            <span className="page-kicker">FEATURED WORK</span>
            <h1 className="page-title">Projects & Engineering</h1>
            <p className="page-subtitle">
              Production systems, AI architectures and real-time computing platforms. Tap any project to open its full page — what it does, how it works, who built it, and its live & GitHub links.
            </p>
          </header>

          <div className="projects-grid">
            {projects.map((p, idx) => (
              <article
                key={p.id}
                className="project-card tilt-3d"
                {...tiltProps(6)}
                onClick={() => openProject(p)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter') openProject(p); }}
                style={{ animationDelay: `${Math.min(idx, 5) * 0.07}s` }}
              >
                <div className="project-card-img-wrap">
                  <img src={p.image} alt={p.name} className="project-card-img" />
                  <span className="project-card-year">{p.year}</span>
                </div>
                <div className="project-card-body">
                  <span className="project-card-tag">{p.tag}</span>
                  <h3 className="project-card-title">{p.name}</h3>
                  <p className="project-card-sub">{p.subtitle}</p>
                  <p className="project-card-desc">{p.description}</p>
                  <div className="modal-project-stack">
                    {p.stack.slice(0, 5).map((s, sIdx) => (
                      <span key={sIdx} className="tech-chip">
                        {s}
                      </span>
                    ))}
                  </div>
                  <span className="project-open-hint">Open full page →</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* ==========================================================
          VIEW: PROJECT DETAIL (full page)
          ========================================================== */}
      {activeView === 'projectDetail' && selectedProject && (
        <div className="view-container page-view detail-view">
          <div className="page-top-actions">
            <button
              className="return-home-btn"
              onClick={() => switchView('projects')}
              title="Back to Projects"
            >
              <ArrowLeft size={15} />
              <span>Back to Projects</span>
            </button>
          </div>

          <header className="detail-hero">
            <span className="detail-kicker">{selectedProject.tag} • {selectedProject.year}</span>
            <h1 className="detail-title">{selectedProject.name}</h1>
            <p className="detail-subtitle">{selectedProject.subtitle}</p>
          </header>

          <div className="detail-hero-img-wrap tilt-3d" {...tiltProps(6)}>
            <img
              src={selectedProject.image}
              alt={selectedProject.name}
              className="detail-hero-img"
            />
          </div>

          <div className="detail-body">
            <section className="detail-section">
              <h2 className="detail-section-title">What it does</h2>
              <p className="detail-text">{selectedProject.whatItDoes}</p>
            </section>

            <section className="detail-section">
              <h2 className="detail-section-title">How it works</h2>
              <ul className="detail-bullets">
                {selectedProject.howItWorks.map((step, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={16} className="bullet-icon" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="detail-section">
              <h2 className="detail-section-title">Who built it</h2>
              <ul className="team-list">
                {selectedProject.builtBy.map((person, idx) => (
                  <li key={idx} className="team-member">
                    <span className="team-avatar">{person.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}</span>
                    <span className="team-info">
                      <strong>{person.name}</strong>
                      <span>{person.role}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="detail-section">
              <h2 className="detail-section-title">Tech stack</h2>
              <div className="card-tags-row">
                {selectedProject.stack.map((s, sIdx) => (
                  <span key={sIdx} className="tech-chip large-chip">
                    {s}
                  </span>
                ))}
              </div>
            </section>

            <section className="detail-section">
              <h2 className="detail-section-title">Links</h2>
              <div className="detail-actions">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="detail-link-btn"
                  >
                    <ExternalLink size={15} />
                    <span>View Live</span>
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="detail-link-btn secondary"
                  >
                    <GithubIcon size={15} />
                    <span>GitHub Repository</span>
                  </a>
                )}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* ==========================================================
          VIEW: CERTIFICATIONS (full page grid)
          ========================================================== */}
      {activeView === 'certifications' && (
        <div className="view-container page-view certs-view">
          <div className="page-top-actions">
            <button
              className="return-home-btn"
              onClick={() => switchView('profile')}
              title="Back to Home"
            >
              <ArrowLeft size={15} />
              <span>Back to Home</span>
            </button>
          </div>

          <header className="page-header">
            <span className="page-kicker">CREDENTIALS</span>
            <h1 className="page-title">Industry Certifications</h1>
            <p className="page-subtitle">
              Recognized credentials in AI, Cloud, Java, Databases and Python. Tap any certification to open its full page.
            </p>
          </header>

          <div className="certs-grid">
            {certifications.map((c, idx) => (
              <article
                key={idx}
                className="cert-card tilt-3d"
                {...tiltProps(6)}
                onClick={() => openCert(c)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter') openCert(c); }}
                style={{ animationDelay: `${Math.min(idx, 5) * 0.06}s` }}
              >
                <div className="cert-card-top">
                  <span className="cert-card-icon">🏅</span>
                  <span className="cert-card-date">{c.date}</span>
                </div>
                <h3 className="cert-card-title">{c.title}</h3>
                <p className="cert-card-issuer">{c.issuer}</p>
                <p className="cert-card-covers">{c.whatItCovers}</p>
                <span className="project-open-hint">Open full page →</span>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* ==========================================================
          VIEW: CERTIFICATION DETAIL (full page)
          ========================================================== */}
      {activeView === 'certDetail' && selectedCert && (
        <div className="view-container page-view detail-view">
          <div className="page-top-actions">
            <button
              className="return-home-btn"
              onClick={() => switchView('certifications')}
              title="Back to Certifications"
            >
              <ArrowLeft size={15} />
              <span>Back to Certifications</span>
            </button>
          </div>

          <header className="detail-hero">
            <span className="detail-kicker">CERTIFICATION • {selectedCert.date}</span>
            <h1 className="detail-title">{selectedCert.title}</h1>
            <p className="detail-subtitle">{selectedCert.issuer}</p>
          </header>

          <div className="detail-body">
            <section className="detail-section">
              <h2 className="detail-section-title">What it covers</h2>
              <p className="detail-text">{selectedCert.whatItCovers}</p>
            </section>

            <section className="detail-section">
              <h2 className="detail-section-title">Issued by</h2>
              <p className="detail-text">
                <strong>{selectedCert.issuer}</strong> • {selectedCert.date}
              </p>
            </section>

            {selectedCert.credentialUrl && (
              <section className="detail-section">
                <h2 className="detail-section-title">Verify</h2>
                <div className="detail-actions">
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="detail-link-btn"
                  >
                    <ExternalLink size={15} />
                    <span>Visit Issuer</span>
                  </a>
                </div>
              </section>
            )}
          </div>
        </div>
      )}

      {/* ==========================================================
          VIEW: CONTACT (full page)
          ========================================================== */}
      {activeView === 'contact' && (
        <div className="view-container page-view contact-view">
          <div className="page-top-actions">
            <button
              className="return-home-btn"
              onClick={() => switchView('profile')}
              title="Back to Home"
            >
              <ArrowLeft size={15} />
              <span>Back to Home</span>
            </button>
          </div>

          <header className="page-header">
            <span className="page-kicker">COMMUNICATION</span>
            <h1 className="page-title">Get in Touch</h1>
            <p className="page-subtitle">
              Open for software engineering opportunities, AI research collaborations, and enterprise initiatives.
            </p>
          </header>

          <div className="page-body contact-body">
            <div className="contact-methods-list">
              <div className="contact-item" onClick={handleCopyEmail}>
                <div className="contact-item-icon">
                  <Mail size={18} />
                </div>
                <div className="contact-item-body">
                  <div className="contact-label">Email</div>
                  <div className="contact-val">{portfolioInfo.email}</div>
                </div>
                <span className="copy-badge">
                  {copiedEmail ? 'Copied!' : 'Click to Copy'}
                </span>
              </div>

              <a
                href={`tel:${portfolioInfo.phone.replace(/[^0-9+]/g, '')}`}
                className="contact-item"
              >
                <div className="contact-item-icon">
                  <Phone size={18} />
                </div>
                <div className="contact-item-body">
                  <div className="contact-label">Phone</div>
                  <div className="contact-val">{portfolioInfo.phone}</div>
                </div>
                <ExternalLink size={14} className="contact-arrow" />
              </a>

              <a
                href={portfolioInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <div className="contact-item-icon">
                  <LinkedinIcon size={18} />
                </div>
                <div className="contact-item-body">
                  <div className="contact-label">LinkedIn</div>
                  <div className="contact-val">Connect on LinkedIn</div>
                </div>
                <ExternalLink size={14} className="contact-arrow" />
              </a>

              <a
                href={portfolioInfo.github}
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <div className="contact-item-icon">
                  <GithubIcon size={18} />
                </div>
                <div className="contact-item-body">
                  <div className="contact-label">GitHub</div>
                  <div className="contact-val">Explore Open-Source Code</div>
                </div>
                <ExternalLink size={14} className="contact-arrow" />
              </a>

              <a
                href={portfolioInfo.website}
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <div className="contact-item-icon">
                  <Globe size={18} />
                </div>
                <div className="contact-item-body">
                  <div className="contact-label">Website</div>
                  <div className="contact-val">{portfolioInfo.website}</div>
                </div>
                <ExternalLink size={14} className="contact-arrow" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================================
          DOWNLOAD DIALOG (Resume — the only remaining overlay)
          ========================================================== */}
      {activeModal === 'download' && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-btn"
              onClick={() => setActiveModal(null)}
              title="Close (Esc)"
            >
              <X size={18} />
            </button>

            <div className="modal-inner">
              <span className="modal-kicker">RESUME & DOSSIER</span>
              <h2 className="modal-heading">Download Professional Profile</h2>
              <p className="modal-subtext">
                Comprehensive curriculum vitae detailing technical competencies, academic track record, and engineering platforms.
              </p>
              <div className="download-summary-card">
                <div className="pdf-preview-box">
                  <div className="pdf-icon-badge">PDF</div>
                  <div className="pdf-info">
                    <h4>{portfolioInfo.name} — Curriculum Vitae</h4>
                    <p>Full-Stack Developer & GenAI Enthusiast</p>
                  </div>
                </div>
                <div className="download-actions">
                  <a
                    href="resume/Nitinkumar_Hiremath_Resume_Updated.pdf"
                    download={`${portfolioInfo.name.replace(/\s+/g, '_')}_Profile.pdf`}
                    className="download-profile-btn"
                    onClick={() => sound.chime()}
                  >
                    <Download size={18} />
                    <span>Download PDF Resume</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
