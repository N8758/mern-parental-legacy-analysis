const express = require("express");
const router = express.Router();

const {
  analyzeData,
} = require("../controllers/analyzeController");

router.get("/", analyzeData);

module.exports = router;