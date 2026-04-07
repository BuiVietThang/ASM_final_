const Wishlist = require("../models/Wishlist.cjs");

const wishlistController = {
  getWishlist: async (req, res) => {
    try {
      const wishlist = await Wishlist.getByUserId(req.userId);
      res.json(wishlist);
    } catch (error) {
      console.error("Get wishlist error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },

  toggle: async (req, res) => {
    try {
      const { propertyId } = req.body;
      if (!propertyId) {
        return res.status(400).json({ message: "Property ID required" });
      }

      const result = await Wishlist.toggle(req.userId, propertyId);
      res.json(result);
    } catch (error) {
      console.error("Toggle wishlist error:", error);
      res.status(500).json({ message: "Server error" });
    }
  },
};

module.exports = wishlistController;
