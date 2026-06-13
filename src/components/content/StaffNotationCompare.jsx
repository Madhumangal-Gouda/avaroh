import IllustrationFrame from "@/components/content/IllustrationFrame";

export default function StaffNotationCompare() {
  return (
    <IllustrationFrame caption="Staff notation vs Indian sargam (when Sa = C)">
      <svg viewBox="0 0 360 110" className="illustration-svg" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="20" y1={30 + i * 10} x2="340" y2={30 + i * 10} stroke="var(--border)" strokeWidth="1" />
        ))}
        <text x="20" y="22" fill="var(--text-soft)" fontSize="9">Western (treble)</text>
        {[
          { x: 50, note: "C", swar: "S" },
          { x: 80, note: "D", swar: "r/R" },
          { x: 110, note: "E", swar: "g/G" },
          { x: 140, note: "F", swar: "M" },
          { x: 170, note: "G", swar: "P" },
          { x: 200, note: "A", swar: "d/D" },
          { x: 230, note: "B", swar: "n/N" },
          { x: 260, note: "C", swar: "S" },
        ].map((n) => (
          <g key={n.x}>
            <ellipse cx={n.x} cy={58} rx="6" ry="4" fill="var(--gold)" />
            <text x={n.x} y="78" textAnchor="middle" fill="var(--text-muted)" fontSize="8">{n.note}</text>
            <text x={n.x} y="98" textAnchor="middle" fill="var(--gold)" fontSize="9" fontWeight="600">{n.swar}</text>
          </g>
        ))}
      </svg>
      <p className="illustration-note">Mapping is approximate. Indian music uses relative Sa — not fixed 440 Hz concert pitch.</p>
    </IllustrationFrame>
  );
}
