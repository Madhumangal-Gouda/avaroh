const BEATS = [
  { n: 1, type: "clap", label: "Sam" },
  { n: 2, type: "count" },
  { n: 3, type: "count" },
  { n: 4, type: "count" },
  { n: 5, type: "clap" },
  { n: 6, type: "count" },
  { n: 7, type: "count" },
  { n: 8, type: "count" },
  { n: 9, type: "khali", label: "Khali" },
  { n: 10, type: "count" },
  { n: 11, type: "count" },
  { n: 12, type: "count" },
  { n: 13, type: "clap" },
  { n: 14, type: "count" },
  { n: 15, type: "count" },
  { n: 16, type: "count" },
];

export default function TalaStructure() {
  return (
    <figure className="illustration">
      <figcaption className="illustration-caption">Teentaal — 16 beats (4 vibhags of 4)</figcaption>
      <div className="tala-vibhag-row">
        <span className="tala-vibhag-label">Vibhag 1</span>
        <span className="tala-vibhag-label">Vibhag 2</span>
        <span className="tala-vibhag-label">Vibhag 3</span>
        <span className="tala-vibhag-label">Vibhag 4</span>
      </div>
      <div className="tala-beat-row">
        {BEATS.map((b) => (
          <div key={b.n} className={`tala-beat ${b.type}`} title={b.label || `Beat ${b.n}`}>
            <span className="tala-beat-num">{b.n}</span>
            <span className="tala-beat-gest">{b.type === "clap" ? "👏" : b.type === "khali" ? "👋" : "·"}</span>
          </div>
        ))}
      </div>
      <p className="illustration-note">Clap: 1, 5, 13 · Wave (khali): 9 · One avartan = beats 1–16</p>
    </figure>
  );
}
