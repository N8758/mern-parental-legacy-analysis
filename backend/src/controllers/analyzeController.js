const fs = require("fs");
const path = require("path");

const analyzeData = async (req, res) => {
  try {
    const filePath = path.join(
      __dirname,
      "../data/baselineData.json"
    );

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        message: "Upload excel first",
      });
    }

    const data = JSON.parse(
      fs.readFileSync(filePath)
    );

    let motherTotal = 0;
    let fatherTotal = 0;

    data.forEach((item) => {
      motherTotal += Number(item.Mother || 0);
      fatherTotal += Number(item.Father || 0);
    });

    const highestMother = data.reduce((a, b) =>
      Number(a.Mother) > Number(b.Mother) ? a : b
    );

    const lowestMother = data.reduce((a, b) =>
      Number(a.Mother) < Number(b.Mother) ? a : b
    );

    const highestFather = data.reduce((a, b) =>
      Number(a.Father) > Number(b.Father) ? a : b
    );

    const lowestFather = data.reduce((a, b) =>
      Number(a.Father) < Number(b.Father) ? a : b
    );

    res.json({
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
      comparison: data,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  analyzeData,
};