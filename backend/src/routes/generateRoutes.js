const express = require("express");
const router = express.Router();

const {
  generateData,
} = require("../controllers/generateController");

router.post("/", generateData);

module.exports = router;