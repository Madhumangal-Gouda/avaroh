export function loadJSON(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

export function saveJSON(key, value) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota errors */
  }
}

export function markRiyazToday() {
  const today = new Date().toISOString().slice(0, 10);
  const streak = loadJSON("sg_streak", { count: 0, lastDate: null });
  if (streak.lastDate === today) return streak;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yStr = yesterday.toISOString().slice(0, 10);
  const count = streak.lastDate === yStr ? streak.count + 1 : 1;
  const updated = { count, lastDate: today };
  saveJSON("sg_streak", updated);
  return updated;
}

export function getStreak() {
  return loadJSON("sg_streak", { count: 0, lastDate: null });
}

/** Load progress with legacy key migration; persists when keys change. */
export function loadProgress(migrateFn) {
  const raw = loadJSON("sg_progress", {});
  if (typeof migrateFn !== "function") return raw;
  const migrated = migrateFn(raw);
  if (JSON.stringify(migrated) !== JSON.stringify(raw)) {
    saveJSON("sg_progress", migrated);
  }
  return migrated;
}
