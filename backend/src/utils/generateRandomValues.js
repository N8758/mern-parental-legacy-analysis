const generateRandomValue = (
  min,
  max
) => {
  return Number(
    (Math.random() * (max - min) + min)
      .toFixed(3)
  );
};

module.exports = generateRandomValue;