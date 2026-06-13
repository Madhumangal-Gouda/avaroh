import paltaData from "../../content/palte/basic.json";
import { SWARA_SEMITONES, swaraToIdealFreq, matchSwaraShort } from "../alankars/index.js";

/** @typedef {{ id: string, name: string, type: string, difficulty: number, thaat: string, raga: string | null, notation: string, cells: string[], swaras: string[] }} Palta */

export { SWARA_SEMITONES, swaraToIdealFreq, matchSwaraShort };

/** @type {Palta[]} */
export const BASIC_PALTE = paltaData.patterns;

export const PALTA_THAATS = [...new Set(BASIC_PALTE.map((p) => p.thaat))].sort();

/** @param {{ difficulty?: number, thaat?: string, raga?: string }} [filter] */
export function getPalte(filter = {}) {
  return BASIC_PALTE.filter((p) => {
    if (filter.difficulty && p.difficulty !== filter.difficulty) return false;
    if (filter.thaat && p.thaat !== filter.thaat) return false;
    if (filter.raga && p.raga !== filter.raga) return false;
    return true;
  });
}

export function getPaltaById(id) {
  return BASIC_PALTE.find((p) => p.id === id) || null;
}

/** Map palta notation char to semitone — extends alankar map for komal/tivra. */
const EXTENDED_SEMITONES = {
  ...SWARA_SEMITONES,
  r: 1,
  g: 3,
  d: 8,
  n: 10,
  "M'": 6,
};

export function paltaSwaraToIdealFreq(short, saHz) {
  const semi = EXTENDED_SEMITONES[short];
  if (semi === undefined) return saHz;
  return saHz * 2 ** (semi / 12);
}
