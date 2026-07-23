const express = require("express");
const router = express.Router();
const { getAvailability, setAvailability } = require("../controllers/availabilityController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/availability", getAvailability);
router.post("/admin/availability", protect, adminOnly, setAvailability);

module.exports = router;