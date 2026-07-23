const mongoose = require("mongoose");

const availabilitySchema = new mongoose.Schema(
  {
    dayOfWeek: {
      type: Number, // 0 = Sunday, 1 = Monday, ... 6 = Saturday
      required: true,
      min: 0,
      max: 6,
    },
    isOpen: {
      type: Boolean,
      default: true,
    },
    startTime: {
      type: String, // "10:00" format
      required: true,
    },
    endTime: {
      type: String, // "18:00" format
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Availability", availabilitySchema);