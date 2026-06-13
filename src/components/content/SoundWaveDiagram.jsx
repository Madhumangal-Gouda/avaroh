export default function SoundWaveDiagram() {
  return (
    <figure className="illustration">
      <figcaption className="illustration-caption">Sound wave — pitch, amplitude & frequency</figcaption>
      <svg viewBox="0 0 320 100" className="illustration-svg" aria-hidden="true">
        <path
          d="M10 50 Q40 20, 70 50 T130 50 T190 50 T250 50 T310 50"
          fill="none"
          stroke="var(--saffron)"
          strokeWidth="2"
        />
        <line x1="10" y1="85" x2="310" y2="85" stroke="var(--border)" strokeWidth="1" />
        <text x="160" y="96" textAnchor="middle" fill="var(--text-muted)" fontSize="9">Time →</text>
        <text x="8" y="48" fill="var(--gold)" fontSize="9">Amplitude</text>
        <text x="280" y="35" fill="var(--text-soft)" fontSize="9">Higher pitch = tighter waves</text>
      </svg>
      <p className="illustration-note">
        Musical Naad has steady pitch (frequency) and controlled tone. Noise lacks this stability.
      </p>
    </figure>
  );
}
