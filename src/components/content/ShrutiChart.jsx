const SHRUTIS = [
  "Sa", "Re1", "Re2", "Ga1", "Ga2", "Ma1", "Ma2",
  "Pa", "Dha1", "Dha2", "Ni1", "Ni2", "Sa",
];

export default function ShrutiChart() {
  return (
    <figure className="illustration">
      <figcaption className="illustration-caption">22 shrutis within one octave (simplified view)</figcaption>
      <div className="shruti-chart">
        {SHRUTIS.map((label, i) => (
          <div key={label + i} className="shruti-cell" style={{ opacity: 0.5 + (i % 2) * 0.3 }}>
            <span className="shruti-label">{label}</span>
          </div>
        ))}
      </div>
      <p className="illustration-note">
        Swaras are zones within shrutis — not fixed piano keys. Your Sa sets the whole frame.
      </p>
    </figure>
  );
}
