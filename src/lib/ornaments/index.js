import presets from "../../content/ornaments/presets.json";

export const ORNAMENT_PRESETS = presets.ornaments;

export function getOrnament(id) {
  return ORNAMENT_PRESETS.find((o) => o.id === id) || null;
}
