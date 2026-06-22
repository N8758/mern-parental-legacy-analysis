const express = require("express");
const cors = require("cors");

const uploadRoutes = require("./routes/uploadRoutes");
const analyzeRoutes = require("./routes/analyzeRoutes");
const generateRoutes = require("./routes/generateRoutes");
const visualizeRoutes = require("./routes/visualizeRoutes");
const reportRoutes = require("./routes/reportRoutes");

const errorHandler = require("./middleware/errorMiddleware");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/upload", uploadRoutes);
app.use("/api/analyze", analyzeRoutes);
app.use("/api/generate", generateRoutes);
app.use("/api/visualize", visualizeRoutes);
app.use("/api/report", reportRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Parental Legacy API Running",
  });
});

app.use(errorHandler);

module.exports = app;