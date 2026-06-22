const calculateTotals = (data) => {
  const motherTotal = data.reduce(
    (sum, item) => sum + Number(item.mother || item.Mother || 0),
    0
  );

  const fatherTotal = data.reduce(
    (sum, item) => sum + Number(item.father || item.Father || 0),
    0
  );

  return {
    motherTotal: Number(motherTotal.toFixed(3)),
    fatherTotal: Number(fatherTotal.toFixed(3)),
    total: Number(
      (motherTotal + fatherTotal).toFixed(3)
    ),
  };
};

module.exports = calculateTotals;