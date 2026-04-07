const pool = require("../config/database.cjs");

class Wishlist {
  static async getByUserId(userId) {
    try {
      const [rows] = await pool.execute(
        `SELECT w.*, p.title, p.price, p.location, p.images, p.type
         FROM wishlist w
         JOIN properties p ON w.property_id = p.id
         WHERE w.user_id = ?`,
        [userId]
      );
      return rows;
    } catch (error) {
      console.error("Error getting wishlist by user id:", error);
      throw error;
    }
  }

  static async toggle(userId, propertyId) {
    try {
      // Check if already in wishlist
      const [existing] = await pool.execute(
        "SELECT id FROM wishlist WHERE user_id = ? AND property_id = ?",
        [userId, propertyId]
      );

      if (existing.length > 0) {
        // Remove from wishlist
        await pool.execute(
          "DELETE FROM wishlist WHERE user_id = ? AND property_id = ?",
          [userId, propertyId]
        );
        return { action: "removed" };
      } else {
        // Add to wishlist
        await pool.execute(
          "INSERT INTO wishlist (user_id, property_id) VALUES (?, ?)",
          [userId, propertyId]
        );
        return { action: "added" };
      }
    } catch (error) {
      console.error("Error toggling wishlist:", error);
      throw error;
    }
  }

  static async remove(userId, propertyId) {
    try {
      await pool.execute(
        "DELETE FROM wishlist WHERE user_id = ? AND property_id = ?",
        [userId, propertyId]
      );
      return true;
    } catch (error) {
      console.error("Error removing from wishlist:", error);
      throw error;
    }
  }
}

module.exports = Wishlist;
