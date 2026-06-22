const XLSX = require("xlsx");

const readExcelFile = (filePath) => {
  const workbook = XLSX.readFile(filePath);

  const sheetName = workbook.SheetNames[0];

  const data = XLSX.utils.sheet_to_json(
    workbook.Sheets[sheetName]
  );

  return data;
};

module.exports = {
  readExcelFile,
};