const Availability = require("../models/Availability");
const Booking = require("../models/Booking");
const Service = require("../models/Service");

// Helper: "10:00" ko minutes mein badlo (10:00 -> 600)
const timeToMinutes = (timeStr) => {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return hours * 60 + minutes;
};

// Helper: minutes ko wapas "10:00" jaisi shakal mein lao (600 -> "10:00")
const minutesToTime = (totalMinutes) => {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};

// @desc   Get available slots for a service on a specific date
// @route  GET /api/slots?serviceId=xxx&date=2026-07-25
const getAvailableSlots = async (req, res) => {
  try {
    const { serviceId, date } = req.query;

    if (!serviceId || !date) {
      return res.status(400).json({ message: "serviceId and date are required" });
    }

    // 1. Service dhoondo (duration chahiye)
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }
    const duration = service.durationMinutes;

    // 2. Us date ka weekday nikalo (0=Sunday ... 6=Saturday)
    const selectedDate = new Date(date + "T00:00:00");
    const dayOfWeek = selectedDate.getDay();

    // 3. Us din ki availability dhoondo
    const availability = await Availability.findOne({ dayOfWeek, isOpen: true });
    if (!availability) {
      return res.status(200).json({ slots: [] }); // dukan band hai us din
    }

    const openMinutes = timeToMinutes(availability.startTime);
    const closeMinutes = timeToMinutes(availability.endTime);

    // 4. Sare possible slots banao (duration ke hisaab se)
    let allSlots = [];
    for (let start = openMinutes; start + duration <= closeMinutes; start += duration) {
      allSlots.push({
        startTime: minutesToTime(start),
        endTime: minutesToTime(start + duration),
      });
    }

    // 5. Us date ki existing bookings nikalo (cancelled chhod kar)
    const existingBookings = await Booking.find({
      date,
      status: { $ne: "cancelled" },
    });
    const bookedStartTimes = existingBookings.map((b) => b.startTime);

    // 6. Booked slots hatao
    allSlots = allSlots.filter((slot) => !bookedStartTimes.includes(slot.startTime));

    // 7. Agar aaj ki date hai, to guzray hue slots hatao
    const now = new Date();
    const todayStr = now.toISOString().split("T")[0]; // "2026-07-25"
    if (date === todayStr) {
      const nowMinutes = now.getHours() * 60 + now.getMinutes();
      allSlots = allSlots.filter((slot) => timeToMinutes(slot.startTime) > nowMinutes);
    }

    res.status(200).json({ slots: allSlots });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { getAvailableSlots };