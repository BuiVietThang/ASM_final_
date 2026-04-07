const Cart = require("./models/Cart.cjs");

const getCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const cartItems = await Cart.getByUserId(userId);
    res.json(cartItems);
  } catch (error) {
    console.error("Get cart error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const add = async (req, res) => {
  try {
    const userId = req.user.id;
    const { propertyId } = req.body;

    if (!propertyId) {
      return res.status(400).json({ message: "Property ID is required" });
    }

    const cartId = await Cart.add(userId, propertyId);
    res.status(201).json({ id: cartId, message: "Added to cart successfully" });
  } catch (error) {
    console.error("Add to cart error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const remove = async (req, res) => {
  try {
    const userId = req.user.id;
    const { propertyId } = req.body;

    if (!propertyId) {
      return res.status(400).json({ message: "Property ID is required" });
    }

    await Cart.remove(userId, propertyId);
    res.json({ message: "Removed from cart successfully" });
  } catch (error) {
    console.error("Remove from cart error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  getCart,
  add,
  remove,
};
