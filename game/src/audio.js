// Procedural Web Audio woodshop & brass foley for DOVETAIL. Zero external audio assets.

let ctx = null;
let muted = false;

function ensureContext() {
  if (muted) return null;
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

export function isMuted() {
  return muted;
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

function tone(freq, duration, type, peakGain, startOffset = 0, endFreq = null) {
  const c = ensureContext();
  if (!c) return;
  const now = c.currentTime + startOffset;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== null) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peakGain, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

// Warm maple key tap.
export function playKey() {
  tone(340, 0.045, 'triangle', 0.08, 0, 190);
}

// Crisp wooden joinery lock + rising brass harmonic scaled by overlap depth.
export function playSnap(depth = 1) {
  const base = depth >= 3 ? 523.25 : depth === 2 ? 440 : 349.23;
  tone(220, 0.06, 'triangle', 0.12, 0, 140);
  tone(base, 0.18, 'sine', 0.11, 0.02, base * 1.01);
  if (depth >= 2) {
    tone(base * 1.25, 0.22, 'triangle', 0.09, 0.07);
  }
  if (depth >= 3) {
    tone(base * 1.5, 0.28, 'sine', 0.1, 0.12);
  }
}

// Bridge completion warm marimba + brass chord.
export function playLockBridge() {
  const notes = [392.0, 493.88, 587.33, 783.99];
  notes.forEach((freq, i) => {
    tone(freq, 0.36, i === notes.length - 1 ? 'sine' : 'triangle', 0.1, i * 0.075);
  });
}

// Soft downward wood tap for undo/backspace.
export function playUndo() {
  tone(260, 0.07, 'triangle', 0.07, 0, 160);
}

// Crisp brass click when snapping a tail-joint preset tab.
export function playSelectTail() {
  tone(460, 0.055, 'sine', 0.075, 0, 520);
}

// Warm two-note marimba nudge when revealing a hint.
export function playHint() {
  tone(440, 0.11, 'triangle', 0.07, 0);
  tone(554.37, 0.15, 'sine', 0.065, 0.08);
}

// Gentle muffled knock on invalid submit.
export function playReject() {
  tone(155, 0.11, 'sawtooth', 0.055, 0, 110);
}
