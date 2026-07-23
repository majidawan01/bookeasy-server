const Service = require("../models/Service");

// @desc   Get all active services (public)
// @route  GET /api/services
const getServices = async (req, res) => {
  try {
    const services = await Service.find({ isActive: true }).sort({ createdAt: -1 });
    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc   Create a new service (admin only)
// @route  POST /api/admin/services
const createService = async (req, res) => {
  try {
    const { name, description, price, durationMinutes, image } = req.body;

    if (!name || price === undefined || !durationMinutes) {
      return res.status(400).json({ message: "Name, price and duration are required" });
    }

    const service = await Service.create({
      name,
      description,
      price,
      durationMinutes,
      image: image || "",
    });
    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc   Update a service (admin only)
// @route  PUT /api/admin/services/:id
const updateService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    const { name, description, price, durationMinutes, isActive, image } = req.body;

    if (name !== undefined) service.name = name;
    if (description !== undefined) service.description = description;
    if (price !== undefined) service.price = price;
    if (durationMinutes !== undefined) service.durationMinutes = durationMinutes;
    if (isActive !== undefined) service.isActive = isActive;
    if (image !== undefined) service.image = image;

    const updated = await service.save();
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc   Delete a service (admin only)
// @route  DELETE /api/admin/services/:id
const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    await service.deleteOne();
    res.status(200).json({ message: "Service deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { getServices, createService, updateService, deleteService };