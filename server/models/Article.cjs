const pool = require("../config/database.cjs");

const Article = {
  findAll: async () => {
    const [rows] = await pool.execute(
      "SELECT * FROM articles ORDER BY created_at DESC"
    );
    return rows;
  },

  findById: async (id) => {
    const [rows] = await pool.execute("SELECT * FROM articles WHERE id = ?", [
      id,
    ]);
    return rows[0];
  },

  create: async (data) => {
    const [result] = await pool.execute(
      `INSERT INTO articles (title, excerpt, content, image, category, author, readTime, date)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.title,
        data.excerpt || data.content.substring(0, 150),
        data.content,
        data.image,
        data.category,
        data.author || "Admin",
        data.readTime || "5 mins",
        data.date ||
          new Date().toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          }),
      ]
    );
    return result.insertId;
  },

  update: async (id, data) => {
    const [result] = await pool.execute(
      `UPDATE articles SET title = ?, excerpt = ?, content = ?, image = ?, 
             category = ?, author = ?, readTime = ?, date = ? WHERE id = ?`,
      [
        data.title,
        data.excerpt,
        data.content,
        data.image,
        data.category,
        data.author,
        data.readTime,
        data.date,
        id,
      ]
    );
    return result.affectedRows;
  },

  delete: async (id) => {
    const [result] = await pool.execute("DELETE FROM articles WHERE id = ?", [
      id,
    ]);
    return result.affectedRows;
  },

  getCount: async () => {
    const [rows] = await pool.execute("SELECT COUNT(*) as count FROM articles");
    return rows[0].count;
  },
};

module.exports = Article;
