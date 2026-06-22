const XLSX = require("xlsx");
const fs = require("fs");
const path = require("path");

const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const workbook = XLSX.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const data = XLSX.utils.sheet_to_json(
      workbook.Sheets[sheetName]
    );

    const filePath = path.join(
      __dirname,
      "../data/baselineData.json"
    );

    fs.writeFileSync(
      filePath,
      JSON.stringify(data, null, 2)
    );

    res.status(200).json({
      success: true,
      message: "File uploaded successfully",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  uploadFile,
};