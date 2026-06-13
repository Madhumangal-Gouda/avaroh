import { getRagaPreset } from "@/lib/ragas/index.js";

export default function RagaCard({ name }) {
  const preset = getRagaPreset(name);
  if (!preset) return null;

  return (
    <figure className="illustration raga-card">
      <figcaption className="illustration-caption">
        {preset.raga} · Thaat {preset.thaat}
      </figcaption>
      <div className="raga-card-grid">
        <div className="raga-card-row">
          <span className="raga-card-label">Aroha</span>
          <span className="raga-card-value swaralipi">{preset.aroha}</span>
        </div>
        <div className="raga-card-row">
          <span className="raga-card-label">Avaroha</span>
          <span className="raga-card-value swaralipi">{preset.avaroha}</span>
        </div>
        <div className="raga-card-row">
          <span className="raga-card-label">Pakad</span>
          <span className="raga-card-value swaralipi">{preset.pakad}</span>
        </div>
        <div className="raga-card-meta">
          <span className="tag tag-muted">Vadi {preset.vadi}</span>
          <span className="tag tag-muted">Samvadi {preset.samvadi}</span>
          <span className="tag tag-muted">{preset.time}</span>
        </div>
      </div>
    </figure>
  );
}
