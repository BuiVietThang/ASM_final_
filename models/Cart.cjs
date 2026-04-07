const pool = require("../config/database.cjs");

class Cart {
  static async getByUserId(userId) {
    try {
      const [rows] = await pool.execute(
        `SELECT c.*, p.title, p.price, p.images
         FROM cart c
         JOIN properties p ON c.property_id = p.id
         WHERE c.user_id = ?`,
        [userId]
      );
      return rows;
    } catch (error) {
      console.error("Error getting cart by user id:", error);
      throw error;
    }
  }

  static async add(userId, propertyId) {
    try {
      // Check if already in cart
      const [existing] = await pool.execute(
        "SELECT id FROM cart WHERE user_id = ? AND property_id = ?",
        [userId, propertyId]
      );

      if (existing.length > 0) {
        return existing[0].id;
      }

      const [result] = await pool.execute(
        "INSERT INTO cart (user_id, property_id) VALUES (?, ?)",
        [userId, propertyId]
      );
      return result.insertId;
    } catch (error) {
      console.error("Error adding to cart:", error);
      throw error;
    }
  }

  static async remove(userId, propertyId) {
    try {
      await pool.execute(
        "DELETE FROM cart WHERE user_id = ? AND property_id = ?",
        [userId, propertyId]
      );
      return true;
    } catch (error) {
      console.error("Error removing from cart:", error);
      throw error;
    }
  }

  static async clear(userId) {
    try {
      await pool.execute("DELETE FROM cart WHERE user_id = ?", [userId]);
      return true;
    } catch (error) {
      console.error("Error clearing cart:", error);
      throw error;
    }
  }
}

module.exports = Cart;
