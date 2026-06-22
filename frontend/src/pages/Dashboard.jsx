import { useState } from "react";
import UploadForm from "../components/UploadForm";
import DateForm from "../components/DateForm";
import AnalysisCard from "../components/AnalysisCard";
import Charts from "../components/Charts";
import ReportButton from "../components/ReportButton";

function Dashboard() {
  const [generatedData,
    setGeneratedData] =
    useState([]);

  const motherTotal =
    generatedData.reduce(
      (a, b) => a + b.mother,
      0
    );

  const fatherTotal =
    generatedData.reduce(
      (a, b) => a + b.father,
      0
    );

  return (
    <div className="container">
      <h1>
        Parental Legacy Dashboard
      </h1>

      <UploadForm />

      <DateForm
        setGeneratedData={
          setGeneratedData
        }
      />

      <AnalysisCard
        analysis={{
          motherTotal:
            motherTotal.toFixed(3),
          fatherTotal:
            fatherTotal.toFixed(3),
          total: (
            motherTotal +
            fatherTotal
          ).toFixed(3),
        }}
      />

      <Charts
        motherTotal={motherTotal}
        fatherTotal={fatherTotal}
      />

      <ReportButton />
    </div>
  );
}

export default Dashboard;