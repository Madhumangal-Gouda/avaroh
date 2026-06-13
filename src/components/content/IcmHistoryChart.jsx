import IllustrationFrame from "@/components/content/IllustrationFrame";

const ROWS = [
  { era: "Vedic", form: "Samagana", tradition: "Chanted hymns, fixed intonation" },
  { era: "Classical texts", form: "Prabandha", tradition: "Natyashastra — rasa, instruments" },
  { era: "Medieval", form: "Dhrupad", tradition: "Temple & Mughal courts" },
  { era: "18th c.+", form: "Khayal", tradition: "Hindustani vocal mainstream" },
  { era: "20th c.", form: "Recording era", tradition: "AIR, gramophone, gharana archives" },
  { era: "Today", form: "Gurukul + apps", tradition: "Oral tradition + digital riyaz" },
];

export default function IcmHistoryChart() {
  return (
    <IllustrationFrame caption="History of Indian Classical Music — forms & traditions">
      <div className="comparison-table-wrap">
        <table className="comparison-table history-chart">
          <thead>
            <tr>
              <th>Era</th>
              <th>Form</th>
              <th>Tradition</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.era}>
                <td>{row.era}</td>
                <td>{row.form}</td>
                <td>{row.tradition}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </IllustrationFrame>
  );
}
