import { loadJSON, saveJSON } from "../storage.js";

const SCORE_KEY = "sg_ear_training";

export const EAR_LEVELS = [
  {
    id: 1,
    name: "Sa – Pa",
    desc: "5 shuddha swaras — foundation of shruti discrimination",
    semitones: [0, 2, 4, 5, 7],
  },
  {
    id: 2,
    name: "Full saptak",
    desc: "All 7 shuddha swaras + taar Sa",
    semitones: [0, 2, 4, 5, 7, 9, 11, 12],
  },
  {
    id: 3,
    name: "Raga hints",
    desc: "Pakad phrases and time theory — no audio required",
    semitones: null,
  },
];

const SEMI_TO_NAME = {
  0: "Sa",
  2: "Re",
  4: "Ga",
  5: "Ma",
  7: "Pa",
  9: "Dha",
  11: "Ni",
  12: "Taar Sa",
};

/** @typedef {{ id: string, type: 'swara'|'raga', prompt: string, options: string[], correct: number, semitones?: number[] }} EarQuestion */

/** @type {EarQuestion[]} */
export const RAGA_QUESTIONS = [
  {
    id: "r1",
    type: "raga",
    prompt: "Evening raga · tivra Ma · phrase N R G M' D N Ṡ",
    options: ["Yaman", "Bhairav", "Bhairavi", "Bhopali"],
    correct: 0,
  },
  {
    id: "r2",
    type: "raga",
    prompt: "Dawn raga · komal Re & Dha · andolan on komal swaras",
    options: ["Bhairav", "Yaman", "Kafi", "Des"],
    correct: 0,
  },
  {
    id: "r3",
    type: "raga",
    prompt: "All komal except Ma & Pa · concert farewell raga",
    options: ["Bhairavi", "Yaman", "Sarang", "Marwa"],
    correct: 0,
  },
  {
    id: "r4",
    type: "raga",
    prompt: "Pentatonic ascent · komal Ga · afternoon longing",
    options: ["Bhimpalasi", "Yaman", "Bilawal", "Bhairav"],
    correct: 0,
  },
  {
    id: "r5",
    type: "raga",
    prompt: "Monsoon association · komal ni in descent · light and joyful",
    options: ["Desh", "Darbari", "Todi", "Puriya"],
    correct: 0,
  },
  {
    id: "r6",
    type: "raga",
    prompt: "All shuddha swaras · daytime · Bhatkhande Bilawal thaat archetype",
    options: ["Bilawal / Alhaiya", "Bhairavi", "Kalyan", "Poorvi"],
    correct: 0,
  },
];

/** @param {number} levelId */
export function generateSwaraQuestion(levelId) {
  const level = EAR_LEVELS.find((l) => l.id === levelId);
  if (!level?.semitones) return null;
  const pool = level.semitones;
  const targetSemi = pool[Math.floor(Math.random() * pool.length)];
  const targetName = SEMI_TO_NAME[targetSemi];
  const optionSet = new Set([targetName]);
  while (optionSet.size < 4) {
    const semi = pool[Math.floor(Math.random() * pool.length)];
    optionSet.add(SEMI_TO_NAME[semi]);
  }
  const options = [...optionSet].sort(() => Math.random() - 0.5);
  return {
    id: `s-${targetSemi}-${Date.now()}`,
    type: "swara",
    prompt: "Listen — which swara was played?",
    options,
    correct: options.indexOf(targetName),
    semitones: [targetSemi],
  };
}

/** @param {number} levelId */
export function generateQuestion(levelId) {
  if (levelId === 3) {
    const q = RAGA_QUESTIONS[Math.floor(Math.random() * RAGA_QUESTIONS.length)];
    const correctAnswer = q.options[q.correct];
    const options = [...q.options].sort(() => Math.random() - 0.5);
    return { ...q, options, correct: options.indexOf(correctAnswer) };
  }
  return generateSwaraQuestion(levelId);
}

/** Play sine tone at semitones from Sa. */
export function playSwara(semi, saHz, durationSec = 0.85) {
  if (typeof window === "undefined") return;
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = saHz * 2 ** (semi / 12);
  gain.gain.setValueAtTime(0.25, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSec);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + durationSec + 0.05);
  setTimeout(() => ctx.close(), (durationSec + 0.2) * 1000);
}

/** @param {number[]} semitones @param {number} saHz */
export function playSequence(semitones, saHz, gapSec = 0.5) {
  semitones.forEach((semi, i) => {
    setTimeout(() => playSwara(semi, saHz, 0.6), i * gapSec * 1000);
  });
}

export function loadEarScores() {
  return loadJSON(SCORE_KEY, {
    levels: {
      1: { correct: 0, total: 0, streak: 0, bestStreak: 0 },
      2: { correct: 0, total: 0, streak: 0, bestStreak: 0 },
      3: { correct: 0, total: 0, streak: 0, bestStreak: 0 },
    },
    lastPlayed: null,
  });
}

/** @param {number} levelId @param {boolean} wasCorrect */
export function recordEarAnswer(levelId, wasCorrect) {
  const data = loadEarScores();
  const lv = data.levels[levelId] || { correct: 0, total: 0, streak: 0, bestStreak: 0 };
  lv.total += 1;
  if (wasCorrect) {
    lv.correct += 1;
    lv.streak += 1;
    lv.bestStreak = Math.max(lv.bestStreak, lv.streak);
  } else {
    lv.streak = 0;
  }
  data.levels[levelId] = lv;
  data.lastPlayed = new Date().toISOString();
  saveJSON(SCORE_KEY, data);
  return data;
}

export function getLevelAccuracy(levelId) {
  const lv = loadEarScores().levels[levelId];
  if (!lv?.total) return 0;
  return Math.round((lv.correct / lv.total) * 100);
}
