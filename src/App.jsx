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
import { IssuerLogo, ISSUER_LOGOS } from './components/issuerLogos';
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

// --- Winding journey route: smooth path through the stops -----------------
// Catmull-Rom spline through the node centres (+ gentle wave midpoints so
// the road undulates instead of running straight), sampled into a lookup
// table so the walker can follow it by arc length. Pure math, no DOM
// measurement needed once the node positions are known.
const catmullRomSegments = (pts) => {
  const segs = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    segs.push({
      p0, p1, p2, p3,
      // cubic bezier control points for this Catmull-Rom segment
      c1: { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 },
      c2: { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 },
    });
  }
  return segs;
};

const cubicPoint = (p0, c1, c2, p1, t) => {
  const u = 1 - t;
  return {
    x: u*u*u*p0.x + 3*u*u*t*c1.x + 3*u*t*t*c2.x + t*t*t*p1.x,
    y: u*u*u*p0.y + 3*u*u*t*c1.y + 3*u*t*t*c2.y + t*t*t*p1.y,
  };
};

const sampleSegments = (segs, stepPx = 3) => {
  const pts = [];
  const cum = [0];
  let total = 0;
  segs.forEach((s) => {
    const segLen = Math.hypot(s.p2.x - s.p1.x, s.p2.y - s.p1.y);
    const steps = Math.max(4, Math.round(segLen / stepPx));
    for (let i = (pts.length === 0 ? 0 : 1); i <= steps; i++) {
      const p = cubicPoint(s.p1, s.c1, s.c2, s.p2, i / steps);
      const prev = pts[pts.length - 1];
      if (prev) total += Math.hypot(p.x - prev.x, p.y - prev.y);
      pts.push(p);
      cum.push(total);
    }
  });
  return { pts, cum, total };
};

const pointAtLength = (samples, len) => {
  const { pts, cum, total } = samples;
  const clamped = Math.max(0, Math.min(total, len));
  let lo = 0;
  let hi = cum.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (cum[mid] < clamped) lo = mid + 1; else hi = mid;
  }
  const i = Math.max(1, lo);
  const p0 = pts[i - 1];
  const p1 = pts[i];
  const segLen = Math.max(0.0001, cum[i] - cum[i - 1]);
  const t = (clamped - cum[i - 1]) / segLen;
  const x = p0.x + (p1.x - p0.x) * t;
  const y = p0.y + (p1.y - p0.y) * t;
  // tangent from nearby samples: slope (lean) + travel direction (facing)
  const a = pts[Math.max(0, i - 3)];
  const b = pts[Math.min(pts.length - 1, i + 3)];
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lean = Math.max(-18, Math.min(18, Math.atan2(dy, Math.abs(dx)) * 180 / Math.PI));
  return { x, y, lean, facing: dx < 0 ? -1 : 1 };
};

const buildPathD = (segs) => segs.map((s, i) =>
  `${i === 0 ? `M ${s.p1.x.toFixed(1)} ${s.p1.y.toFixed(1)}` : ''} C ${s.c1.x.toFixed(1)} ${s.c1.y.toFixed(1)}, ${s.c2.x.toFixed(1)} ${s.c2.y.toFixed(1)}, ${s.p2.x.toFixed(1)} ${s.p2.y.toFixed(1)}`
).join(' ');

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

/* ==========================================================
   HERO NAME — per-letter spans so the name can animate in
   colour + 3D continuously (CSS nameFlow loop, staggered wave)
   and pop further on hover / tap (.name-playing). A tap
   (touch) plays the pop for ~1.6s; hover drives it on desktop.
   NOTE: the title must stay SOLID dark text — never put a
   background-clip: text texture on it; that painted a black
   blob and hid the letters at rest (2026-11-29).
   ========================================================== */
const NAME_WAVE_COLORS = [
  '#F59E0B', '#F97316', '#EC4899', '#8B5CF6',
  '#06B6D4', '#22C55E', '#EF4444', '#3B82F6',
];

