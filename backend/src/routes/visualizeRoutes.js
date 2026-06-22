const express = require("express");
const router = express.Router();

const {
  visualizeData,
} = require("../controllers/visualizeController");

router.get("/", visualizeData);

module.exports = router;