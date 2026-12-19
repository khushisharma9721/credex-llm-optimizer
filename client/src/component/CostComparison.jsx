function CostComparison() {
  const models = [
    { name: 'GPT-4', input: 0.03, output: 0.06 },
    { name: 'GPT-3.5', input: 0.0015, output: 0.002 },
    { name: 'Claude', input: 0.015, output: 0.075 },
    { name: 'Gemini', input: 0.00125, output: 0.005 }
  ];

  return (
    <section className="container py-5" id="dashboard">
      <h2 className="text-center fw-bold mb-4">
        AI Model Cost Comparison
      </h2>

      <div className="table-responsive">
        <table className="table table-bordered table-hover bg-white shadow-sm">
          <thead className="table-dark">
            <tr>
              <th>AI Model</th>
              <th>Input Cost / 1K Tokens ($)</th>
              <th>Output Cost / 1K Tokens ($)</th>
            </tr>
          </thead>

          <tbody>
            {models.map((model, index) => (
              <tr key={index}>
                <td>{model.name}</td>
                <td>${model.input}</td>
                <td>${model.output}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default CostComparison;