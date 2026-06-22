const fs = require("fs");
const path = require("path");

const generateData = async (req, res) => {
  try {
    const { birthDate } = req.body;

    if (!birthDate) {
      return res.status(400).json({
        message: "birthDate required",
      });
    }

    const day = new Date(birthDate).getDate();
    const factors = [
      "Genetic Inheritance",
      "Constitutional Vitality",
      "Mental Patterns",
      "Intellectual Capacity",
      "Emotional Foundation",
      "Spiritual Lineage",
      "Soul Connection",
    ];

    let data = [];
    let total = 0;

    for (let i = 0; i < factors.length; i++) {
      let mother;
      let father;

      if (day % 2 === 0) {
        mother = +(Math.random() * 5 + 5).toFixed(
          3
        );
        father = +(Math.random() * 5 + 8).toFixed(
          3
        );
      } else {
        mother = +(Math.random() * 5 + 8).toFixed(
          3
        );
        father = +(Math.random() * 5 + 5).toFixed(
          3
        );
      }

      total += mother + father;

      data.push({
        factor: factors[i],
        mother,
        father,
      });
    }

    const diff = +(100 - total).toFixed(3);

    data[data.length - 1].father =
      +(
        data[data.length - 1].father + diff
      ).toFixed(3);

    const filePath = path.join(
      __dirname,
      "../data/generatedData.json"
    );

    fs.writeFileSync(
      filePath,
      JSON.stringify(data, null, 2)
    );

    res.json({
      birthDate,
      generatedData: data,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  generateData,
};