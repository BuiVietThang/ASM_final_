const pool = require("../config/database.cjs");

class Article {
  static async getAll() {
    try {
      const [rows] = await pool.execute(
        "SELECT * FROM articles ORDER BY created_at DESC"
      );
      return rows;
    } catch (error) {
      console.error("Error getting articles:", error);
      throw error;
    }
  }

  static async findById(id) {
    try {
      const [rows] = await pool.execute("SELECT * FROM articles WHERE id = ?", [
        id,
      ]);
      return rows[0] || null;
    } catch (error) {
      console.error("Error finding article by id:", error);
      throw error;
    }
  }

  static async create(articleData) {
    try {
      const { title, content, author_id, image } = articleData;
      const [result] = await pool.execute(
        "INSERT INTO articles (title, content, author_id, image) VALUES (?, ?, ?, ?)",
        [title, content, author_id, image]
      );
      return result.insertId;
    } catch (error) {
      console.error("Error creating article:", error);
      throw error;
    }
  }

  static async update(id, articleData) {
    try {
      const { title, content, image } = articleData;
      await pool.execute(
        "UPDATE articles SET title = ?, content = ?, image = ? WHERE id = ?",
        [title, content, image, id]
      );
      return true;
    } catch (error) {
      console.error("Error updating article:", error);
      throw error;
    }
  }

  static async delete(id) {
    try {
      await pool.execute("DELETE FROM articles WHERE id = ?", [id]);
      return true;
    } catch (error) {
      console.error("Error deleting article:", error);
      throw error;
    }
  }
}

module.exports = Article;
