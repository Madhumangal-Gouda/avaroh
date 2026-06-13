import { getTalaPreset } from "@/lib/talas/index.js";

/** @param {{ id: string }} props */
export default function TalaBeatChart({ id }) {
  const preset = getTalaPreset(id);
  if (!preset) return null;

  return (
    <figure className="illustration">
      <figcaption className="illustration-caption">
        {preset.name} — {preset.matras} matras
      </figcaption>
      <div className="tala-vibhag-row" style={{ gridTemplateColumns: `repeat(${preset.vibhagSizes.length}, 1fr)` }}>
        {preset.vibhagSizes.map((s, i) => (
          <span key={i} className="tala-vibhag-label">V{i + 1} ({s})</span>
        ))}
      </div>
      <div className="tala-beat-row">
        {preset.beats.map((b) => (
          <div key={b.beat} className={`tala-beat ${b.type === "clap" ? "clap" : b.type === "khali" ? "khali" : "count"}`} title={b.label || b.bol}>
            <span className="tala-beat-num">{b.beat}</span>
            <span className="tala-beat-gest">{b.type === "clap" ? "👏" : b.type === "khali" ? "👋" : "·"}</span>
          </div>
        ))}
      </div>
      <p className="illustration-note">{preset.clapGuide}</p>
    </figure>
  );
}
