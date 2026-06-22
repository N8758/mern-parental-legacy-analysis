const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadPath = "src/uploads";

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, {
    recursive: true,
  });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },

  filename: (req, file, cb) => {
    const fileName =
      Date.now() +
      "-" +
      file.originalname;

    cb(null, fileName);
  },
});

const fileFilter = (
  req,
  file,
  cb
) => {
  const ext =
    path.extname(
      file.originalname
    ).toLowerCase();

  if (
    ext === ".xlsx" ||
    ext === ".xls"
  ) {
    cb(null, true);
  } else {
    cb(
      new Error(
        "Only Excel files are allowed."
      ),
      false
    );
  }
};

const upload = multer({
  storage,
  fileFilter,
});

module.exports = upload;