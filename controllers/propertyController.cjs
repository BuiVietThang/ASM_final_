const Property = require("./models/Property.cjs");

const getProperties = async (req, res) => {
  try {
    const filters = req.query;
    const properties = await Property.getAll(filters);
    res.json(properties);
  } catch (error) {
    console.error("Get properties error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getProperty = async (req, res) => {
  try {
    const { id } = req.params;
    const property = await Property.findById(id);

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    res.json(property);
  } catch (error) {
    console.error("Get property error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const createProperty = async (req, res) => {
  try {
    const propertyData = req.body;
    const propertyId = await Property.create(propertyData);
    res
      .status(201)
      .json({ id: propertyId, message: "Property created successfully" });
  } catch (error) {
    console.error("Create property error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const updateProperty = async (req, res) => {
  try {
    const { id } = req.params;
    const propertyData = req.body;
    await Property.update(id, propertyData);
    res.json({ message: "Property updated successfully" });
  } catch (error) {
    console.error("Update property error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const deleteProperty = async (req, res) => {
  try {
    const { id } = req.params;
    await Property.delete(id);
    res.json({ message: "Property deleted successfully" });
  } catch (error) {
    console.error("Delete property error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  getProperties,
  getProperty,
  createProperty,
  updateProperty,
  deleteProperty,
};
