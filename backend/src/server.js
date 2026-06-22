require("dotenv").config();

const app = require("./app");
const fs = require("fs");

const PORT = process.env.PORT || 5000;

const folders = [
  "src/uploads",
  "src/data",
  "src/charts",
  "src/reports",
];

folders.forEach((folder) => {
  if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder, {
      recursive: true,
    });
  }
});

app.listen(PORT, () => {
  console.log(
    `🚀 Server running on http://localhost:${PORT}`
  );
});