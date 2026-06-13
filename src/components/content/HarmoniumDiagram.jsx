import IllustrationFrame from "@/components/content/IllustrationFrame";

export default function HarmoniumDiagram() {
  return (
    <IllustrationFrame caption="Harmonium — bellows, keys, and drone (typical riyaz setup)">
      <svg viewBox="0 0 320 120" className="illustration-svg" aria-hidden="true">
        <rect x="40" y="30" width="240" height="70" rx="6" fill="var(--surface)" stroke="var(--border-strong)" />
        <rect x="50" y="40" width="220" height="35" rx="3" fill="var(--bg-soft)" stroke="var(--border)" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
          <rect key={i} x={58 + i * 16} y="44" width="10" height="27" rx="1" fill={i % 7 === 0 ? "var(--gold-soft)" : "var(--surface-hover)"} stroke="var(--border)" />
        ))}
        <path d="M20 50 Q10 60 20 70 L40 65 L40 55 Z" fill="var(--saffron-soft)" stroke="var(--saffron)" />
        <text x="160" y="95" textAnchor="middle" fill="var(--text-muted)" fontSize="9">Bellows (left hand) · Keys (right hand)</text>
        <text x="160" y="22" textAnchor="middle" fill="var(--text-soft)" fontSize="9">Drone stops: Sa · Pa (optional)</text>
      </svg>
      <p className="illustration-note">Vocalists use harmonium for sargam practice; performance uses tanpura drone instead.</p>
    </IllustrationFrame>
  );
}
