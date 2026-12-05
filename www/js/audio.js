/* -----------------------------------------------------------
 * میمون بازیگوش - موتور صدا
 * افکت‌ها و موسیقی کاملاً با Web Audio API تولید می‌شوند (بدون فایل)
 * گفتار با موتور TTS دستگاه (fa-IR در صورت وجود)
 * ----------------------------------------------------------- */

import { settings } from './storage.js';

let ctx = null;
let musicTimer = null;
let musicStarted = false;

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

/** یک نت با پوشش گین */
function tone(freq, dur = 0.18, { type = 'sine', gain = 0.18, when = 0, slide = 0 } = {}) {
  const c = ensureCtx();
  if (!c) return;
  const t0 = c.currentTime + when;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

/** نویز کوتاه (برای پاپ و جرقه) */
function noise(dur = 0.12, { gain = 0.12, when = 0, freq = 2000 } = {}) {
  const c = ensureCtx();
  if (!c) return;
  const t0 = c.currentTime + when;
  const len = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = c.createBufferSource();
  src.buffer = buf;
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = freq;
  bp.Q.value = 1.2;
  const g = c.createGain();
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(bp).connect(g).connect(c.destination);
  src.start(t0);
}

export const sfx = {
  unlock() { ensureCtx(); },

  click() { tone(880, 0.07, { type: 'triangle', gain: 0.12 }); },

  pop() { noise(0.09, { freq: 1400, gain: 0.16 }); tone(660, 0.1, { type: 'sine', gain: 0.1, slide: 300 }); },

  correct() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
      tone(f, 0.16, { type: 'triangle', gain: 0.16, when: i * 0.09 }));
  },

  wrong() {
    tone(311, 0.22, { type: 'triangle', gain: 0.12 });
    tone(233, 0.3, { type: 'triangle', gain: 0.12, when: 0.18 });
  },

  flip() { noise(0.06, { freq: 3000, gain: 0.08 }); tone(500, 0.05, { type: 'sine', gain: 0.06, slide: 200 }); },

  sparkle() {
    [1567, 2093, 2637].forEach((f, i) => tone(f, 0.12, { type: 'sine', gain: 0.08, when: i * 0.06 }));
  },

  fanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5];
    notes.forEach((f, i) => tone(f, 0.22, { type: 'triangle', gain: 0.17, when: i * 0.16 }));
    [261.6, 329.6, 392, 523.25].forEach((f, i) =>
      tone(f, 0.4, { type: 'sine', gain: 0.07, when: i * 0.32 }));
    noise(0.5, { freq: 5000, gain: 0.05, when: 0.2 });
  },

  open() { tone(300, 0.25, { type: 'sine', gain: 0.12, slide: 200 }); noise(0.2, { freq: 900, gain: 0.08 }); },

  swoosh() { noise(0.25, { freq: 1200, gain: 0.09 }); },
};

/* ---------------- موسیقی پس‌زمینه ---------------- */
/* ملودی شاد پنتاتونیک، آرام و تکرارشونده (اورجینال) */

const MELODY = [
  // [فرکانس نسبی روی C، مدت (بر حسب ضرب)]
  [392, 1], [440, 1], [523.25, 1], [440, 1],
  [523.25, 1], [587.33, 1], [659.25, 2], [0, 1],
  [523.25, 1], [440, 1], [392, 1], [440, 1],
  [392, 1], [329.63, 1], [440, 2], [0, 1],
  [523.25, 1], [587.33, 1], [659.25, 1], [783.99, 1],
  [659.25, 1], [587.33, 1], [523.25, 2], [0, 1],
  [440, 1], [523.25, 1], [440, 1], [392, 1],
  [329.63, 2], [392, 2], [0, 2],
];

function playMelody() {
  const beat = 0.42;
  let t = 0;
  for (const [freq, beats] of MELODY) {
    if (freq > 0) {
      tone(freq, beats * beat * 0.9, { type: 'sine', gain: 0.05, when: t });
      tone(freq / 2, beats * beat, { type: 'sine', gain: 0.02, when: t });
    }
    t += beats * beat;
  }
  return t; // مدت کل
}

export const music = {
  start() {
    if (musicStarted || !settings().music) return;
    const c = ensureCtx();
    if (!c) return;
    musicStarted = true;
    const loop = () => {
      if (!settings().music) { musicStarted = false; return; }
      const dur = playMelody();
      musicTimer = setTimeout(loop, dur * 1000 + 1200);
    };
    loop();
  },
  stop() {
    musicStarted = false;
    if (musicTimer) clearTimeout(musicTimer);
    musicTimer = null;
  },
};

/* ---------------- گفتار فارسی ---------------- */

let faVoice = null;

function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  const voices = speechSynthesis.getVoices();
  faVoice = voices.find(v => v.lang?.toLowerCase().startsWith('fa'))
        || voices.find(v => v.lang?.toLowerCase().startsWith('ar'))
        || null;
}
if ('speechSynthesis' in window) {
  loadVoices();
  speechSynthesis.onvoiceschanged = loadVoices;
}

/**
 * خواندن متن فارسی؛ اگر صدا نبود بی‌صدا رد می‌شود (بازی وابستگی ندارد)
 */
export function speak(text, { rate = 0.95, pitch = 1.15 } = {}) {
  if (!settings().speech) return;
  if (!('speechSynthesis' in window)) return;
  if (!faVoice) loadVoices();
  // اگر موتور گفتار فارسی نیست، خواندن را انجام نمی‌دهیم تا صدای نامفهوم پخش نشود
  if (!faVoice || !(faVoice.lang || '').toLowerCase().startsWith('fa')) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'fa-IR';
    u.voice = faVoice;
    u.rate = rate;
    u.pitch = pitch;
    speechSynthesis.speak(u);
  } catch { /* بی‌اهمیت */ }
}

export function stopSpeech() {
  if ('speechSynthesis' in window) { try { speechSynthesis.cancel(); } catch {} }
}
