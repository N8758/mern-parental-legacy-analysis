const {
  ChartJSNodeCanvas,
} = require(
  "chartjs-node-canvas"
);

const width = 800;
const height = 500;

const chartCanvas =
  new ChartJSNodeCanvas({
    width,
    height,
  });

const generateBarChart = async (
  mother,
  father
) => {
  const configuration = {
    type: "bar",
    data: {
      labels: ["Mother", "Father"],
      datasets: [
        {
          label: "Contribution",
          data: [mother, father],
        },
      ],
    },
  };

  return await chartCanvas.renderToBuffer(
    configuration
  );
};

const generatePieChart = async (
  mother,
  father
) => {
  const configuration = {
    type: "pie",
    data: {
      labels: ["Mother", "Father"],
      datasets: [
        {
          data: [mother, father],
        },
      ],
    },
  };

  return await chartCanvas.renderToBuffer(
    configuration
  );
};

module.exports = {
  generateBarChart,
  generatePieChart,
};