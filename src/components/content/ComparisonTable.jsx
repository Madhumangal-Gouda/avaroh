const ROWS = [
  { aspect: "Region", hindustani: "North India", carnatic: "South India" },
  { aspect: "Language", hindustani: "Hindi, Urdu, Braj", carnatic: "Telugu, Tamil, Kannada, Sanskrit" },
  { aspect: "Melody focus", hindustani: "Raga improvisation", carnatic: "Kriti + improvisation" },
  { aspect: "Rhythm", hindustani: "Tabla, pakhawaj", carnatic: "Mridangam, ghatam" },
  { aspect: "Drone", hindustani: "Tanpura (4 strings)", carnatic: "Tanpura or shruti box" },
  { aspect: "Main form", hindustani: "Khayal, dhrupad", carnatic: "Varnam, kriti" },
  { aspect: "Notation", hindustani: "Bhatkhande / Paluskar", carnatic: "Syllabic solfège" },
  { aspect: "Improvisation", hindustani: "Very free alap & taan", carnatic: "Structured manodharma" },
];

export default function ComparisonTable() {
  return (
    <figure className="illustration">
      <figcaption className="illustration-caption">Hindustani vs Carnatic — at a glance</figcaption>
      <div className="comparison-table-wrap">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Hindustani</th>
              <th>Carnatic</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.aspect}>
                <td>{row.aspect}</td>
                <td>{row.hindustani}</td>
                <td>{row.carnatic}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
