const Contact = require("./models/Contact.cjs");

const sendRequest = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ message: "Name, email, and message are required" });
    }

    const contactId = await Contact.create({ name, email, phone, message });
    res
      .status(201)
      .json({ id: contactId, message: "Contact request sent successfully" });
  } catch (error) {
    console.error("Send contact request error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getAll = async (req, res) => {
  try {
    const contacts = await Contact.getAll();
    res.json(contacts);
  } catch (error) {
    console.error("Get contacts error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    await Contact.updateStatus(id, status);
    res.json({ message: "Contact status updated successfully" });
  } catch (error) {
    console.error("Update contact status error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const deleteContact = async (req, res) => {
  try {
    const { id } = req.params;
    await Contact.delete(id);
    res.json({ message: "Contact deleted successfully" });
  } catch (error) {
    console.error("Delete contact error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  sendRequest,
  getAll,
  updateStatus,
  deleteContact,
};
