const pool = require("../config/database.cjs");

const Cart = {
  getByUserId: async (userId) => {
    const [rows] = await pool.execute(
      `SELECT p.* FROM cart c 
             JOIN properties p ON c.property_id = p.id 
             WHERE c.user_id = ? 
             ORDER BY c.created_at DESC`,
      [userId]
    );
    return rows;
  },

  add: async (userId, propertyId) => {
    const [existing] = await pool.execute(
      "SELECT id FROM cart WHERE user_id = ? AND property_id = ?",
      [userId, propertyId]
    );

    if (existing.length === 0) {
      await pool.execute(
        "INSERT INTO cart (user_id, property_id) VALUES (?, ?)",
        [userId, propertyId]
      );
    }
    return true;
  },

  remove: async (userId, propertyId) => {
    await pool.execute(
      "DELETE FROM cart WHERE user_id = ? AND property_id = ?",
      [userId, propertyId]
    );
    return true;
  },

  clear: async (userId) => {
    await pool.execute("DELETE FROM cart WHERE user_id = ?", [userId]);
    return true;
  },

  getTotal: async (userId) => {
    const [rows] = await pool.execute(
      `SELECT SUM(CAST(REPLACE(REPLACE(p.price, '$', ''), ',', '') AS DECIMAL)) as total 
             FROM cart c 
             JOIN properties p ON c.property_id = p.id 
             WHERE c.user_id = ?`,
      [userId]
    );
    return rows[0].total || 0;
  },
};

module.exports = Cart;
