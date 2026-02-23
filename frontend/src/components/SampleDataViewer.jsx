function SampleDataViewer({ tables }) {
  return (
    <div className="sample-data">
      <h3>Sample Data</h3>
      {tables.map((table) => (
        <div key={table.tableName}>
          <h4>{table.tableName}</h4>
          <p>
            Columns:{" "}
            {table.columns.map((col) => col.columnName).join(", ")}
          </p>
        </div>
      ))}
    </div>
  );
}

export default SampleDataViewer;