const pool = require("../config/database.cjs");

const Contact = {
  create: async (data) => {
    const [result] = await pool.execute(
      `INSERT INTO contacts (fullName, phone, email, interest, message, status)
             VALUES (?, ?, ?, ?, ?, 'pending')`,
      [
        data.fullName,
        data.phone,
        data.email || null,
        data.interest || null,
        data.message,
      ]
    );
    return result.insertId;
  },

  getAll: async () => {
    const [rows] = await pool.execute(
      "SELECT * FROM contacts ORDER BY created_at DESC"
    );
    return rows;
  },

  updateStatus: async (id, status) => {
    const [result] = await pool.execute(
      "UPDATE contacts SET status = ? WHERE id = ?",
      [status, id]
    );
    return result.affectedRows;
  },

  getPendingCount: async () => {
    const [rows] = await pool.execute(
      'SELECT COUNT(*) as count FROM contacts WHERE status = "pending"'
    );
    return rows[0].count;
  },
};

module.exports = Contact;
