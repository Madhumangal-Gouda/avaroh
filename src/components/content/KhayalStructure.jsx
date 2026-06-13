export default function KhayalStructure() {
  const stages = [
    { name: "Alap", desc: "Free rhythm · tanpura only" },
    { name: "Vilambit Khayal", desc: "Ektaal / Tilwada · slow bandish" },
    { name: "Drut Khayal", desc: "Teentaal · fast bandish + taan" },
    { name: "Tarana (optional)", desc: "Abstract syllables · drut" },
  ];
  return (
    <figure className="illustration">
      <figcaption className="illustration-caption">Khayal performance arc</figcaption>
      <div className="khayal-flow">
        {stages.map((s, i) => (
          <div key={s.name} className="khayal-stage">
            <span className="tag">{i + 1}. {s.name}</span>
            <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{s.desc}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}
