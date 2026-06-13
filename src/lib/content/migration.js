import legacyMap from "../../content/legacy-map.json";
import redirects from "../../content/chapter-redirects.json";
import supplementaryMap from "../../content/supplementary-map.json";

/** Book chapter ids → new supplementary ids for progress migration */
const REPURPOSED_CHAPTERS = supplementaryMap;

/** @type {Record<number, string>} */
export const LEGACY_LESSON_TO_CHAPTER = Object.fromEntries(
  Object.entries(legacyMap.lessonToChapter).map(([k, v]) => [Number(k), v])
);

/** @type {Record<number, string>} */
export const LEGACY_LESSON_TO_PART = Object.fromEntries(
  Object.entries(legacyMap.lessonToPart).map(([k, v]) => [Number(k), v])
);

/** @type {Record<string, string>} */
export const CHAPTER_REDIRECTS = redirects;

/** @param {number|string} legacyId */
export function legacyIdToChapterId(legacyId) {
  const n = Number(legacyId);
  return LEGACY_LESSON_TO_CHAPTER[n] || null;
}

/**
 * Normalize stored progress keys from legacy numeric ids to chapter ids.
 * @param {Record<string, unknown>} raw
 * @returns {Record<string, unknown>}
 */
export function migrateProgressKeys(raw) {
  if (!raw || typeof raw !== "object") return {};
  const out = { ...raw };

  for (const [key, value] of Object.entries(raw)) {
    const chapterId = legacyIdToChapterId(key);
    if (chapterId && !out[chapterId]) {
      out[chapterId] = value;
    }
  }

  for (const [oldId, newId] of Object.entries(CHAPTER_REDIRECTS)) {
    if (out[oldId] && !out[newId]) {
      out[newId] = out[oldId];
    }
  }

  for (const [oldId, newId] of Object.entries(REPURPOSED_CHAPTERS)) {
    if (out[oldId] && !out[newId]) {
      out[newId] = out[oldId];
    }
    delete out[oldId];
  }

  return out;
}

/** @param {string} chapterId @param {Record<string, unknown>} progress */
export function isChapterComplete(chapterId, progress) {
  if (progress[chapterId]) return true;

  for (const [oldId, newId] of Object.entries(CHAPTER_REDIRECTS)) {
    if (newId === chapterId && progress[oldId]) return true;
  }

  for (const [oldId, newId] of Object.entries(REPURPOSED_CHAPTERS)) {
    if (newId === chapterId && progress[oldId]) return true;
  }

  const legacy = Object.entries(LEGACY_LESSON_TO_CHAPTER).find(([, id]) => id === chapterId);
  if (legacy && progress[legacy[0]]) return true;

  return false;
}

/** @param {Record<string, unknown>} progress @returns {boolean} */
export function progressNeedsMigration(raw) {
  const migrated = migrateProgressKeys(raw);
  return JSON.stringify(migrated) !== JSON.stringify(raw);
}
