const pool = require("../config/database.cjs");

class User {
  static async findByEmail(email) {
    try {
      const [rows] = await pool.execute(
        "SELECT id, name, email, password, role, created_at FROM users WHERE email = ?",
        [email]
      );
      return rows[0] || null;
    } catch (error) {
      console.error("Error finding user by email:", error);
      throw error;
    }
  }

  static async findById(id) {
    try {
      const [rows] = await pool.execute(
        "SELECT id, name, email, password, role, created_at FROM users WHERE id = ?",
        [id]
      );
      return rows[0] || null;
    } catch (error) {
      console.error("Error finding user by id:", error);
      throw error;
    }
  }

  static async create(userData) {
    try {
      const { name, email, password } = userData;
      const [result] = await pool.execute(
        "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'user')",
        [name, email, password]
      );
      return result.insertId;
    } catch (error) {
      console.error("Error creating user:", error);
      throw error;
    }
  }

  static async update(id, userData) {
    try {
      const { name, email, role } = userData;
      await pool.execute(
        "UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?",
        [name, email, role, id]
      );
      return true;
    } catch (error) {
      console.error("Error updating user:", error);
      throw error;
    }
  }

  static async delete(id) {
    try {
      await pool.execute("DELETE FROM users WHERE id = ?", [id]);
      return true;
    } catch (error) {
      console.error("Error deleting user:", error);
      throw error;
    }
  }

  static async getAll() {
    try {
      const [rows] = await pool.execute(
        "SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC"
      );
      return rows;
    } catch (error) {
      console.error("Error getting all users:", error);
      throw error;
    }
  }
}

module.exports = User;
