const Property = require("../models/Property.cjs");

const propertyController = {
  getProperties: async (req, res) => {
    try {
      const { category, search, type, featured, page, limit } = req.query;
      const properties = await Property.findAll({
        category,
        search,
        type,
        featured,
      });

      const pageNum = parseInt(page) || 1;
      const limitNum = parseInt(limit) || 12;
      const startIndex = (pageNum - 1) * limitNum;
      const paginated = properties.slice(startIndex, startIndex + limitNum);

      res.json({
        data: paginated,
        total: properties.length,
        page: pageNum,
        totalPages: Math.ceil(properties.length / limitNum),
      });
    } catch (error) {
      console.error("Get properties error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },

  getProperty: async (req, res) => {
    try {
      const property = await Property.findById(req.params.id);
      if (!property) {
        return res.status(404).json({ message: "Property not found" });
      }
      res.json(property);
    } catch (error) {
      console.error("Get property error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },

  createProperty: async (req, res) => {
    try {
      const id = await Property.create(req.body);
      const property = await Property.findById(id);
      res.status(201).json({ success: true, property });
    } catch (error) {
      console.error("Create property error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },

  updateProperty: async (req, res) => {
    try {
      const updated = await Property.update(req.params.id, req.body);
      if (updated === 0) {
        return res.status(404).json({ message: "Property not found" });
      }
      const property = await Property.findById(req.params.id);
      res.json({ success: true, property });
    } catch (error) {
      console.error("Update property error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },

  deleteProperty: async (req, res) => {
    try {
      const deleted = await Property.delete(req.params.id);
      if (deleted === 0) {
        return res.status(404).json({ message: "Property not found" });
      }
      res.json({ success: true, message: "Property deleted successfully" });
    } catch (error) {
      console.error("Delete property error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },
};

module.exports = propertyController;
