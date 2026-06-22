const fs = require("fs");
const path = require("path");

const visualizeData = async (req, res) => {
  try {
    const filePath = path.join(
      __dirname,
      "../data/generatedData.json"
    );

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        message: "Generate data first",
      });
    }

    const data = JSON.parse(
      fs.readFileSync(filePath)
    );

    const mother = data.reduce(
      (a, b) => a + b.mother,
      0
    );

    const father = data.reduce(
      (a, b) => a + b.father,
      0
    );

    res.json({
      motherTotal: Number(
        mother.toFixed(3)
      ),
      fatherTotal: Number(
        father.toFixed(3)
      ),
      data,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  visualizeData,
};