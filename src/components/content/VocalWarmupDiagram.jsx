import IllustrationFrame from "@/components/content/IllustrationFrame";

const STEPS = [
  { n: 1, label: "Breath", sub: "belly", color: "var(--text-muted)" },
  { n: 2, label: "Mandra Sa", sub: "chest", color: "var(--saffron)" },
  { n: 3, label: "Madhya Sa", sub: "mouth", color: "var(--gold)" },
  { n: 4, label: "Hum / trill", sub: "relax", color: "var(--gold)" },
  { n: 5, label: "S R G M P", sub: "slow", color: "var(--success)" },
  { n: 6, label: "Meend", sub: "Sa–Pa", color: "var(--success)" },
  { n: 7, label: "Hold Sa", sub: "sustain", color: "var(--saffron)" },
];

export default function VocalWarmupDiagram() {
  return (
    <IllustrationFrame caption="Recommended warm-up order — low to middle register before speed">
      <svg viewBox="0 0 360 80" className="illustration-svg" aria-hidden="true">
        {STEPS.map((s, i) => {
          const x = 24 + i * 48;
          return (
            <g key={s.n}>
              {i > 0 && (
                <line x1={x - 20} y1="32" x2={x - 4} y2="32" stroke="var(--border)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              )}
              <circle cx={x} cy="32" r="14" fill="var(--surface-hover)" stroke={s.color} strokeWidth="1.5" />
              <text x={x} y="36" textAnchor="middle" fill="var(--text)" fontSize="9" fontWeight="600">{s.n}</text>
              <text x={x} y="58" textAnchor="middle" fill="var(--text-soft)" fontSize="7">{s.label}</text>
              <text x={x} y="68" textAnchor="middle" fill="var(--text-muted)" fontSize="6">{s.sub}</text>
            </g>
          );
        })}
        <defs>
          <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--border)" />
          </marker>
        </defs>
      </svg>
      <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", textAlign: "center", margin: "0.5rem 0 0" }}>
        Never start with taar saptak or fast palte — warm the voice upward.
      </p>
    </IllustrationFrame>
  );
}
