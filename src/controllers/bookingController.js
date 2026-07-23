const Booking = require("../models/Booking");
const Service = require("../models/Service");
const Availability = require("../models/Availability");

const timeToMinutes = (timeStr) => {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return hours * 60 + minutes;
};

// @desc   Create a booking
// @route  POST /api/bookings
const createBooking = async (req, res) => {
  try {
    const { serviceId, date, startTime } = req.body;
    const userId = req.user.id;

    if (!serviceId || !date || !startTime) {
      return res.status(400).json({ message: "serviceId, date and startTime are required" });
    }

    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    const startMinutes = timeToMinutes(startTime);
    const endMinutes = startMinutes + service.durationMinutes;
    const endTime = `${String(Math.floor(endMinutes / 60)).padStart(2, "0")}:${String(endMinutes % 60).padStart(2, "0")}`;

    const conflict = await Booking.findOne({
      date,
      startTime,
      status: { $ne: "cancelled" },
    });
    if (conflict) {
      return res.status(409).json({ message: "This slot is already booked. Please choose another." });
    }

    const booking = await Booking.create({
      user: userId,
      service: serviceId,
      date,
      startTime,
      endTime,
      priceAtBooking: service.price,
      status: "confirmed",
    });

    res.status(201).json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc   Get logged-in user's bookings
// @route  GET /api/bookings/me
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate("service", "name price durationMinutes")
      .sort({ date: 1, startTime: 1 });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc   Cancel own booking
// @route  PATCH /api/bookings/:id/cancel
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "You can only cancel your own bookings" });
    }

    booking.status = "cancelled";
    await booking.save();

    res.status(200).json({ message: "Booking cancelled successfully", booking });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc   Get ALL bookings (admin only)
// @route  GET /api/admin/bookings
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("service", "name price durationMinutes")
      .populate("user", "name email phone")
      .sort({ date: -1, startTime: -1 });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc   Update a booking's status (admin only)
// @route  PATCH /api/admin/bookings/:id
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ["pending", "confirmed", "completed", "cancelled"];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    booking.status = status;
    await booking.save();

    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  cancelBooking,
  getAllBookings,
  updateBookingStatus,
};