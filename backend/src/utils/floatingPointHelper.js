const fixTotalToHundred = (
  data
) => {
  let total = 0;

  data.forEach((item) => {
    total +=
      Number(item.mother) +
      Number(item.father);
  });

  total = Number(
    total.toFixed(3)
  );

  const diff = Number(
    (100 - total).toFixed(3)
  );

  data[data.length - 1].father =
    Number(
      (
        data[data.length - 1].father +
        diff
      ).toFixed(3)
    );

  return data;
};

module.exports =
  fixTotalToHundred;