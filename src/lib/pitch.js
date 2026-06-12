export const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

export const SWARAS = [
  { name: "Sa", short: "S" },
  { name: "Komal Re", short: "r" },
  { name: "Re", short: "R" },
  { name: "Komal Ga", short: "g" },
  { name: "Ga", short: "G" },
  { name: "Ma", short: "M" },
  { name: "Tivra Ma", short: "M'" },
  { name: "Pa", short: "P" },
  { name: "Komal Dha", short: "d" },
  { name: "Dha", short: "D" },
  { name: "Komal Ni", short: "n" },
  { name: "Ni", short: "N" },
];

export const SA_PITCH_OPTIONS = [
  { label: "C (130 Hz) — Male low", hz: 130 },
  { label: "C# (138 Hz)", hz: 138 },
  { label: "D (147 Hz) — Male typical", hz: 147 },
  { label: "D# (156 Hz)", hz: 156 },
  { label: "E (165 Hz)", hz: 165 },
  { label: "F (175 Hz)", hz: 175 },
  { label: "G (196 Hz) — Female low", hz: 196 },
  { label: "G# (208 Hz)", hz: 208 },
  { label: "A (220 Hz) — Female typical", hz: 220 },
  { label: "A# (233 Hz)", hz: 233 },
  { label: "B (247 Hz)", hz: 247 },
];

export const TARGET_NOTES = SWARAS.map((s, i) => {
  const western = NOTE_NAMES[i % 12];
  return { label: `${s.name} (${western})`, semitones: i, swar: s.name };
});

/** McLeod Normalized Square Difference Function — more stable than basic autocorrelate */
export function detectPitch(buf, sampleRate) {
  const SIZE = buf.length;
  let rms = 0;
  for (let i = 0; i < SIZE; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / SIZE);
  if (rms < 0.01) return { freq: -1, clarity: 0 };

  const minPeriod = Math.floor(sampleRate / 1200);
  const maxPeriod = Math.floor(sampleRate / 70);
  const tauMax = Math.min(maxPeriod, Math.floor(SIZE / 2));

  const nsdf = new Float32Array(tauMax);
  for (let tau = minPeriod; tau < tauMax; tau++) {
    let acf = 0;
    let m0 = 0;
    let mTau = 0;
    for (let i = 0; i < SIZE - tau; i++) {
      acf += buf[i] * buf[i + tau];
      m0 += buf[i] * buf[i];
      mTau += buf[i + tau] * buf[i + tau];
    }
    nsdf[tau] = (2 * acf) / (m0 + mTau + 1e-9);
  }

  let peakTau = -1;
  let peakVal = 0;
  for (let tau = minPeriod + 1; tau < tauMax - 1; tau++) {
    if (nsdf[tau] > nsdf[tau - 1] && nsdf[tau] >= nsdf[tau + 1] && nsdf[tau] > 0.3) {
      if (nsdf[tau] > peakVal) {
        peakVal = nsdf[tau];
        peakTau = tau;
      }
    }
  }

  if (peakTau < 0) return { freq: -1, clarity: 0 };

  // Parabolic interpolation for finer resolution
  const y0 = nsdf[peakTau - 1];
  const y1 = nsdf[peakTau];
  const y2 = nsdf[peakTau + 1];
  const shift = (y0 - y2) / (2 * (y0 - 2 * y1 + y2) + 1e-9);
  const refinedTau = peakTau + shift;

  return { freq: sampleRate / refinedTau, clarity: peakVal };
}

/** Map frequency to swara relative to user's Sa (Indian classical way) */
export function freqToSwara(freq, saHz) {
  if (!freq || freq < 70 || freq > 1400 || !saHz) return null;

  const semitonesFromSa = 12 * Math.log2(freq / saHz);
  const octave = Math.floor(semitonesFromSa / 12);
  let inOctave = semitonesFromSa - octave * 12;
  if (inOctave < 0) inOctave += 12;

  const nearest = Math.round(inOctave);
  const centsOffSwara = Math.round((inOctave - nearest) * 100);
  const swarIndex = ((nearest % 12) + 12) % 12;
  const swar = SWARAS[swarIndex].name;

  const idealFreq = saHz * Math.pow(2, (octave * 12 + nearest) / 12);
  const saptak = octave < 0 ? "Mandra" : octave === 0 ? "Madhya" : "Taar";

  return {
    swar,
    freq: Math.round(freq),
    idealFreq: Math.round(idealFreq),
    centsOffSwara,
    octave,
    saptak,
    semitone: nearest,
  };
}

export function getTargetInfo(targetIndex, saHz) {
  const t = TARGET_NOTES[targetIndex] || TARGET_NOTES[0];
  const idealFreq = saHz * Math.pow(2, t.semitones / 12);
  return { ...t, idealFreq };
}

/** Cents deviation from a specific target frequency */
export function centsFromTarget(freq, targetFreq) {
  if (!freq || !targetFreq) return 0;
  return Math.round(1200 * Math.log2(freq / targetFreq));
}

export function smoothFreq(history, newFreq, clarity) {
  if (newFreq <= 0 || clarity < 0.35) return history;
  const next = [...history, newFreq].slice(-7);
  const sorted = [...next].sort((a, b) => a - b);
  return sorted;
}

export function medianFreq(sorted) {
  if (!sorted.length) return -1;
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

export function pitchFeedback(cents, targetSwar) {
  const abs = Math.abs(cents);
  if (abs <= 8) {
    return {
      title: `✅ Perfect ${targetSwar}!`,
      tip: "Shruti shuddhi achieved. Hold the note and feel resonance with tanpura.",
    };
  }
  if (abs <= 20) {
    const dir = cents > 0 ? "slightly sharp (ati tivra)" : "slightly flat (ati komal)";
    return {
      title: `⚠️ ${dir} — ${abs} cents off target`,
      tip:
        cents > 0
          ? "Relax jaw and throat. Let the note settle downward onto the tanpura Sa."
          : "Firmer diaphragm support. Imagine the note rising gently from your chest.",
    };
  }
  const dir = cents > 0 ? "too high (sharp)" : "too low (flat)";
  return {
    title: `❌ ${abs} cents ${dir} for ${targetSwar}`,
    tip: "Return to Sa, match tanpura drone, then glide (meend) slowly to the target note.",
  };
}
