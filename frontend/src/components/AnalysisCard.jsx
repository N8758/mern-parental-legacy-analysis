function AnalysisCard({
  analysis,
}) {
  if (!analysis) return null;

  return (
    <div className="card">
      <h2>Analysis</h2>

      <div className="analysis-grid">
        <div className="box">
          <h3>Mother Total</h3>
          <p>
            {analysis.motherTotal}
          </p>
        </div>

        <div className="box">
          <h3>Father Total</h3>
          <p>
            {analysis.fatherTotal}
          </p>
        </div>

        <div className="box">
          <h3>Total</h3>
          <p>{analysis.total}</p>
        </div>
      </div>
    </div>
  );
}

export default AnalysisCard;