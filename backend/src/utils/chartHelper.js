const getChartData = (data) => {
  const labels = data.map(
    (item) => item.factor
  );

  const motherData = data.map(
    (item) => item.mother
  );

  const fatherData = data.map(
    (item) => item.father
  );

  return {
    labels,
    motherData,
    fatherData,
  };
};

module.exports = getChartData;