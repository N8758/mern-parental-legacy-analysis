const analyze = (data) => {
  let motherTotal = 0;
  let fatherTotal = 0;

  data.forEach((item) => {
    motherTotal += Number(item.Mother || 0);
    fatherTotal += Number(item.Father || 0);
  });

  const highestMother = data.reduce((a, b) =>
    Number(a.Mother) > Number(b.Mother)
      ? a
      : b
  );

  const lowestMother = data.reduce((a, b) =>
    Number(a.Mother) < Number(b.Mother)
      ? a
      : b
  );

  const highestFather = data.reduce((a, b) =>
    Number(a.Father) > Number(b.Father)
      ? a
      : b
  );

  const lowestFather = data.reduce((a, b) =>
    Number(a.Father) < Number(b.Father)
      ? a
      : b
  );

  return {
    motherTotal: Number(
      motherTotal.toFixed(3)
    ),
    fatherTotal: Number(
      fatherTotal.toFixed(3)
    ),
    total: Number(
      (motherTotal + fatherTotal).toFixed(3)
    ),
    highestMother,
    lowestMother,
    highestFather,
    lowestFather,
  };
};

module.exports = {
  analyze,
};