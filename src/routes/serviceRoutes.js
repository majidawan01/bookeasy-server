const express = require("express");
const router = express.Router();
const {
  getServices,
  createService,
  updateService,
  deleteService,
} = require("../controllers/serviceController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// Public route — koi bhi services dekh sakta hai
router.get("/services", getServices);

// Admin-only routes — sirf logged-in admin
router.post("/admin/services", protect, adminOnly, createService);
router.put("/admin/services/:id", protect, adminOnly, updateService);
router.delete("/admin/services/:id", protect, adminOnly, deleteService);

module.exports = router;