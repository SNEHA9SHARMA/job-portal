const express = require("express");
const router = express.Router();
const { applyJob, uploadMiddleware } = require("../controllers/appController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Apply for a job with resume
router.post("/apply", authMiddleware, roleMiddleware("candidate"), uploadMiddleware, applyJob);

// Add more candidate endpoints like saved jobs, application status etc. later

module.exports = router;
