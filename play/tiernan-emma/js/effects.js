let muted = false;
let audioCtx = null;

function getCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}

function tone(freq, duration, type = 'sine', volume = 0.08) {
  if (muted) return;
  const ctx = getCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.value = volume;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.stop(ctx.currentTime + duration);
}

export function playCorrect() {
  tone(523, 0.12);
  setTimeout(() => tone(659, 0.15), 80);
}

export function playIncorrect() {
  tone(220, 0.25, 'triangle', 0.06);
}

export function playLevelUp() {
  [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.2), i * 100));
}

export function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function celebrate(streak = 1, hasConfetti = true) {
  if (reducedMotion() || !hasConfetti || typeof confetti !== 'function') return;
  const count = Math.min(50 + streak * 10, 200);
  confetti({ particleCount: count, spread: 70, origin: { y: 0.6 } });
  if (streak >= 5) confetti({ particleCount: 100, spread: 100, origin: { y: 0.5 } });
}

export function megaCelebrate() {
  if (reducedMotion() || typeof confetti !== 'function') return;
  confetti({ particleCount: 300, spread: 160, origin: { y: 0.4 } });
}

export function sparkleElement(el) {
  if (reducedMotion() || !el) return;
  el.classList.add('sparkle');
  setTimeout(() => el.classList.remove('sparkle'), 600);
}
