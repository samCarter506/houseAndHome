const express = require("express");
const router = express.Router();
const stats = require("../Controllers/StatsController");
const Authenticate = require("../middleware/JwtService");
const requireRole = require("../middleware/requireRole");

router.get("/", Authenticate, requireRole("Admin"), stats.Stats);

module.exports = router;
