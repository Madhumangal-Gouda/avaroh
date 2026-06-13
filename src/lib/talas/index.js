import presetsData from "../../content/talas/presets.json";

export const TALA_PRESETS = presetsData.presets;

/** @param {string} id */
export function getTalaPreset(id) {
  return TALA_PRESETS.find((p) => p.id === id) || null;
}

/** @param {string} chapterId */
export function getTalaByChapter(chapterId) {
  return TALA_PRESETS.find((p) => p.chapterId === chapterId) || null;
}

export const TALA_IDS = TALA_PRESETS.map((p) => p.id);

export const TALA_GENRES = [...new Set(TALA_PRESETS.map((p) => p.genre.split(",")[0].trim()))].sort();

/** Recommended tala for daily riyaz by experience */
export const RIYAZ_TALA_ROTATION = ["teentaal", "keherwa", "ektaal", "dadra", "rupak", "jhaptal"];

/** @param {number} [dayOfYear] */
export function getRiyazTalaId(dayOfYear = new Date().getDay()) {
  return RIYAZ_TALA_ROTATION[dayOfYear % RIYAZ_TALA_ROTATION.length];
}
