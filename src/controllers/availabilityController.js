const Availability = require("../models/Availability");

// @desc   Get all availability (public - so frontend calendar knows open days)
// @route  GET /api/availability
const getAvailability = async (req, res) => {
  try {
    const availability = await Availability.find().sort({ dayOfWeek: 1 });
    res.status(200).json(availability);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc   Set/update availability for a specific day (admin only)
// @route  POST /api/admin/availability
const setAvailability = async (req, res) => {
  try {
    const { dayOfWeek, isOpen, startTime, endTime } = req.body;

    if (dayOfWeek === undefined || !startTime || !endTime) {
      return res.status(400).json({ message: "dayOfWeek, startTime and endTime are required" });
    }

    // Agar us din ki entry pehle se hai to update karo, warna nayi banao
    let entry = await Availability.findOne({ dayOfWeek });

    if (entry) {
      entry.isOpen = isOpen !== undefined ? isOpen : entry.isOpen;
      entry.startTime = startTime;
      entry.endTime = endTime;
      await entry.save();
    } else {
      entry = await Availability.create({ dayOfWeek, isOpen, startTime, endTime });
    }

    res.status(200).json(entry);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { getAvailability, setAvailability };