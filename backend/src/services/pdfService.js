const PDFDocument =
  require("pdfkit");
const fs = require("fs");

const createPdf = (
  filePath,
  data
) => {
  return new Promise((resolve) => {
    const doc = new PDFDocument();

    doc.pipe(
      fs.createWriteStream(filePath)
    );

    doc.fontSize(20).text(
      "Parental Legacy Report"
    );

    doc.moveDown();

    data.forEach((item) => {
      doc.text(
        `${item.factor} | Mother: ${item.mother} | Father: ${item.father}`
      );
    });

    doc.end();

    doc.on("finish", () => {
      resolve();
    });
  });
};

module.exports = {
  createPdf,
};