import {
  Bar,
  Pie,
} from "react-chartjs-2";
import {
  Chart,
  CategoryScale,
  LinearScale,
  ArcElement,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

Chart.register(
  CategoryScale,
  LinearScale,
  ArcElement,
  BarElement,
  Tooltip,
  Legend
);

function Charts({
  motherTotal,
  fatherTotal,
}) {
  if (
    motherTotal === undefined
  )
    return null;

  const barData = {
    labels: ["Mother", "Father"],
    datasets: [
      {
        label: "Contribution",
        data: [
          motherTotal,
          fatherTotal,
        ],
        backgroundColor: [
          "#3b82f6",
          "#16a34a",
        ],
      },
    ],
  };

  const pieData = {
    labels: ["Mother", "Father"],
    datasets: [
      {
        data: [
          motherTotal,
          fatherTotal,
        ],
        backgroundColor: [
          "#3b82f6",
          "#16a34a",
        ],
      },
    ],
  };

  return (
    <div className="card">
      <h2>Charts</h2>

      <div className="chart-box">
        <Bar data={barData} />
      </div>

      <div className="chart-box">
        <Pie data={pieData} />
      </div>
    </div>
  );
}

export default Charts;