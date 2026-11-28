import React, { useState, useEffect } from 'react';
import {
  Home,
  GitFork,
  Eye,
  Monitor,
  Award,
  Download,
  Send,
  LayoutGrid,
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
  Briefcase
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

export default function App() {
  // Navigation: 'profile' | 'journey'
  const [activeView, setActiveView] = useState('profile');
  const [activeModal, setActiveModal] = useState(null); // 'philosophy' | 'projects' | 'certifications' | 'contact' | 'download' | 'menu'
  const [activeProjectModal, setActiveProjectModal] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Close modals on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
        setActiveProjectModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const switchView = (view) => {
    sound.click();
    setActiveView(view);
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
    // Opens a sleek download / resume modal or triggers download
    setActiveModal('download');
  };

  return (
    <div className="portfolio-app">
      {/* ==========================================================
          FLOATING TOP NAVIGATION PILL (Matches Both Screenshots)
          ========================================================== */}
      <nav className="top-nav-bar" aria-label="Main Navigation">
        <div className="nav-pill-container">
          {/* Home Button */}
          <button
            className={`nav-btn home-btn ${activeView === 'profile' ? 'active-home' : ''}`}
            onClick={() => switchView('profile')}
            title="Home"
          >
            <Home size={16} />
            {activeView === 'profile' && <span>Home</span>}
          </button>

          {/* Journey / Education Button */}
          <button
            className={`nav-btn icon-btn ${activeView === 'journey' ? 'active-journey' : ''}`}
            onClick={() => switchView('journey')}
            title="My Journey & Education"
          >
            <GitFork size={17} />
          </button>

          {/* Philosophy / Overview */}
          <button
            className="nav-btn icon-btn"
            onClick={() => {
              sound.click();
              setActiveModal('philosophy');
            }}
            title="Philosophy & Overview"
          >
            <Eye size={17} />
          </button>

          {/* Projects Showcase */}
          <button
            className="nav-btn icon-btn"
            onClick={() => {
              sound.click();
              setActiveModal('projects');
            }}
            title="Projects"
          >
            <Monitor size={17} />
          </button>

          {/* Certifications */}
          <button
            className="nav-btn icon-btn"
            onClick={() => {
              sound.click();
              setActiveModal('certifications');
            }}
            title="Certifications & Badges"
          >
            <Award size={17} />
          </button>

          {/* Download Profile / Resume */}
          <button
            className="nav-btn icon-btn"
            onClick={handleDownloadProfile}
            title="Download Profile (PDF)"
          >
            <Download size={17} />
          </button>

          {/* Contact / Send */}
          <button
            className="nav-btn icon-btn"
            onClick={() => {
              sound.click();
              setActiveModal('contact');
            }}
            title="Get in Touch"
          >
            <Send size={16} />
          </button>
        </div>

        {/* Top-Right Grid Menu Button */}
        <button
          className="grid-menu-btn"
          onClick={() => {
            sound.click();
            setActiveModal('menu');
          }}
          title="Overview Menu"
        >
          <LayoutGrid size={18} />
        </button>
      </nav>

      {/* ==========================================================
          VIEW 1: PROFILE / HOME PAGE (Screenshot 2)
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

              {/* Yellow Download Profile Button */}
              <div className="profile-action-row">
                <button
                  className="download-profile-btn"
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
          VIEW 2: EDUCATION / "MY JOURNEY" PAGE (Screenshot 1)
          ========================================================== */}
      {activeView === 'journey' && (
        <div className="view-container journey-view">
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
              Every step is a part of my growth, learning and achievements.
            </p>
          </header>

          {/* Horizontal Alternating Timeline Canvas */}
          <div className="timeline-viewport">
            <div className="timeline-canvas">
              {/* Central Horizontal Colored Line */}
              <div className="timeline-horizontal-axis" />

              {/* The 6 Sequential Milestone Steps */}
              <div className="timeline-steps-grid">
                {journeySteps.map((item) => {
                  const IconComponent = iconMap[item.icon] || GraduationCap;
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
                          <div className="journey-card tilt-3d" {...tiltProps(7)}>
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
                          </div>
                          {/* Vertical Connector Line UP */}
                          <div className="connector-vertical conn-up" style={{ backgroundColor: item.color }} />
                        </div>
                      )}

                      {/* CIRCULAR TIMELINE NODE ON THE AXIS */}
                      <div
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
                          <div className="journey-card tilt-3d" {...tiltProps(7)}>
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
                          </div>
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
          MODALS & DRAWERS (Projects, Certifications, Bio, etc.)
          ========================================================== */}
      {activeModal && (
        <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-btn"
              onClick={() => setActiveModal(null)}
              title="Close (Esc)"
            >
              <X size={18} />
            </button>

            {/* Modal: Philosophy & Overview */}
            {activeModal === 'philosophy' && (
              <div className="modal-inner">
                <span className="modal-kicker">ABOUT & PHILOSOPHY</span>
                <h2 className="modal-heading">{portfolioInfo.name}</h2>
                <div className="modal-tagline">{portfolioInfo.tagline}</div>
                <div className="modal-body-text">
                  <p>{portfolioInfo.bio}</p>
                  <blockquote className="modal-quote">
                    "{portfolioInfo.quote}"
                  </blockquote>
                  <div className="modal-meta-grid">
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
                  </div>
                </div>
              </div>
            )}

            {/* Modal: Projects Showcase */}
            {activeModal === 'projects' && (
              <div className="modal-inner">
                <span className="modal-kicker">FEATURED WORK</span>
                <h2 className="modal-heading">Projects & Engineering</h2>
                <p className="modal-subtext">
                  Production systems, AI architectures and real-time computing platforms.
                </p>
                <div className="modal-projects-list">
                  {projects.map((p) => (
                    <div key={p.id} className="modal-project-card tilt-3d" {...tiltProps(6)}>
                      <div className="modal-project-badge">{p.tag}</div>
                      <h3 className="modal-project-title">{p.name}</h3>
                      <p className="modal-project-desc">{p.description}</p>
                      <div className="modal-project-stack">
                        {p.stack.map((s, idx) => (
                          <span key={idx} className="tech-chip">
                            {s}
                          </span>
                        ))}
                      </div>
                      <div className="modal-project-actions">
                        {p.liveUrl && (
                          <a
                            href={p.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="modal-link-btn"
                          >
                            <ExternalLink size={14} />
                            <span>Live System</span>
                          </a>
                        )}
                        {p.githubUrl && (
                          <a
                            href={p.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="modal-link-btn secondary"
                          >
                            <GithubIcon size={14} />
                            <span>Repository</span>
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Modal: Certifications */}
            {activeModal === 'certifications' && (
              <div className="modal-inner">
                <span className="modal-kicker">CREDENTIALS</span>
                <h2 className="modal-heading">Industry Certifications</h2>
                <p className="modal-subtext">
                  Recognized credentials in AI, Cloud, Java, Databases and Python.
                </p>
                <div className="modal-certs-grid">
                  {certifications.map((c, idx) => (
                    <div key={idx} className="modal-cert-item">
                      <div className="cert-item-icon">🏅</div>
                      <div className="cert-item-content">
                        <h4 className="cert-item-title">{c.title}</h4>
                        <div className="cert-item-issuer">{c.issuer}</div>
                      </div>
                      {c.credentialUrl && (
                        <a
                          href={c.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="cert-verify-link"
                          title="Verify Credential"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Modal: Download Profile */}
            {activeModal === 'download' && (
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
                      href="resume/NITIN_RESUME3.pdf"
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
            )}

            {/* Modal: Contact */}
            {activeModal === 'contact' && (
              <div className="modal-inner">
                <span className="modal-kicker">COMMUNICATION</span>
                <h2 className="modal-heading">Get in Touch</h2>
                <p className="modal-subtext">
                  Open for software engineering opportunities, AI research collaborations, and enterprise initiatives.
                </p>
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
                </div>
              </div>
            )}

            {/* Modal: Quick Grid Menu */}
            {activeModal === 'menu' && (
              <div className="modal-inner">
                <span className="modal-kicker">NAVIGATION</span>
                <h2 className="modal-heading">Portfolio Overview</h2>
                <div className="menu-grid">
                  <div
                    className="menu-card"
                    onClick={() => {
                      switchView('profile');
                      setActiveModal(null);
                    }}
                  >
                    <Home size={22} />
                    <h4>Home & Profile</h4>
                    <p>Overview, Bio & Highlights</p>
                  </div>

                  <div
                    className="menu-card"
                    onClick={() => {
                      switchView('journey');
                      setActiveModal(null);
                    }}
                  >
                    <GitFork size={22} />
                    <h4>My Journey</h4>
                    <p>6-Stage Educational Roadmap</p>
                  </div>

                  <div
                    className="menu-card"
                    onClick={() => {
                      setActiveModal('projects');
                    }}
                  >
                    <Monitor size={22} />
                    <h4>Projects</h4>
                    <p>InterViewX, LostLink & 10 more</p>
                  </div>

                  <div
                    className="menu-card"
                    onClick={() => {
                      setActiveModal('certifications');
                    }}
                  >
                    <Award size={22} />
                    <h4>Certifications</h4>
                    <p>Microsoft, Oracle, Cisco, Red Hat & MongoDB</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
