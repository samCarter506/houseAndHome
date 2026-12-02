const express = require("express");
const router = express.Router();
const ReportController = require("../Controllers/ReportController");
const Authenticate = require("../middleware/JwtService");
const requireRole = require("../middleware/requireRole");

router.get("/", Authenticate, requireRole("Admin"), ReportController.GetReport);

module.exports = router;
