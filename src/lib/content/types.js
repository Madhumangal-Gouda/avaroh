/** @typedef {{ id: string; title: string; content: string }} ChapterSection */

/**
 * @typedef {Object} Chapter
 * @property {string} id
 * @property {string} partId
 * @property {number} [number]
 * @property {number} [legacyLessonId]
 * @property {string} type
 * @property {string} title
 * @property {string} [duration]
 * @property {string} [icon]
 * @property {string[]} [tags]
 * @property {ChapterSection[]} sections
 * @property {{ q: string; options: string[]; correct: number }[]} quiz
 * @property {object|null} [ragaMeta]
 * @property {{ title: string; artist?: string; notes?: string }[]} [listening]
 */

export {};
