const Cart = require("../models/Cart.cjs");

const cartController = {
  getCart: async (req, res) => {
    try {
      const cart = await Cart.getByUserId(req.userId);
      const total = await Cart.getTotal(req.userId);
      res.json({ items: cart, total });
    } catch (error) {
      console.error("Get cart error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },

  add: async (req, res) => {
    try {
      const { propertyId } = req.body;
      if (!propertyId) {
        return res.status(400).json({ message: "Property ID required" });
      }

      await Cart.add(req.userId, propertyId);
      res.json({ success: true, message: "Added to cart" });
    } catch (error) {
      console.error("Add to cart error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },

  remove: async (req, res) => {
    try {
      const { propertyId } = req.body;
      if (!propertyId) {
        return res.status(400).json({ message: "Property ID required" });
      }

      await Cart.remove(req.userId, propertyId);
      res.json({ success: true, message: "Removed from cart" });
    } catch (error) {
      console.error("Remove from cart error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },

  clear: async (req, res) => {
    try {
      await Cart.clear(req.userId);
      res.json({ success: true, message: "Cart cleared" });
    } catch (error) {
      console.error("Clear cart error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },

  checkout: async (req, res) => {
    try {
      const cart = await Cart.getByUserId(req.userId);
      if (cart.length === 0) {
        return res.status(400).json({ message: "Cart is empty" });
      }

      await Cart.clear(req.userId);
      res.json({
        success: true,
        message: "Checkout successful. Our agent will contact you soon.",
      });
    } catch (error) {
      console.error("Checkout error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },
};

module.exports = cartController;
