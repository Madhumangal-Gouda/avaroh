const FORMS = [
  { name: "Dhrupad", tempo: "Vilambit", tala: "Chautal/Dhamar", mood: "Austere" },
  { name: "Khayal", tempo: "Vilambit→Drut", tala: "Ektaal/Teentaal", mood: "Full classical" },
  { name: "Thumri", tempo: "Madhya", tala: "Deepchandi/Teentaal", mood: "Shringara" },
  { name: "Dadra", tempo: "Madhya", tala: "Dadra 6", mood: "Light" },
  { name: "Tarana", tempo: "Drut", tala: "Teentaal", mood: "Abstract syllables" },
  { name: "Bhajan", tempo: "Madhya", tala: "Keherwa", mood: "Devotional" },
];

export default function GayakiComparisonTable() {
  return (
    <figure className="illustration">
      <figcaption className="illustration-caption">Gayaki forms (Part VIII)</figcaption>
      {FORMS.map((f) => (
        <div key={f.name} className="ref-item">
          <span className="tag">{f.name}</span>
          <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginLeft: "0.5rem" }}>
            {f.tempo} · {f.tala} · {f.mood}
          </span>
        </div>
      ))}
    </figure>
  );
}
