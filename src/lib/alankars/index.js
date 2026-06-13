import basicData from "../../content/alankars/basic.json";
import intermediateData from "../../content/alankars/intermediate.json";
import advancedData from "../../content/alankars/advanced.json";
import manifest from "../../content/alankars/manifest.json";

/** @typedef {{ id: string, name: string, type: string, difficulty: number, thaat: string, raga?: string, notation: string, swaras: string[] }} Alankar */

/** @type {Alankar[]} */
export const ALL_ALANKARS = [
  ...basicData.patterns,
  ...intermediateData.patterns,
  ...advancedData.patterns,
];

/** @deprecated use ALL_ALANKARS */
export const BASIC_ALANKARS = ALL_ALANKARS;

export const ALANKAR_MANIFEST = manifest;

export const ALANKAR_THAATS = [...new Set(ALL_ALANKARS.map((a) => a.thaat))].sort();

export const ALANKAR_RAGAS = [...new Set(ALL_ALANKARS.filter((a) => a.raga).map((a) => a.raga))].sort();

export const ALANKAR_TYPES = [...new Set(ALL_ALANKARS.map((a) => a.type))].sort();

/** Full swara notation → semitones from madhya Sa (one octave). */
export const SWARA_SEMITONES = {
  S: 0,
  R: 2,
  r: 1,
  G: 4,
  g: 3,
  M: 5,
  "M'": 6,
  P: 7,
  D: 9,
  d: 8,
  N: 11,
  n: 10,
  Ṡ: 12,
};

/** @typedef {'aroh' | 'avaroh' | 'both'} AlankarDirection */

const directionCache = new Map();

/**
 * Classify pattern as ascending (aroh), descending (avaroh), or mixed (both).
 * @param {{ name?: string, type?: string, swaras: string[], direction?: string }} pattern
 * @returns {AlankarDirection}
 */
export function getAlankarDirection(pattern) {
  if (pattern.direction === "aroh" || pattern.direction === "avaroh" || pattern.direction === "both") {
    return pattern.direction;
  }
  if (directionCache.has(pattern.id)) return directionCache.get(pattern.id);

  const name = (pattern.name || "").toLowerCase();
  if (name.includes("avaroha") || name.includes("descent") || name.includes("taar sa descent")) {
    directionCache.set(pattern.id, "avaroh");
    return "avaroh";
  }
  if (name.includes("round trip") || name.includes("aroha + avaroha")) {
    directionCache.set(pattern.id, "both");
    return "both";
  }
  if (
    name.includes("aroha")
    || name.includes("ascent")
    || name.includes("climb")
    || name.includes("sprint")
  ) {
    directionCache.set(pattern.id, "aroh");
    return "aroh";
  }

  const semis = pattern.swaras
    .map((s) => SWARA_SEMITONES[s])
    .filter((n) => n !== undefined);

  if (semis.length < 2) {
    directionCache.set(pattern.id, "both");
    return "both";
  }

  let up = 0;
  let down = 0;
  for (let i = 1; i < semis.length; i++) {
    if (semis[i] > semis[i - 1]) up += 1;
    else if (semis[i] < semis[i - 1]) down += 1;
  }

  let dir = "both";
  if (up > 0 && down === 0) dir = "aroh";
  else if (down > 0 && up === 0) dir = "avaroh";
  else if (up > 0 && down > 0) dir = "both";
  else if (pattern.type === "linear" && semis[0] < semis[semis.length - 1]) dir = "aroh";
  else if (pattern.type === "linear" && semis[0] > semis[semis.length - 1]) dir = "avaroh";

  directionCache.set(pattern.id, dir);
  return dir;
}

/** @param {{ difficulty?: number, type?: string, thaat?: string, raga?: string, direction?: AlankarDirection }} [filter] */
export function getAlankars(filter = {}) {
  return ALL_ALANKARS.filter((a) => {
    if (filter.difficulty && a.difficulty !== filter.difficulty) return false;
    if (filter.type && a.type !== filter.type) return false;
    if (filter.thaat && a.thaat !== filter.thaat) return false;
    if (filter.raga && a.raga !== filter.raga) return false;
    if (filter.direction && getAlankarDirection(a) !== filter.direction) return false;
    return true;
  });
}

export function getAlankarById(id) {
  return ALL_ALANKARS.find((a) => a.id === id) || null;
}

export function swaraToIdealFreq(short, saHz) {
  const semi = SWARA_SEMITONES[short];
  if (semi === undefined) return saHz;
  return saHz * 2 ** (semi / 12);
}

export function matchSwaraShort(detectedName, expectedShort) {
  const map = {
    Sa: "S",
    Re: "R",
    "Komal Re": "r",
    Ga: "G",
    "Komal Ga": "g",
    Ma: "M",
    "Tivra Ma": "M'",
    Pa: "P",
    Dha: "D",
    "Komal Dha": "d",
    Ni: "N",
    "Komal Ni": "n",
  };
  const detected = map[detectedName] || detectedName;
  if (detected === expectedShort) return true;
  if (expectedShort === "Ṡ" && (detected === "S" || detectedName === "Sa")) return true;
  if (expectedShort === "S" && detected === "Ṡ") return false;
  return false;
}
