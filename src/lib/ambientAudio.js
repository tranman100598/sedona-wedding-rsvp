/**
 * Soft, romantic pentatonic harp/chime Web Audio ambient soundtrack.
 * Blends warm Vietnamese/Taiwanese pentatonic intervals with gentle desert acoustic chimes.
 * Zero external audio files required; strictly user-initiated and toggleable anytime.
 */

let ctx = null;
let masterGain = null;
let loopTimer = null;
let playing = false;
let stepIdx = 0;

// Warm F-major pentatonic arpeggio notes (gentle, serene, never loud)
const NOTES = [
  261.63, // C4
  293.66, // D4
  349.23, // F4
  392.0,  // G4
  440.0,  // A4
  523.25, // C5
  440.0,  // A4
  392.0,  // G4
  349.23, // F4
  587.33, // D5
  523.25, // C5
  440.0,  // A4
];

function ensureContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) {
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.085;
    masterGain.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function pluckNote(freq, duration = 2.6, gainScale = 1) {
  const c = ensureContext();
  if (!c || !masterGain) return;
  const now = c.currentTime;

  const osc = c.createOscillator();
  const sub = c.createOscillator();
  const filter = c.createBiquadFilter();
  const env = c.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, now);

  sub.type = 'sine';
  sub.frequency.setValueAtTime(freq * 2, now);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1400, now);
  filter.frequency.exponentialRampToValueAtTime(420, now + duration);

  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(0.32 * gainScale, now + 0.04);
  env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(filter);
  sub.connect(filter);
  filter.connect(env);
  env.connect(masterGain);

  osc.start(now);
  sub.start(now);
  osc.stop(now + duration + 0.05);
  sub.stop(now + duration + 0.05);
}

/** Plays a soft celebratory 3-note chime when tapping the wax seal */
export function playSealChime() {
  pluckNote(349.23, 2.2, 0.9);
  setTimeout(() => pluckNote(440.0, 2.4, 0.85), 140);
  setTimeout(() => pluckNote(523.25, 3.0, 1.0), 290);
}

export function startAmbientMelody() {
  if (playing) return true;
  const c = ensureContext();
  if (!c) return false;
  playing = true;

  const tick = () => {
    if (!playing) return;
    const freq = NOTES[stepIdx % NOTES.length];
    pluckNote(freq, 2.8, 0.72);
    // Gentle warm bass root every 4 notes
    if (stepIdx % 4 === 0) {
      pluckNote(freq / 2, 3.6, 0.45);
    }
    stepIdx += 1;
    loopTimer = setTimeout(tick, 1150);
  };

  tick();
  return true;
}

export function stopAmbientMelody() {
  playing = false;
  if (loopTimer) {
    clearTimeout(loopTimer);
    loopTimer = null;
  }
}

export function isAmbientPlaying() {
  return playing;
}
