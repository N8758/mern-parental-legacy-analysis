function ReportButton() {
  const download = () => {
    window.open(
      "http://localhost:5000/api/report"
    );
  };

  return (
    <div className="card">
      <button
        className="report-btn"
        onClick={download}
      >
        Download PDF Report
      </button>
    </div>
  );
}

export default ReportButton;