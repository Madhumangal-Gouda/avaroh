const GHARANAS = [
  { name: "Gwalior", focus: "Oldest · balanced khayal" },
  { name: "Kirana", focus: "Slow alap · meend" },
  { name: "Jaipur-Atrauli", focus: "Complex taans · rare ragas" },
  { name: "Agra", focus: "Power · nom-tom alap" },
  { name: "Patiala", focus: "Ornate · thumri ang" },
  { name: "Rampur-Sahaswan", focus: "Sapaat taan · serious khayal" },
];

export default function GharanaComparisonTable() {
  return (
    <figure className="illustration">
      <figcaption className="illustration-caption">Major gharanas (Part XI)</figcaption>
      {GHARANAS.map((g) => (
        <div key={g.name} className="ref-item">
          <span className="tag">{g.name}</span>
          <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginLeft: "0.5rem" }}>{g.focus}</span>
        </div>
      ))}
    </figure>
  );
}
