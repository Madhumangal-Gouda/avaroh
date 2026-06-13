const INSTRUMENTS = [
  { name: "Tanpura", ch: "Ch 93", role: "Drone · riyaz essential" },
  { name: "Tabla", ch: "Ch 94", role: "Tala accompaniment" },
  { name: "Harmonium", ch: "Ch 95", role: "Sargam reference" },
  { name: "Sitar", ch: "Ch 96", role: "Melodic reference" },
  { name: "Sarod", ch: "Ch 97", role: "Deep resonance" },
  { name: "Sarangi", ch: "Ch 98", role: "Vocal mimicry" },
  { name: "Santoor", ch: "Ch 99", role: "Hammered strings" },
  { name: "Bansuri", ch: "Ch 100", role: "Breath model" },
];

export default function InstrumentsIndex() {
  return (
    <figure className="illustration">
      <figcaption className="illustration-caption">Instruments (Part X)</figcaption>
      {INSTRUMENTS.map((i) => (
        <div key={i.name} className="ref-item">
          <span className="tag">{i.name}</span>
          <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginLeft: "0.5rem" }}>{i.ch} · {i.role}</span>
        </div>
      ))}
    </figure>
  );
}
