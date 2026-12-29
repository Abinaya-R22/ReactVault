// Zero-dependency Web Audio API + SpeechSynthesis Space Sound Engine

let audioCtx = null;
let isAudioMuted = false;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtx) {
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setAudioMuted(muted) {
  isAudioMuted = Boolean(muted);
  if (isAudioMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speechSynthesis errors
    }
  }
}

export function getAudioMuted() {
  return isAudioMuted;
}

export function stopAllSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speechSynthesis errors
    }
  }
}

export function speakCue(text, rate = 1.15, pitch = 1.05) {
  if (isAudioMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(String(text));
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = 0.75;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore speechSynthesis errors in restricted contexts
  }
}

export function playBeep(freq = 523.25, duration = 0.12, type = 'sine', volume = 0.1) {
  if (isAudioMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function createNoiseBuffer(ctx, durationSec) {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

const COUNTDOWN_STEPS = [
  { label: '1', freq: 523.25 },
  { label: '2', freq: 659.25 },
  { label: '3', freq: 783.99 },
  { label: 'Start!', freq: 1046.5 },
];

export function playCountdownBeep(stepIndex) {
  const step = COUNTDOWN_STEPS[stepIndex] || COUNTDOWN_STEPS[0];
  speakCue(step.label);

  if (isAudioMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = stepIndex === 3 ? 'triangle' : 'sine';
  osc.frequency.setValueAtTime(step.freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(stepIndex === 3 ? 0.16 : 0.12, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + (stepIndex === 3 ? 0.34 : 0.22));

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + (stepIndex === 3 ? 0.36 : 0.24));
}

export function playAirlockHiss() {
  if (isAudioMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const duration = 0.38;
  const source = ctx.createBufferSource();
  source.buffer = createNoiseBuffer(ctx, duration);

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.setValueAtTime(2.6, now);
  filter.frequency.setValueAtTime(2100, now);
  filter.frequency.exponentialRampToValueAtTime(680, now + duration);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.14, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  source.start(now);
  source.stop(now + duration);
}

export function playMoonJump() {
  if (isAudioMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(170, now);
  osc.frequency.exponentialRampToValueAtTime(510, now + 0.22);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.1, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.26);
}

export function playRocketBlast(durationSec = 1.35, boosted = false) {
  if (isAudioMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const dur = Math.max(0.6, durationSec);

  const noise = ctx.createBufferSource();
  noise.buffer = createNoiseBuffer(ctx, dur);

  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.setValueAtTime(boosted ? 420 : 280, now);
  lowpass.frequency.linearRampToValueAtTime(boosted ? 760 : 520, now + dur * 0.35);
  lowpass.frequency.exponentialRampToValueAtTime(140, now + dur);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.001, now);
  noiseGain.gain.exponentialRampToValueAtTime(boosted ? 0.22 : 0.16, now + 0.12);
  noiseGain.gain.setValueAtTime(boosted ? 0.18 : 0.13, now + dur * 0.65);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + dur);

  noise.connect(lowpass);
  lowpass.connect(noiseGain);
  noiseGain.connect(ctx.destination);

  // Sub-bass thruster rumble
  const sub = ctx.createOscillator();
  const subGain = ctx.createGain();
  sub.type = 'sawtooth';
  sub.frequency.setValueAtTime(boosted ? 68 : 54, now);
  sub.frequency.linearRampToValueAtTime(boosted ? 92 : 72, now + dur * 0.5);
  sub.frequency.exponentialRampToValueAtTime(42, now + dur);

  const subFilter = ctx.createBiquadFilter();
  subFilter.type = 'lowpass';
  subFilter.frequency.setValueAtTime(150, now);

  subGain.gain.setValueAtTime(0.001, now);
  subGain.gain.exponentialRampToValueAtTime(boosted ? 0.09 : 0.065, now + 0.1);
  subGain.gain.exponentialRampToValueAtTime(0.001, now + dur);

  sub.connect(subFilter);
  subFilter.connect(subGain);
  subGain.connect(ctx.destination);

  noise.start(now);
  noise.stop(now + dur);
  sub.start(now);
  sub.stop(now + dur);
}

export function playLandingThud() {
  if (isAudioMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(130, now);
  osc.frequency.exponentialRampToValueAtTime(34, now + 0.3);

  gain.gain.setValueAtTime(0.22, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.35);

  // Dust impact puff
  const dust = ctx.createBufferSource();
  dust.buffer = createNoiseBuffer(ctx, 0.22);
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(340, now);

  const dustGain = ctx.createGain();
  dustGain.gain.setValueAtTime(0.11, now);
  dustGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

  dust.connect(lp);
  lp.connect(dustGain);
  dustGain.connect(ctx.destination);

  dust.start(now);
  dust.stop(now + 0.22);
}

export function playPlanetChime(baseFreq = 523.25) {
  if (isAudioMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const ratios = [1, 1.25, 1.5, 2];

  ratios.forEach((ratio, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(baseFreq * ratio, now);

    const startOffset = idx * 0.035;
    gain.gain.setValueAtTime(0.0001, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(0.055 / (idx * 0.35 + 1), now + startOffset + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + 0.72);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + startOffset);
    osc.stop(now + startOffset + 0.75);
  });
}

export function playWarpWhoosh() {
  if (isAudioMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const duration = 0.42;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.exponentialRampToValueAtTime(740, now + duration * 0.45);
  osc.frequency.exponentialRampToValueAtTime(190, now + duration);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.085, now + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration);
}
