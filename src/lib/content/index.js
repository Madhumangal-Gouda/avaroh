import partsData from "../../content/parts/parts.json";
import { CHAPTER_MODULES } from "./chapters.js";
import { DEV_UNLOCK_ALL } from "../dev.js";
import {
  LEGACY_LESSON_TO_CHAPTER,
  LEGACY_LESSON_TO_PART,
  migrateProgressKeys,
  isChapterComplete,
} from "./migration.js";

export const PARTS = partsData;

/** @type {import('./types').Chapter[]} */
export const ALL_CHAPTERS = CHAPTER_MODULES.sort((a, b) => {
  const pa = PARTS.find((p) => p.id === a.partId)?.number ?? 99;
  const pb = PARTS.find((p) => p.id === b.partId)?.number ?? 99;
  if (pa !== pb) return pa - pb;
  return (a.number ?? 0) - (b.number ?? 0);
});

/** @param {string} partId */
export function getChaptersByPart(partId) {
  return ALL_CHAPTERS.filter((ch) => ch.partId === partId);
}

/** @param {string} chapterId */
export function getChapterById(chapterId) {
  return ALL_CHAPTERS.find((ch) => ch.id === chapterId) || null;
}

/** Flatten sections into legacy single content string. */
export function getChapterContent(chapter) {
  return chapter.sections.map((s) => s.content).join("\n\n");
}

/** Legacy-compatible lesson shape for gradual UI migration. */
export function chapterToLegacyLesson(chapter) {
  const part = PARTS.find((p) => p.id === chapter.partId);
  return {
    id: chapter.id,
    legacyId: chapter.legacyLessonId ?? null,
    level: part?.number ?? 1,
    partId: chapter.partId,
    title: chapter.title,
    duration: chapter.duration,
    icon: chapter.icon,
    content: getChapterContent(chapter),
    sections: chapter.sections,
    quiz: chapter.quiz,
    type: chapter.type,
    tags: chapter.tags,
    ragaMeta: chapter.ragaMeta,
    listening: chapter.listening,
  };
}

export const ALL_LESSONS = ALL_CHAPTERS.map(chapterToLegacyLesson);

/** @deprecated Use PARTS — kept for imports during transition */
export const LEVELS = PARTS.map((p) => ({
  id: p.number,
  partId: p.id,
  name: p.name,
  subtitle: p.subtitle,
  color: p.color,
  icon: p.icon,
  desc: p.desc,
}));

export function partProgress(partId, progress) {
  const chapters = getChaptersByPart(partId);
  if (chapters.length === 0) return { done: 0, total: 0, pct: 0 };
  const done = chapters.filter((ch) => isChapterComplete(ch.id, progress)).length;
  return { done, total: chapters.length, pct: Math.round((done / chapters.length) * 100) };
}

export function isPartUnlocked(partNumber, progress) {
  if (DEV_UNLOCK_ALL) return true;
  if (partNumber <= 1) return true;
  let n = partNumber - 1;
  while (n >= 1) {
    const part = PARTS.find((p) => p.number === n);
    if (!part) return true;
    const chapters = getChaptersByPart(part.id);
    if (chapters.length > 0) {
      return partProgress(part.id, progress).pct >= 60;
    }
    n -= 1;
  }
  return true;
}

export {
  LEGACY_LESSON_TO_CHAPTER,
  LEGACY_LESSON_TO_PART,
  migrateProgressKeys,
  isChapterComplete,
};
