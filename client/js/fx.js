/** Confetti, screen shake, floating reactions and a small synthesised sound kit. */

let canvas;
let ctx;
let pieces = [];
let running = false;

function ensureCanvas() {
  if (canvas) return;
  canvas = document.createElement('canvas');
  canvas.className = 'fx-canvas';
  document.body.appendChild(canvas);
  ctx = canvas.getContext('2d');
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);
}

const PALETTE = ['#f6b93b', '#4aa8ff', '#8b5cf6', '#22d3a7', '#f87171', '#facc15', '#f472b6'];

export function confetti({ count = 140, spread = 1, origin = 0.35 } = {}) {
  ensureCanvas();
  for (let i = 0; i < count; i += 1) {
    pieces.push({
      x: canvas.width * (0.5 + (Math.random() - 0.5) * spread),
      y: canvas.height * origin - Math.random() * 120,
      vx: (Math.random() - 0.5) * 9,
      vy: Math.random() * -9 - 3,
      size: 5 + Math.random() * 9,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.4,
      color: PALETTE[(Math.random() * PALETTE.length) | 0],
      life: 1,
      shape: Math.random() > 0.35 ? 'rect' : 'circle',
    });
  }
  if (!running) {
    running = true;
    requestAnimationFrame(step);
  }
}

function step() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pieces = pieces.filter((p) => p.life > 0 && p.y < canvas.height + 80);
  for (const p of pieces) {
    p.vy += 0.28;
    p.vx *= 0.995;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.life -= 0.0035;
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    if (p.shape === 'rect') ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    else {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  if (pieces.length) requestAnimationFrame(step);
  else running = false;
}

export function shake(ms = 400) {
  document.body.classList.add('is-shaking');
  setTimeout(() => document.body.classList.remove('is-shaking'), ms);
}

export function flash(kind = 'good') {
  const el = document.createElement('div');
  el.className = `fx-flash fx-flash--${kind}`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 700);
}

/** A reaction emoji drifting up the screen — the "everyone is watching" glue. */
export function floatEmoji(emoji) {
  const el = document.createElement('div');
  el.className = 'fx-emoji';
  el.textContent = emoji;
  el.style.left = `${10 + Math.random() * 80}%`;
  el.style.setProperty('--drift', `${(Math.random() - 0.5) * 120}px`);
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

/* ------------------------------------------------------------------ audio kit */

let audio;
let muted = localStorage.getItem('tt.muted') === '1';

export const isMuted = () => muted;
export function toggleMute() {
  muted = !muted;
  localStorage.setItem('tt.muted', muted ? '1' : '0');
  return muted;
}

function ctxAudio() {
  if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
  if (audio.state === 'suspended') audio.resume();
  return audio;
}

function tone(freq, duration, { type = 'sine', gain = 0.08, delay = 0, slideTo } = {}) {
  if (muted) return;
  try {
    const ac = ctxAudio();
    const osc = ac.createOscillator();
    const vol = ac.createGain();
    const start = ac.currentTime + delay;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
    vol.gain.setValueAtTime(0.0001, start);
    vol.gain.exponentialRampToValueAtTime(gain, start + 0.02);
    vol.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(vol).connect(ac.destination);
    osc.start(start);
    osc.stop(start + duration + 0.05);
  } catch {
    /* audio is a nicety, never a requirement */
  }
}

export const sfx = {
  tap: () => tone(420, 0.07, { type: 'triangle', gain: 0.05 }),
  open: () => {
    tone(300, 0.12, { type: 'triangle' });
    tone(600, 0.18, { type: 'sine', delay: 0.06 });
  },
  correct: () => {
    tone(523, 0.12, { type: 'triangle' });
    tone(659, 0.12, { type: 'triangle', delay: 0.1 });
    tone(784, 0.25, { type: 'triangle', delay: 0.2 });
  },
  wrong: () => tone(200, 0.35, { type: 'sawtooth', gain: 0.06, slideTo: 90 }),
  tick: () => tone(880, 0.04, { type: 'square', gain: 0.03 }),
  buzz: () => tone(140, 0.5, { type: 'square', gain: 0.07, slideTo: 70 }),
  win: () => {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.35, { type: 'triangle', delay: i * 0.12 }));
  },
  steal: () => {
    tone(300, 0.1, { type: 'square', gain: 0.05 });
    tone(450, 0.1, { type: 'square', gain: 0.05, delay: 0.08 });
    tone(680, 0.2, { type: 'square', gain: 0.05, delay: 0.16 });
  },
};
