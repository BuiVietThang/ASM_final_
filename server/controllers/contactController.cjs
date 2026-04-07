const Contact = require("../models/Contact.cjs");

const contactController = {
  sendRequest: async (req, res) => {
    try {
      const { fullName, phone, email, interest, message } = req.body;

      if (!fullName || !phone || !message) {
        return res
          .status(400)
          .json({ message: "Full name, phone and message are required" });
      }

      await Contact.create({ fullName, phone, email, interest, message });
      res.json({
        success: true,
        message: "Request sent successfully. We will contact you soon.",
      });
    } catch (error) {
      console.error("Send contact error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },

  getAll: async (req, res) => {
    try {
      const contacts = await Contact.getAll();
      res.json(contacts);
    } catch (error) {
      console.error("Get contacts error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },

  updateStatus: async (req, res) => {
    try {
      const { id, status } = req.body;
      if (!id || !status) {
        return res.status(400).json({ message: "ID and status required" });
      }

      await Contact.updateStatus(id, status);
      res.json({ success: true, message: "Status updated" });
    } catch (error) {
      console.error("Update contact status error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },
};

module.exports = contactController;
