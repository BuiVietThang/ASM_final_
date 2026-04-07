const pool = require("../config/database.cjs");

class Contact {
  static async create(contactData) {
    try {
      const { name, email, phone, message } = contactData;
      const [result] = await pool.execute(
        "INSERT INTO contacts (name, email, phone, message) VALUES (?, ?, ?, ?)",
        [name, email, phone, message]
      );
      return result.insertId;
    } catch (error) {
      console.error("Error creating contact:", error);
      throw error;
    }
  }

  static async getAll() {
    try {
      const [rows] = await pool.execute(
        "SELECT * FROM contacts ORDER BY created_at DESC"
      );
      return rows;
    } catch (error) {
      console.error("Error getting contacts:", error);
      throw error;
    }
  }

  static async updateStatus(id, status) {
    try {
      await pool.execute("UPDATE contacts SET status = ? WHERE id = ?", [
        status,
        id,
      ]);
      return true;
    } catch (error) {
      console.error("Error updating contact status:", error);
      throw error;
    }
  }

  static async delete(id) {
    try {
      await pool.execute("DELETE FROM contacts WHERE id = ?", [id]);
      return true;
    } catch (error) {
      console.error("Error deleting contact:", error);
      throw error;
    }
  }
}

module.exports = Contact;
