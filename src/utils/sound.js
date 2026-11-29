// Web Audio API minimal synthesizer for tactile luxury clicks
class SoundController {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this._noiseBuffers = new WeakMap(); // AudioContext -> 1s white-noise buffer
    this._lastFlip = 0; // ms timestamp of the last flip actually played
    this._lastStep = 0; // ms timestamp of the last footstep actually played
    this._stepCount = 0; // alternates left/right foot variants
    if (typeof window !== 'undefined') window.__sound = this;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        // Pre-warm the noise buffer so the first flip is never silent.
        this._getNoiseBuffer(this.ctx);
      }
    }
  }

  // 1s of white noise, cached per AudioContext (realtime + offline).
  _getNoiseBuffer(ctx) {
    let buf = this._noiseBuffers.get(ctx);
    if (!buf) {
      const len = Math.floor(ctx.sampleRate);
      buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this._noiseBuffers.set(ctx, buf);
    }
    return buf;
  }

  // Card-flip whoosh: filtered noise sweeping up in pitch with a fast
  // decay — like a playing card flicked through the air. Works with any
  // BaseAudioContext, so tests can render it offline and analyse it.
  // Returns { src, stopAt } so the caller can start/stop it.
  buildFlipGraph(ctx) {
    const dur = 0.22;
    const t0 = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this._getNoiseBuffer(ctx);
    src.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 1.1;
    bp.frequency.setValueAtTime(900, t0);
    bp.frequency.exponentialRampToValueAtTime(3800, t0 + 0.16);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.3, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    src.connect(bp);
    bp.connect(gain);
    gain.connect(ctx.destination);
    return { src, stopAt: t0 + dur };
  }

  // Realistic footstep: a low body thump (sine dropping 115/95Hz -> 45Hz)
  // plus a short lowpassed noise scuff — like a foot hitting the ground.
  // Two variants (left/right foot) alternate slightly so repeated steps
  // don't sound mechanical. Works with any BaseAudioContext, so tests can
  // render it offline and analyse it. Returns { nodes, stopAt }.
  buildStepGraph(ctx, variant = 0) {
    const dur = 0.13;
    const t0 = ctx.currentTime;
    const nodes = [];
    // Low thump: sine pitch-drop, the weight of the foot landing.
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(variant === 0 ? 115 : 95, t0);
    osc.frequency.exponentialRampToValueAtTime(45, t0 + 0.09);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.0001, t0);
    og.gain.exponentialRampToValueAtTime(0.32, t0 + 0.008);
    og.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(og);
    og.connect(ctx.destination);
    nodes.push(osc);
    // Scuff: brief lowpassed noise burst, the sole meeting the ground.
    const src = ctx.createBufferSource();
    src.buffer = this._getNoiseBuffer(ctx);
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = variant === 0 ? 420 : 340;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, t0);
    ng.gain.exponentialRampToValueAtTime(0.16, t0 + 0.005);
    ng.gain.exponentialRampToValueAtTime(0.001, t0 + 0.09);
    src.connect(lp);
    lp.connect(ng);
    ng.connect(ctx.destination);
    nodes.push(src);
    return { nodes, stopAt: t0 + dur + 0.02 };
  }

  // Play one footstep. Guarded against overlap (a step lasts 130ms, so
  // a call within 100ms of the last one is a duplicate, not a new step).
  step() {
    if (!this.enabled) return;
    try {
      const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
      if (now - this._lastStep < 100) return;
      this._lastStep = now;
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      const variant = this._stepCount % 2;
      this._stepCount += 1;
      const { nodes, stopAt } = this.buildStepGraph(this.ctx, variant);
      nodes.forEach((n) => { n.start(); n.stop(stopAt); });
      if (typeof window !== 'undefined') window.__stepPlays = (window.__stepPlays || 0) + 1;
    } catch {
      // AudioContext failure gracefully handled
    }
  }

  // Play the flip sound, throttled so fast cursor movement can never
  // spam or overlap it: at most one flip per 280ms (the flip lasts
  // 220ms, so a new one can only start after the last one finished).
  flip() {
    if (!this.enabled) return;
    try {
      const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
      if (now - this._lastFlip < 280) return;
      this._lastFlip = now;
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      const { src, stopAt } = this.buildFlipGraph(this.ctx);
      src.start();
      src.stop(stopAt);
      if (typeof window !== 'undefined') window.__flipPlays = (window.__flipPlays || 0) + 1;
    } catch {
      // AudioContext failure gracefully handled
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  click() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(650, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(280, this.ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.04);
    } catch {
      // AudioContext failure gracefully handled
    }
  }

  chime() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.18);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.18);
    } catch {
      // AudioContext failure gracefully handled
    }
  }
}

export const sound = new SoundController();
