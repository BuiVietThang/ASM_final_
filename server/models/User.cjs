const pool = require("../config/database.cjs");
const bcrypt = require("bcryptjs");

const User = {
  findByEmail: async (email) => {
    const [rows] = await pool.execute("SELECT * FROM users WHERE email = ?", [
      email,
    ]);
    return rows[0];
  },

  findById: async (id) => {
    const [rows] = await pool.execute(
      "SELECT id, fullName, email, phone, role, avatar, created_at FROM users WHERE id = ?",
      [id]
    );
    return rows[0];
  },

  create: async (userData) => {
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const [result] = await pool.execute(
      `INSERT INTO users (fullName, email, phone, password, role) 
             VALUES (?, ?, ?, ?, ?)`,
      [
        userData.fullName,
        userData.email,
        userData.phone,
        hashedPassword,
        userData.role || "buyer",
      ]
    );
    return result.insertId;
  },

  update: async (id, userData) => {
    const [result] = await pool.execute(
      `UPDATE users SET fullName = ?, phone = ?, avatar = ? WHERE id = ?`,
      [userData.fullName, userData.phone, userData.avatar || null, id]
    );
    return result.affectedRows;
  },

  getAll: async () => {
    const [rows] = await pool.execute(
      "SELECT id, fullName, email, phone, role, created_at FROM users ORDER BY created_at DESC"
    );
    return rows;
  },

  getCount: async () => {
    const [rows] = await pool.execute("SELECT COUNT(*) as count FROM users");
    return rows[0].count;
  },
};

module.exports = User;
