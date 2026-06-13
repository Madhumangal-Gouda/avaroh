/**
 * Re-export shim — content lives in src/content/ and src/lib/content/.
 * @deprecated Import from @/lib/content directly for new code.
 */
export {
  PARTS,
  LEVELS,
  ALL_CHAPTERS,
  ALL_LESSONS,
  getChaptersByPart,
  getChapterById,
  chapterToLegacyLesson,
  getChapterContent,
  partProgress,
  isPartUnlocked,
  migrateProgressKeys,
  isChapterComplete,
  LEGACY_LESSON_TO_CHAPTER,
  LEGACY_LESSON_TO_PART,
} from "./content/index.js";
