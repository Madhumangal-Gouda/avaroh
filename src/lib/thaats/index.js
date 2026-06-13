import presetsData from "../../content/thaats/presets.json";

export const THAAT_PRESETS = presetsData.presets;

export function getThaatPreset(name) {
  return THAAT_PRESETS.find((p) => p.thaat === name) || null;
}
