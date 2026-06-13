import IllustrationFrame from "@/components/content/IllustrationFrame";

const ZONES = [
  { zone: "Mandra", area: "Chest", color: "var(--saffron)" },
  { zone: "Madhya", area: "Pharynx / mouth", color: "var(--gold)" },
  { zone: "Taar", area: "Head / mask", color: "var(--success)" },
];

export default function VoiceResonanceDiagram() {
  return (
    <IllustrationFrame caption="Voice resonance — where each register is felt">
      <svg viewBox="0 0 200 140" className="illustration-svg" aria-hidden="true">
        <ellipse cx="100" cy="35" rx="28" ry="32" fill="var(--surface-hover)" stroke="var(--border)" />
        <path d="M88 65 L88 110 Q100 120 112 110 L112 65" fill="var(--surface)" stroke="var(--border)" />
        <rect x="75" y="95" width="50" height="35" rx="8" fill="var(--gold-soft)" stroke="var(--gold)" opacity="0.6" />
        <text x="100" y="115" textAnchor="middle" fill="var(--gold)" fontSize="8">Madhya</text>
        <text x="100" y="50" textAnchor="middle" fill="var(--success)" fontSize="8">Taar</text>
        <text x="100" y="132" textAnchor="middle" fill="var(--saffron)" fontSize="8">Mandra (chest)</text>
      </svg>
      <div className="resonance-legend">
        {ZONES.map((z) => (
          <span key={z.zone} className="tag" style={{ borderColor: z.color }}>
            {z.zone} — {z.area}
          </span>
        ))}
      </div>
    </IllustrationFrame>
  );
}
