function ResultTable({ data }) {
  if (!data) return null;

  if (data.error) return <p className="error">{data.error}</p>;

  if (!Array.isArray(data) || data.length === 0)
    return <p>No Results</p>;

  const columns = Object.keys(data[0]);

  return (
    <table className="result-table">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col}>{col}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i}>
            {columns.map((col) => (
              <td key={col}>{row[col]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ResultTable;