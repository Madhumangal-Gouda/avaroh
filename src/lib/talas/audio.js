/** Short percussive tick for tala beats — no external audio files. */

let ctx = null;

function getCtx() {
  if (typeof window === "undefined") return null;
  if (!ctx) ctx = new AudioContext();
  return ctx;
}

/** @param {"clap"|"khali"|"count"} type @param {number} [volume] */
export function playBeatTick(type, volume = 0.4) {
  const audioCtx = getCtx();
  if (!audioCtx) return;
  if (audioCtx.state === "suspended") audioCtx.resume();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  const freqs = { clap: 180, khali: 120, count: 150 };
  osc.frequency.value = freqs[type] || 150;
  osc.type = type === "khali" ? "sine" : "triangle";

  const now = audioCtx.currentTime;
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

  osc.start(now);
  osc.stop(now + 0.15);
}

/** @param {string} bol */
export function speakBol(bol) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(bol);
  u.rate = 1.4;
  u.volume = 0.6;
  u.pitch = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}
