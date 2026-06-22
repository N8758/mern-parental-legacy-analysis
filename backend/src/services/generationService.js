const generateValues = (birthDate) => {
  const day = new Date(
    birthDate
  ).getDate();

  const factors = [
    "Genetic Inheritance",
    "Constitutional Vitality",
    "Mental Patterns",
    "Intellectual Capacity",
    "Emotional Foundation",
    "Spiritual Lineage",
    "Soul Connection",
  ];

  const result = [];

  let total = 0;

  for (let i = 0; i < factors.length; i++) {
    let mother;
    let father;

    if (day % 2 === 0) {
      mother = +(
        Math.random() * 5 + 5
      ).toFixed(3);

      father = +(
        Math.random() * 5 + 8
      ).toFixed(3);
    } else {
      mother = +(
        Math.random() * 5 + 8
      ).toFixed(3);

      father = +(
        Math.random() * 5 + 5
      ).toFixed(3);
    }

    total += mother + father;

    result.push({
      factor: factors[i],
      mother,
      father,
    });
  }

  const diff = +(100 - total).toFixed(3);

  result[result.length - 1].father =
    +(
      result[result.length - 1].father +
      diff
    ).toFixed(3);

  return result;
};

module.exports = {
  generateValues,
};