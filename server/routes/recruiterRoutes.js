const express = require("express");
const router = express.Router();
const { getDashboard } = require("../controllers/recruiterController");


router.get("/:recruiterId/dashboard", getDashboard);

module.exports = router;
