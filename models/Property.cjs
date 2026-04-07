const pool = require("../config/database.cjs");

class Property {
  static async getAll(filters = {}) {
    try {
      let query = `
        SELECT p.*, u.name as agent_name, u.email as agent_email
        FROM properties p
        LEFT JOIN users u ON p.agent_id = u.id
        WHERE 1=1
      `;
      const params = [];

      if (filters.type) {
        query += " AND p.type = ?";
        params.push(filters.type);
      }

      if (filters.location) {
        query += " AND p.location LIKE ?";
        params.push(`%${filters.location}%`);
      }

      if (filters.minPrice) {
        query += " AND p.price >= ?";
        params.push(filters.minPrice);
      }

      if (filters.maxPrice) {
        query += " AND p.price <= ?";
        params.push(filters.maxPrice);
      }

      if (filters.bedrooms) {
        query += " AND p.bedrooms >= ?";
        params.push(filters.bedrooms);
      }

      query += " ORDER BY p.created_at DESC";

      const [rows] = await pool.execute(query, params);
      return rows;
    } catch (error) {
      console.error("Error getting properties:", error);
      throw error;
    }
  }

  static async findById(id) {
    try {
      const [rows] = await pool.execute(
        `
        SELECT p.*, u.name as agent_name, u.email as agent_email
        FROM properties p
        LEFT JOIN users u ON p.agent_id = u.id
        WHERE p.id = ?
        `,
        [id]
      );
      return rows[0] || null;
    } catch (error) {
      console.error("Error finding property by id:", error);
      throw error;
    }
  }

  static async create(propertyData) {
    try {
      const {
        title,
        description,
        price,
        location,
        type,
        bedrooms,
        bathrooms,
        area,
        images,
        agent_id,
        features,
      } = propertyData;

      const [result] = await pool.execute(
        `INSERT INTO properties
         (title, description, price, location, type, bedrooms, bathrooms, area, images, agent_id, features)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          title,
          description,
          price,
          location,
          type,
          bedrooms,
          bathrooms,
          area,
          JSON.stringify(images || []),
          agent_id,
          JSON.stringify(features || []),
        ]
      );
      return result.insertId;
    } catch (error) {
      console.error("Error creating property:", error);
      throw error;
    }
  }

  static async update(id, propertyData) {
    try {
      const {
        title,
        description,
        price,
        location,
        type,
        bedrooms,
        bathrooms,
        area,
        images,
        features,
      } = propertyData;

      await pool.execute(
        `UPDATE properties SET
         title = ?, description = ?, price = ?, location = ?, type = ?,
         bedrooms = ?, bathrooms = ?, area = ?, images = ?, features = ?
         WHERE id = ?`,
        [
          title,
          description,
          price,
          location,
          type,
          bedrooms,
          bathrooms,
          area,
          JSON.stringify(images || []),
          JSON.stringify(features || []),
          id,
        ]
      );
      return true;
    } catch (error) {
      console.error("Error updating property:", error);
      throw error;
    }
  }

  static async delete(id) {
    try {
      await pool.execute("DELETE FROM properties WHERE id = ?", [id]);
      return true;
    } catch (error) {
      console.error("Error deleting property:", error);
      throw error;
    }
  }
}

module.exports = Property;
