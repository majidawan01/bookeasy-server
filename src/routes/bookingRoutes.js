const express = require("express");
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  cancelBooking,
  getAllBookings,
  updateBookingStatus,
} = require("../controllers/bookingController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.post("/bookings", protect, createBooking);
router.get("/bookings/me", protect, getMyBookings);
router.patch("/bookings/:id/cancel", protect, cancelBooking);

router.get("/admin/bookings", protect, adminOnly, getAllBookings);
router.patch("/admin/bookings/:id", protect, adminOnly, updateBookingStatus);

module.exports = router;