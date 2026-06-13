import presetsData from "../../content/ragas/presets.json";

export const RAGA_PRESETS = presetsData.presets;

export function getRagaPreset(name) {
  return RAGA_PRESETS.find((p) => p.raga === name) || null;
}

export function getRagaPresetByChapter(chapterId) {
  return RAGA_PRESETS.find((p) => p.chapterId === chapterId) || null;
}

export const RAGA_THAATS = [...new Set(RAGA_PRESETS.map((p) => p.thaat))].sort();

export const RAGA_TIMES = [...new Set(RAGA_PRESETS.map((p) => p.time.split(",")[0].trim()))].sort();

export const RAGA_MOODS = [...new Set(RAGA_PRESETS.map((p) => p.mood.split("—")[0].trim()))].sort();
