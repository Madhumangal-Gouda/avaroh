import { ORNAMENT_PRESETS } from "@/lib/ornaments/index.js";

export default function OrnamentReference() {
  return (
    <figure className="illustration">
      <figcaption className="illustration-caption">Gayaki ang — 9 ornaments (Part VII)</figcaption>
      <div className="thaat-grid">
        {ORNAMENT_PRESETS.map((o) => (
          <div key={o.id} className="thaat-cell">
            <div className="thaat-name">{o.name}</div>
            <div className="thaat-scale">{o.phrase}</div>
            <div className="thaat-note">{o.tip}</div>
          </div>
        ))}
      </div>
    </figure>
  );
}
