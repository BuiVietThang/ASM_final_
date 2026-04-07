const pool = require("../config/database.cjs");

const Wishlist = {
  getByUserId: async (userId) => {
    const [rows] = await pool.execute(
      `SELECT p.* FROM wishlist w 
             JOIN properties p ON w.property_id = p.id 
             WHERE w.user_id = ? 
             ORDER BY w.created_at DESC`,
      [userId]
    );
    return rows;
  },

  toggle: async (userId, propertyId) => {
    const [existing] = await pool.execute(
      "SELECT id FROM wishlist WHERE user_id = ? AND property_id = ?",
      [userId, propertyId]
    );

    if (existing.length > 0) {
      await pool.execute(
        "DELETE FROM wishlist WHERE user_id = ? AND property_id = ?",
        [userId, propertyId]
      );
      return { action: "removed" };
    } else {
      await pool.execute(
        "INSERT INTO wishlist (user_id, property_id) VALUES (?, ?)",
        [userId, propertyId]
      );
      return { action: "added" };
    }
  },

  isInWishlist: async (userId, propertyId) => {
    const [rows] = await pool.execute(
      "SELECT id FROM wishlist WHERE user_id = ? AND property_id = ?",
      [userId, propertyId]
    );
    return rows.length > 0;
  },
};

module.exports = Wishlist;
