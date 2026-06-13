import { loadJSON, saveJSON } from "../storage.js";

export const BREATHING_PATTERNS = [
  {
    id: "beginner",
    name: "Beginner · 4–6",
    inhale: 4,
    hold: 0,
    exhale: 6,
    cycles: 5,
    desc: "Belly rises on inhale. Longer exhale — calms the voice.",
  },
  {
    id: "riyaz",
    name: "Riyaz · 4–2–8",
    inhale: 4,
    hold: 2,
    exhale: 8,
    cycles: 4,
    desc: "Standard pre-singing pattern. Hold gently — no throat tension.",
  },
  {
    id: "box",
    name: "Box · 4–4–4–4",
    inhale: 4,
    hold: 4,
    exhale: 4,
    holdAfter: 4,
    cycles: 3,
    desc: "Equal phases — builds breath control for sustained Sa.",
  },
];

export const DAILY_BREATHING_CHECKLIST = [
  { id: "breath-cycle", label: "2 min diaphragmatic breathing (Ch 18 exercise)" },
  { id: "warm-water", label: "Room-temp water nearby — no ice before riyaz" },
  { id: "posture", label: "Straight spine, shoulders relaxed, jaw loose" },
  { id: "tanpura", label: "Tanpura / drone started at your Sa pitch" },
  { id: "warmup", label: "Voice warm-up (Ch 16) before alankars" },
];

const CHECKLIST_KEY = "sg_breathing_checklist";

export function loadBreathingChecklistState() {
  const today = new Date().toISOString().slice(0, 10);
  const data = loadJSON(CHECKLIST_KEY, { date: today, checked: {} });
  if (data.date !== today) {
    return { date: today, checked: {} };
  }
  return data;
}

/** @param {string} itemId @param {boolean} value */
export function toggleBreathingChecklistItem(itemId, value) {
  const today = new Date().toISOString().slice(0, 10);
  const data = loadBreathingChecklistState();
  data.date = today;
  data.checked[itemId] = value;
  saveJSON(CHECKLIST_KEY, data);
  return data;
}

export function breathingChecklistProgress() {
  const data = loadBreathingChecklistState();
  const done = DAILY_BREATHING_CHECKLIST.filter((i) => data.checked[i.id]).length;
  return { done, total: DAILY_BREATHING_CHECKLIST.length };
}
