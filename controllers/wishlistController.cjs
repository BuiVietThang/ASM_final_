const Wishlist = require("./models/Wishlist.cjs");

const getWishlist = async (req, res) => {
  try {
    const userId = req.user.id;
    const wishlistItems = await Wishlist.getByUserId(userId);
    res.json(wishlistItems);
  } catch (error) {
    console.error("Get wishlist error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const toggle = async (req, res) => {
  try {
    const userId = req.user.id;
    const { propertyId } = req.body;

    if (!propertyId) {
      return res.status(400).json({ message: "Property ID is required" });
    }

    const result = await Wishlist.toggle(userId, propertyId);
    res.json({
      message: `Property ${result.action} ${
        result.action === "added" ? "to" : "from"
      } wishlist`,
    });
  } catch (error) {
    console.error("Toggle wishlist error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  getWishlist,
  toggle,
};