function HeroName({ name }) {
  const playTimer = useRef(null);
  let letterIdx = -1;
  // Touch / tap: play the colour + 3D wave once, then settle back.
  const playOnce = (e) => {
    const el = e.currentTarget;
    el.classList.add('name-playing');
    if (playTimer.current) clearTimeout(playTimer.current);
    playTimer.current = setTimeout(() => el.classList.remove('name-playing'), 1600);
  };
  return (
    <h1 className="profile-name-title" onClick={playOnce} aria-label={name} title="Nitinkumar Hiremath">
      {name.split(' ').map((word, wi) => (
        <React.Fragment key={wi}>
          {wi > 0 ? ' ' : null}
          <span className="name-word" aria-hidden="true">
            {word.split('').map((ch) => {
              letterIdx += 1;
              const i = letterIdx;
              return (
                <span
                  key={i}
                  className="name-letter"
                  style={{
                    '--i': i,
                    '--c': NAME_WAVE_COLORS[i % NAME_WAVE_COLORS.length],
                    '--ry': `${((i % 5) - 2) * 9}deg`,
                  }}
                >
                  {ch}
                </span>
              );
            })}
          </span>
        </React.Fragment>
      ))}
    </h1>
  );
}

export default function App() {
  // Full-page navigation: profile | journey | journeyDetail | about |
  // projects | projectDetail | certifications | certDetail | contact
  const [activeView, setActiveView] = useState('profile');
  const [activeModal, setActiveModal] = useState(null); // 'download' only (download dialog)
  const [selectedProject, setSelectedProject] = useState(null);
  const [flippingProject, setFlippingProject] = useState(null); // project card mid-360° flip
  const flipTimer = useRef(null);
  const [selectedStep, setSelectedStep] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [certIndex, setCertIndex] = useState(-1); // certifications fan: focused card (-1 = none lifted, the whole hand rests flat)
  const [deckOpen, setDeckOpen] = useState(false); // stacked deck cover open → hand of playing cards
  const [isFanDragging, setIsFanDragging] = useState(false); // mouse is dragging the fan hand
  const fanCardRefs = useRef([]); // fan card elements, for keyboard focus
  // Issuers shown as tiles on the deck cover (unique, in first-appearance order)
  const deckIssuers = [...new Set(certifications.map((c) => c.issuerKey))];
  const certTouch = useRef({ startX: 0, startY: 0, dx: 0, dy: 0 }); // drag tracking for the fan hand
  const certSwiped = useRef(false); // set after a drag-scroll so the trailing click doesn't open the detail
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

  // --- Walking person on the winding Journey route ---
  // The person stands on the road at the current stop (idle bob).
  // Tapping a stop makes them walk ALONG the road to it — following its
  // curves, leaning into the slope, in that stop's colour, with a dotted
  // trail drawn on the road behind them — and only then the detail opens.
  const stepLeft = (i) => ((i + 0.5) / journeySteps.length) * 100;
  const [walker, setWalker] = useState({
    step: 0,
    x: 0,
    y: 0,
    angle: 0,
    color: journeySteps[0].color,
    walking: false,
    facing: 1,
    duration: 1050,
  });
  const [route, setRoute] = useState({ d: '', w: 0, h: 0, pts: [], ready: false });
  const walkerStepRef = useRef(0);
  const walkerTimer = useRef(null);
  const walkerRaf = useRef(null);
  const walkerLenRef = useRef(0);
  const walkerElRef = useRef(null);
  const walkerFlipRef = useRef(null);
  const timelineViewportRef = useRef(null);
  const timelineCanvasRef = useRef(null);
  const routeDataRef = useRef(null); // { samples, total, nodeLens, pts }
  const trailPathRef = useRef(null);
  const nodeRefs = useRef({});

  // Measure the real node centres and (re)build the winding road through
  // them. Returns the route data, or null if the timeline isn't laid out.
  const layoutRoute = () => {
    const canvas = timelineCanvasRef.current;
    if (!canvas) return null;
    const cr = canvas.getBoundingClientRect();
    if (cr.width < 10 || cr.height < 10) return null;
    const pts = journeySteps.map((s) => {
      const el = nodeRefs.current[s.step];
      if (!el) return null;
      const er = el.getBoundingClientRect();
      return {
        x: er.left + er.width / 2 - cr.left,
        y: er.top + er.height / 2 - cr.top,
      };
    });
    if (pts.some((p) => !p)) return null;
    // Gentle S-curves: wave midpoints between stops, alternating up/down,
    // plus a short lead-in / lead-out so the road starts and ends cleanly.
    const wave = 18;
    const all = [{ x: pts[0].x - 26, y: pts[0].y }];
    pts.forEach((p, i) => {
      all.push(p);
      if (i < pts.length - 1) {
        const nx = pts[i + 1];
        all.push({ x: (p.x + nx.x) / 2, y: p.y + (i % 2 === 0 ? -wave : wave) });
      }
    });
    all.push({ x: pts[pts.length - 1].x + 26, y: pts[pts.length - 1].y });
    const segs = catmullRomSegments(all);
    const samples = sampleSegments(segs, 3);
    const nodeLens = pts.map((p) => {
      let best = 0;
      let bestD = Infinity;
      samples.pts.forEach((sp, idx) => {
        const d = (sp.x - p.x) ** 2 + (sp.y - p.y) ** 2;
        if (d < bestD) { bestD = d; best = idx; }
      });
      return samples.cum[best];
    });
    const data = { samples, total: samples.total, nodeLens, pts };
    routeDataRef.current = data;
    setRoute({ d: buildPathD(segs), w: Math.round(cr.width), h: Math.round(cr.height), pts, ready: true });
    return data;
  };

  // Put the walker (and its trail) exactly at one arc-length on the road.
  const positionWalkerAt = (len, data) => {
    const el = walkerElRef.current;
    if (!el || !data) return null;
    const pt = pointAtLength(data.samples, len);
    el.style.left = `${pt.x.toFixed(1)}px`;
    el.style.top = `${pt.y.toFixed(1)}px`;
    el.style.transform = `translate(-50%, calc(-100% + 8px)) rotate(${pt.lean.toFixed(1)}deg)`;
    if (walkerFlipRef.current) {
      walkerFlipRef.current.style.transform = pt.facing < 0 ? 'scaleX(-1)' : 'none';
    }
    return pt;
  };

  // Dotted trail on the road between two arc-lengths (walk start → now).
  const drawTrail = (data, fromLen, toLen, color) => {
    const trail = trailPathRef.current;
    if (!trail || !data) return;
    const lo = Math.min(fromLen, toLen);
    const hi = Math.max(fromLen, toLen);
    if (hi - lo < 6) { trail.setAttribute('d', ''); return; }
    const pts = data.samples.pts.filter((_, idx) => data.samples.cum[idx] >= lo && data.samples.cum[idx] <= hi);
    if (pts.length < 2) { trail.setAttribute('d', ''); return; }
    trail.setAttribute('d', pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' '));
    trail.setAttribute('stroke', color);
    trail.style.opacity = '1';
  };

  const clearTrail = () => {
    const trail = trailPathRef.current;
    if (trail) { trail.setAttribute('d', ''); trail.style.opacity = '0'; }
  };

  // Stand the walker on its current stop (used on open / resize).
  const snapWalkerToStep = (idx, data) => {
    const d = data || routeDataRef.current || layoutRoute();
    if (!d) return;
    const len = d.nodeLens[idx];
    walkerLenRef.current = len;
    const pt = positionWalkerAt(len, d);
    if (pt) setWalker((w) => ({ ...w, step: idx, x: pt.x, y: pt.y, angle: pt.lean, facing: pt.facing, walking: false }));
  };

  // Cleanup any pending walker navigation / project flip on unmount
  useEffect(() => () => {
    if (walkerTimer.current) clearTimeout(walkerTimer.current);
    if (walkerRaf.current) cancelAnimationFrame(walkerRaf.current);
    if (flipTimer.current) clearTimeout(flipTimer.current);
  }, []);

  // Lay the road and stand the walker on its stop whenever Journey opens,
  // and re-lay it when the window resizes or fonts settle (card heights
  // move the stops). If a walk is running, finish it by opening the page.
  useEffect(() => {
    if (activeView !== 'journey') return;
    let raf = 0;
    const doLayout = () => {
      const data = layoutRoute();
      if (data) snapWalkerToStep(walkerStepRef.current, data);
    };
    // Wait out the entrance animations (columns float in for up to 1.0s
    // under a perspective transform, which distorts measured positions)
    // before measuring the stops — otherwise the road drifts off the nodes.
    raf = requestAnimationFrame(() => setTimeout(doLayout, 1100));
    const onResize = () => {
      if (walker.walking) {
        if (walkerRaf.current) cancelAnimationFrame(walkerRaf.current);
        if (walkerTimer.current) clearTimeout(walkerTimer.current);
        const item = journeySteps[walkerStepRef.current];
        if (item) openJourneyStep(item);
        return;
      }
      doLayout();
    };
    let resizeTimer = null;
    const onResizeDebounced = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(onResize, 150);
    };
    window.addEventListener('resize', onResizeDebounced);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => doLayout());
    return () => {
      cancelAnimationFrame(raf);
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResizeDebounced);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeView]);

  const handleStepClick = (item) => {
    const idx = journeySteps.findIndex((s) => s.step === item.step);
    if (idx === -1) return;
    // Reduced motion: no walk, open the detail page at once
    if (prefersReducedMotion) {
      walkerStepRef.current = idx;
      const data = routeDataRef.current || layoutRoute();
      if (data) snapWalkerToStep(idx, data);
      setWalker((w) => ({ ...w, step: idx, color: item.color, walking: false }));
      openJourneyStep(item);
      return;
    }
    if (walkerTimer.current) clearTimeout(walkerTimer.current);
    if (walkerRaf.current) cancelAnimationFrame(walkerRaf.current);
    const data = routeDataRef.current || layoutRoute();
    if (!data) { openJourneyStep(item); return; } // road unknown: just open
    const fromLen = walkerLenRef.current;
    const toLen = data.nodeLens[idx];
    // Already standing there: open at once
    if (Math.abs(toLen - fromLen) < 4) {
      openJourneyStep(item);
      return;
    }
    const dist = Math.abs(toLen - fromLen);
    const duration = Math.min(1500, Math.max(825, 450 + dist * 0.825)); // ~50% slower stroll (was 550-1000ms)
    walkerStepRef.current = idx;
    setWalker((w) => ({ ...w, step: idx, color: item.color, walking: true, duration }));
    // On narrow screens the timeline scrolls: bring the target stop into view
    const vp = timelineViewportRef.current;
    const canvas = timelineCanvasRef.current;
    if (vp && canvas) {
      const targetX = ((idx + 0.5) / journeySteps.length) * canvas.scrollWidth;
      vp.scrollTo({ left: Math.max(0, targetX - vp.clientWidth / 2), behavior: 'smooth' });
    }
    // Walk the road first, detail page after — always navigates, even if
    // the animation stalls (safety timer below).
    const finish = () => {
      if (walkerRaf.current) cancelAnimationFrame(walkerRaf.current);
      walkerRaf.current = null;
      if (walkerTimer.current) clearTimeout(walkerTimer.current);
      walkerLenRef.current = toLen;
      const pt = positionWalkerAt(toLen, data);
      setWalker((w) => ({ ...w, walking: false, x: pt ? pt.x : w.x, y: pt ? pt.y : w.y, angle: pt ? pt.lean : w.angle }));
      clearTrail();
      openJourneyStep(item);
    };
    const start = performance.now();
    const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    // Footsteps, in step with the legs: the legs swing 0.825s per side
    // with the back leg offset half a swing, so a foot plants every
    // 412.5ms — first the back foot at 412.5ms, then the front at 825ms.
    let nextStepAt = 412.5;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const len = fromLen + (toLen - fromLen) * easeInOut(t);
      walkerLenRef.current = len;
      positionWalkerAt(len, data);
      drawTrail(data, fromLen, len, item.color);
      if (now - start >= nextStepAt) {
        sound.step();
        nextStepAt += 412.5;
      }
      if (t < 1) {
        walkerRaf.current = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };
    walkerRaf.current = requestAnimationFrame(tick);
    walkerTimer.current = setTimeout(finish, duration + 400);
  };

  const go = (fn) => {
    fn();
    setMobileMenuOpen(false);
  };

  const switchView = (view) => {
    sound.click();
    // Certifications: a fresh entry shows the stacked deck cover; coming
    // back from a cert detail keeps the carousel open on the same card
    if (view === 'certifications' && activeView !== 'certDetail') setDeckOpen(false);
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProject = (p) => {
    // A flip is already running: first click wins, later clicks are ignored
    if (flippingProject) return;
    // Reduced motion: no flip, open the detail page at once
    if (prefersReducedMotion) {
      sound.click();
      setSelectedProject(p);
      setActiveView('projectDetail');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    sound.click();
    setFlippingProject(p.id);
    // One smooth full 360° flip, then the detail page — always navigates,
    // even if the animation glitches (the timer, not the animation, drives it)
    flipTimer.current = setTimeout(() => {
      setFlippingProject(null);
      setSelectedProject(p);
      setActiveView('projectDetail');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 700);
  };

  const openJourneyStep = (item) => {
    sound.click();
    setSelectedStep(item);
    setActiveView('journeyDetail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCert = (c) => {
    // A swipe's trailing click must not open the detail page
    if (certSwiped.current) return;
    sound.click();
    // Remember which card was opened, so going back lands on the same card
    setCertIndex(certifications.indexOf(c));
    setSelectedCert(c);
    setActiveView('certDetail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- Certifications fan: a hand of playing cards ---
  // Arrow keys move the highlight (and focus) through the hand; the
  // highlighted card lifts out of the fan so its full face can be read.
  const focusCert = (i) => {
    const idx = Math.max(0, Math.min(certifications.length - 1, i));
    setCertIndex(idx);
    const el = fanCardRefs.current[idx];
    if (el) el.focus({ preventScroll: true });
  };
  const handleFanKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); focusCert(certIndex + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); focusCert(certIndex - 1); }
    else if (e.key === 'Home') { e.preventDefault(); focusCert(0); }
    else if (e.key === 'End') { e.preventDefault(); focusCert(certifications.length - 1); }
  };

  // A drag-scroll of the fan hand on touch must not open the card the
  // finger lifts on — same guard the carousel used for swipes.
  const onFanTouchStart = (e) => {
    certTouch.current = { startX: e.touches[0].clientX, startY: e.touches[0].clientY, dx: 0, dy: 0 };
  };
  const onFanTouchMove = (e) => {
    certTouch.current.dx = e.touches[0].clientX - certTouch.current.startX;
    certTouch.current.dy = e.touches[0].clientY - certTouch.current.startY;
  };
  const onFanTouchEnd = () => {
    if (Math.abs(certTouch.current.dx) > 10 || Math.abs(certTouch.current.dy) > 10) {
      certSwiped.current = true;
      setTimeout(() => { certSwiped.current = false; }, 150);
    }
    certTouch.current.dx = 0;
    certTouch.current.dy = 0;
  };

  // --- Slide the fan with a mouse drag (touch swipe scrolls natively) ---
  // Pointer events are mouse/pen only; touch uses the native scroller
  // above. A drag moves the hand and never opens a card; only a clean
  // tap/click (no drag) opens one. Releasing with speed flings the hand
  // on with a short momentum glide.
  const fanDrag = useRef(null); // { startX, startScrollLeft, lastX, lastT, vel, dragged }
  const fanRaf = useRef(0);
  const stopFanInertia = () => {
    if (fanRaf.current) { cancelAnimationFrame(fanRaf.current); fanRaf.current = 0; }
  };
  const onFanPointerDown = (e) => {
    if (e.pointerType === 'touch') return;
    stopFanInertia();
    fanDrag.current = { startX: e.clientX, startScrollLeft: e.currentTarget.scrollLeft, lastX: e.clientX, lastT: performance.now(), vel: 0, dragged: false };
  };
  const onFanPointerMove = (e) => {
    const d = fanDrag.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 8 && !d.dragged) { d.dragged = true; setIsFanDragging(true); }
    if (d.dragged) {
      const now = performance.now();
      const dt = Math.max(1, now - d.lastT);
      d.vel = 0.7 * d.vel + 0.3 * ((e.clientX - d.lastX) / dt); // px per ms, smoothed
      d.lastX = e.clientX;
      d.lastT = now;
      e.currentTarget.scrollLeft = d.startScrollLeft - dx;
    }
  };
  const endFanDrag = (e) => {
    const d = fanDrag.current;
    if (!d) return;
    fanDrag.current = null;
    setIsFanDragging(false);
    if (!d.dragged) return;
    // A real drag: swallow the click that follows, so the card under the
    // pointer doesn't open by accident.
    certSwiped.current = true;
    setTimeout(() => { certSwiped.current = false; }, 150);
    const el = e.currentTarget;
    let v = d.vel * 16; // px per frame
    const step = () => {
      v *= 0.94;
      if (Math.abs(v) < 0.4) { fanRaf.current = 0; return; }
      el.scrollLeft -= v;
      fanRaf.current = requestAnimationFrame(step);
    };
    fanRaf.current = requestAnimationFrame(step);
  };

  // When the fan opens (or when coming back from a detail page), bring
  // the focused card into view inside the hand on narrow screens, and
  // put keyboard focus back on the card that was opened, so arrow keys
  // carry on from it. (-1 = no card yet: nothing to focus.)
  useEffect(() => {
    if (deckOpen && activeView === 'certifications' && certIndex >= 0) {
      fanCardRefs.current[certIndex]?.focus({ preventScroll: true });
      if (window.innerWidth < 1100) {
        fanCardRefs.current[certIndex]?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }, [deckOpen, activeView]);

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
            <a
              className="nav-launch-badge"
              href="https://websitelaunches.com/site/nitinkumar.me"
              target="_blank"
              rel="noopener"
              title="Established online Aug 2026 — Public launch record"
            >
              <img
                src="https://websitelaunches.com/badge/nitinkumar.me.svg?theme=dark"
                alt="Established online - Public launch record"
                width="255"
                height="55"
              />
            </a>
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
              <HeroName name={portfolioInfo.name} />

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
              Every step is a part of my growth, learning and achievements. Follow the road and tap any stop to open its full page.
            </p>
          </header>

          {/* Winding road timeline — stops sit on one road band with room
              between them; the road is drawn through the real stop centres */}
          <div className="timeline-viewport" ref={timelineViewportRef}>
            <div className="timeline-canvas" ref={timelineCanvasRef}>
              {/* The winding road: sandy bed, coloured dotted centre line */}
              <svg
                className="route-svg"
                width={route.w || 0}
                height={route.h || 0}
                viewBox={route.ready ? `0 0 ${route.w} ${route.h}` : '0 0 100 100'}
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="routeGradient" x1="0" y1="0" x2="1" y2="0">
                    {journeySteps.map((s, i) => (
                      <stop key={s.step} offset={`${(i / (journeySteps.length - 1)) * 100}%`} stopColor={s.color} />
                    ))}
                  </linearGradient>
                </defs>
                {route.ready && (
                  <>
                    <path d={route.d} className="route-edge" />
                    <path d={route.d} className="route-bed" />
                    <path d={route.d} className="route-centre" />
                    {/* Dotted trail drawn on the road behind the walker */}
                    <path ref={trailPathRef} className="route-trail" d="" />
                    <text x={route.pts[0].x} y={route.pts[0].y + 38} className="route-label" textAnchor="middle">START</text>
                    <g className="route-flag" transform={`translate(${route.pts[route.pts.length - 1].x}, ${route.pts[route.pts.length - 1].y})`}>
                      <line x1="0" y1="-8" x2="0" y2="-34" />
                      <path d="M 0 -34 L 16 -29 L 0 -24 Z" />
                    </g>
                  </>
                )}
              </svg>
              {/* Animated walking person standing / strolling on the road */}
              <div
                ref={walkerElRef}
                className={`walker ${walker.walking ? 'is-walking' : 'is-idle'}`}
                aria-hidden="true"
                style={{
                  left: `${walker.x}px`,
                  top: `${walker.y}px`,
                  transform: `translate(-50%, calc(-100% + 8px)) rotate(${walker.angle}deg)`,
                  opacity: route.ready ? 1 : 0,
                }}
              >
                <div
                  ref={walkerFlipRef}
                  className="walker-flip"
                  style={{ transform: walker.facing < 0 ? 'scaleX(-1)' : 'none' }}
                >
                  <WalkingPerson color={walker.color} />
                </div>
              </div>

              {/* The 6 Sequential Milestone Stops (aligned on the road band) */}
              <div className="timeline-steps-grid">
                {journeySteps.map((item, i) => {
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
                        <div className="journey-card-wrapper card-top timeline-anim" style={{ gridColumn: i + 1, animationDelay: `${i * 0.08}s` }}>
                          <JourneyCard item={item} />
                          {/* Vertical Connector Line UP */}
                          <div className="connector-vertical conn-up" style={{ backgroundColor: item.color }} />
                        </div>
                      )}

                      {/* CIRCULAR TIMELINE NODE ON THE ROAD */}
                      <div
                        ref={(el) => { if (el) nodeRefs.current[item.step] = el; }}
                        className="timeline-node-circle timeline-anim"
                        style={{
                          gridColumn: i + 1,
                          borderColor: item.color,
                          color: item.textColor,
                          animationDelay: `${i * 0.08}s`
                        }}
                      >
                        <span>{item.step}</span>
                      </div>

                      {/* CARD (Positioned Bottom if !isTop) */}
                      {!isTop && (
                        <div className="journey-card-wrapper card-bottom timeline-anim" style={{ gridColumn: i + 1, animationDelay: `${i * 0.08}s` }}>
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
            <div className="about-intro">
              <div className="about-intro-text">
                <p className="page-text">{portfolioInfo.bio}</p>
                <blockquote className="page-quote">
                  “{portfolioInfo.quote}”
                </blockquote>
              </div>
              <figure className="about-photo-frame tilt-3d" {...tiltProps(8)}>
                <img src={nitinOriginal} alt="Nitinkumar Hiremath" className="about-photo-img" />
                <figcaption className="about-photo-caption">
                  <strong>Nitinkumar Hiremath</strong>
                  <span>B.E. Computer Science · NCET, Bengaluru</span>
                </figcaption>
              </figure>
            </div>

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
                className={`project-card tilt-3d${flippingProject === p.id ? ' is-flipping' : ''}`}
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
          VIEW: CERTIFICATIONS (full page carousel, one card at a time)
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
            <span className="page-kicker cert-kicker"><Award size={13} /> VERIFIED CREDENTIALS</span>
            <h1 className="page-title">My Certifications</h1>
            <p className="page-subtitle">
              Official credentials & competitive rankings in AI, Cloud, Java, Databases and Python.
            </p>
          </header>

          {!deckOpen ? (
          <div className="cert-deck-wrap">
            <div
              className="cert-deck"
              role="button"
              tabIndex={0}
              onClick={() => { sound.click(); setDeckOpen(true); }}
              onMouseEnter={() => sound.flip()}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sound.click(); setDeckOpen(true); } }}
              aria-label="Open certification cards"
            >
              <div className="cert-deck-back b1" aria-hidden="true" />
              <div className="cert-deck-back b2" aria-hidden="true" />
              <div className="cert-deck-back b3" aria-hidden="true" />
              <div className="cert-deck-back b4" aria-hidden="true" />
              <article className="cert-deck-card">
                <div className="cert-deck-top">
                  <span className="cert-carousel-count"><Award size={13} /> {certifications.length} VERIFIED BADGES</span>
                  <span className="cert-deck-explore">Tap to explore <Sparkles size={13} /></span>
                </div>
                <h2 className="cert-deck-title">My Certifications</h2>
                <p className="cert-deck-desc">Click to open and explore verified credentials from Microsoft, GitHub, Oracle, Red Hat, MongoDB, Google Cloud, Cisco, CodeChef, LeetCode and Anthropic.</p>
                <div className="cert-deck-issuers">
                  {deckIssuers.map((key) => (
                    <span className="cert-deck-tile" key={key} title={ISSUER_LOGOS[key].title}>
                      <IssuerLogo issuer={key} size={26} />
                      <span className="cert-deck-tile-name">{ISSUER_LOGOS[key].title}</span>
                    </span>
                  ))}
                </div>
                <span className="cert-deck-open"><Layers size={14} /> Click anywhere to open cards</span>
              </article>
            </div>
          </div>
          ) : (
          <div className="cert-fan">
            <div className="cert-fan-top">
              <span className="cert-carousel-count"><Award size={13} /> {certifications.length} VERIFIED BADGES</span>
              <span className="cert-fan-hint">Drag to slide through the cards &middot; tap a card to open it</span>
            </div>

            <div
              className={`cert-fan-scroll${isFanDragging ? ' is-dragging' : ''}`}
              role="group"
              aria-label="Certifications — a hand of cards"
              onKeyDown={handleFanKey}
              onPointerDown={onFanPointerDown}
              onPointerMove={onFanPointerMove}
              onPointerUp={endFanDrag}
              onPointerCancel={endFanDrag}
              onPointerLeave={endFanDrag}
              onDragStart={(e) => e.preventDefault()}
              onTouchStart={onFanTouchStart}
              onTouchMove={onFanTouchMove}
              onTouchEnd={onFanTouchEnd}
            >
              <div className="cert-fan-hand">
                {certifications.map((c, idx) => {
                  const o = idx - (certifications.length - 1) / 2;
                  return (
                    <article
                      key={idx}
                      ref={(el) => { fanCardRefs.current[idx] = el; }}
                      className={`cert-card cert-fan-card${idx === certIndex ? ' is-focused' : ''}`}
                      style={{ '--o': o }}
                      onClick={() => openCert(c)}
                      onMouseEnter={() => sound.flip()}
                      role="button"
                      tabIndex={idx === certIndex || (certIndex === -1 && idx === 0) ? 0 : -1}
                      onFocus={() => setCertIndex(idx)}
                      onKeyDown={(e) => { if (e.key === 'Enter') openCert(c); }}
                      aria-label={`${c.title}, ${c.issuer}`}
                    >
                      <div className="cert-card-top">
                        <span className="cert-card-icon" title={c.issuer}>
                          <IssuerLogo issuer={c.issuerKey} size={26} />
                        </span>
                        <span className="cert-card-date">{c.date}</span>
                      </div>
                      <h3 className="cert-card-title">{c.title}</h3>
                      <p className="cert-card-issuer">{c.issuer}</p>
                      <p className="cert-card-covers">{c.whatItCovers}</p>
                      <span className="project-open-hint">Open full page →</span>
                    </article>
                  );
                })}
              </div>
            </div>
            <button
              className="cert-stack-btn"
              onClick={() => { sound.click(); setDeckOpen(false); }}
              title="Back to the stacked deck"
            >
              <Layers size={14} /> Back to deck
            </button>
          </div>
          )}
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
            <span className="detail-issuer-logo" title={selectedCert.issuer}>
              <IssuerLogo issuer={selectedCert.issuerKey} size={40} />
            </span>
            <span className="detail-kicker">CERTIFICATION • {selectedCert.date}</span>
            <h1 className="detail-title">{selectedCert.title}</h1>
            <p className="detail-subtitle">{selectedCert.issuer}</p>
            {(selectedCert.officialVerifyUrl || selectedCert.certificateFile) && (
              <div className="detail-hero-actions">
                <a
                  href={selectedCert.officialVerifyUrl || selectedCert.certificateFile}
                  target="_blank"
                  rel="noreferrer"
                  className="detail-view-cert-btn"
                >
                  <Award size={17} />
                  <span>View Certificate</span>
                  <ExternalLink size={15} />
                </a>
                <span className="detail-view-cert-note">
                  {selectedCert.officialVerifyUrl
                    ? `Opens on ${new URL(selectedCert.officialVerifyUrl).hostname.replace(/^www\./, '')} in a new tab`
                    : 'Opens the certificate file in a new tab'}
                </span>
              </div>
            )}
          </header>

          <div className="detail-body">
            <section className="detail-section">
              <h2 className="detail-section-title">What it covers</h2>
              <p className="detail-text">{selectedCert.whatItCovers}</p>
            </section>

            {selectedCert.profileUrl && (
              <section className="detail-section">
                <h2 className="detail-section-title">Profile</h2>
                <p className="detail-text">500+ problems solved — view the live LeetCode profile.</p>
                <div className="detail-actions">
                  <a
                    href={selectedCert.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="detail-link-btn"
                  >
                    <ExternalLink size={15} />
                    <span>View LeetCode Profile</span>
                  </a>
                </div>
              </section>
            )}

            {selectedCert.certificateFile && (
              <section className="detail-section">
                <h2 className="detail-section-title">Certificate</h2>
                <div className="cert-viewer">
                  {selectedCert.certificateFile.endsWith('.pdf') || selectedCert.certificateFile.startsWith('data:application/pdf') ? (
                    <iframe
                      src={selectedCert.certificateFile}
                      title={`${selectedCert.title} — certificate`}
                      className="cert-viewer-frame"
                    />
                  ) : (
                    <a href={selectedCert.certificateFile} target="_blank" rel="noreferrer" title="Open full size">
                      <img
                        src={selectedCert.certificateFile}
                        alt={`${selectedCert.title} — certificate`}
                        className="cert-viewer-img"
                      />
                    </a>
                  )}
                  <a
                    href={selectedCert.certificateFile}
                    target="_blank"
                    rel="noreferrer"
                    className="detail-link-btn secondary"
                  >
                    <ExternalLink size={15} />
                    <span>Open full size</span>
                  </a>
                </div>
              </section>
            )}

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
