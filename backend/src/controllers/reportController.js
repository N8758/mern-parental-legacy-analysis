const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

const generateReport = async (req, res) => {
  try {
    const dataPath = path.join(
      __dirname,
      "../data/generatedData.json"
    );

    if (!fs.existsSync(dataPath)) {
      return res.status(404).json({
        message: "Generate data first",
      });
    }

    const data = JSON.parse(
      fs.readFileSync(dataPath)
    );

    const reportPath = path.join(
      __dirname,
      "../reports/report.pdf"
    );

    const doc = new PDFDocument();

    doc.pipe(
      fs.createWriteStream(reportPath)
    );

    doc.fontSize(22).text(
      "Parental Legacy Report"
    );

    doc.moveDown();

    data.forEach((item) => {
      doc.text(
        `${item.factor} | Mother : ${item.mother} | Father : ${item.father}`
      );
    });

    doc.end();

    doc.on("finish", () => {
      res.download(reportPath);
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  generateReport,
};