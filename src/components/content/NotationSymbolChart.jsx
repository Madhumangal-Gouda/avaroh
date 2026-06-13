export default function NotationSymbolChart({ symbols }) {
  return (
    <div className="comparison-table-wrap">
      <table className="comparison-table notation-table">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Meaning</th>
          </tr>
        </thead>
        <tbody>
          {symbols.map((row) => (
            <tr key={row.symbol}>
              <td className="swaralipi">{row.symbol}</td>
              <td>{row.meaning}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
