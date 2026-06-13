const THEMES = ["dark", "light", "system"];
const TEXT_SIZES = ["small", "medium", "large"];

export function loadSettings() {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem("sg_settings") || "{}");
  } catch {
    return {};
  }
}

export function resolveTheme(preference) {
  if (preference === "light" || preference === "dark") return preference;
  if (typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: light)").matches) {
    return "light";
  }
  return "dark";
}

export function applyTheme(preference = "system") {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", resolveTheme(preference));
}

export function applyTextSize(size = "medium") {
  if (typeof document === "undefined") return;
  const valid = TEXT_SIZES.includes(size) ? size : "medium";
  document.documentElement.setAttribute("data-text-size", valid);
}

export function saveTheme(preference) {
  const settings = loadSettings();
  settings.theme = preference;
  localStorage.setItem("sg_settings", JSON.stringify(settings));
  applyTheme(preference);
}

export function saveTextSize(size) {
  const settings = loadSettings();
  settings.textSize = size;
  localStorage.setItem("sg_settings", JSON.stringify(settings));
  applyTextSize(size);
}

export function initTheme() {
  const settings = loadSettings();
  applyTheme(settings.theme || "system");
  applyTextSize(settings.textSize || "medium");
}

export { THEMES, TEXT_SIZES };
