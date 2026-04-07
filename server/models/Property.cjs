const pool = require("../config/database.cjs");
const defaultProperties = require("../data/defaultProperties.cjs");

const Property = {
  findAll: async (filters = {}) => {
    let sql = "SELECT * FROM properties WHERE 1=1";
    const params = [];

    if (filters.category) {
      sql += " AND category = ?";
      params.push(filters.category);
    }

    if (filters.type && filters.type !== "All Types") {
      sql += " AND type = ?";
      params.push(filters.type);
    }

    if (filters.search) {
      sql += " AND (title LIKE ? OR location LIKE ?)";
      params.push(`%${filters.search}%`, `%${filters.search}%`);
    }

    if (filters.featured === "true") {
      sql += " AND featured = 1";
    }

    sql += " ORDER BY created_at DESC";

    if (filters.limit) {
      sql += " LIMIT ?";
      params.push(parseInt(filters.limit));
    }

    const [rows] = await pool.execute(sql, params);
    return rows;
  },

  findById: async (id) => {
    const [rows] = await pool.execute("SELECT * FROM properties WHERE id = ?", [
      id,
    ]);
    return rows[0];
  },

  create: async (data) => {
    const [result] = await pool.execute(
      `INSERT INTO properties (title, price, location, image, beds, baths, area, sqft, type, status, tag, category, featured, description)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.title,
        data.price,
        data.location,
        data.image,
        data.beds || 0,
        data.baths || 0,
        data.area,
        data.sqft || 0,
        data.type,
        data.status,
        data.tag || null,
        data.category,
        data.featured ? 1 : 0,
        data.description || null,
      ]
    );
    return result.insertId;
  },

  update: async (id, data) => {
    const [result] = await pool.execute(
      `UPDATE properties SET title = ?, price = ?, location = ?, image = ?, beds = ?, 
             baths = ?, area = ?, sqft = ?, type = ?, status = ?, tag = ?, category = ?, 
             featured = ?, description = ? WHERE id = ?`,
      [
        data.title,
        data.price,
        data.location,
        data.image,
        data.beds || 0,
        data.baths || 0,
        data.area,
        data.sqft || 0,
        data.type,
        data.status,
        data.tag || null,
        data.category,
        data.featured ? 1 : 0,
        data.description || null,
        id,
      ]
    );
    return result.affectedRows;
  },

  delete: async (id) => {
    const [result] = await pool.execute("DELETE FROM properties WHERE id = ?", [
      id,
    ]);
    return result.affectedRows;
  },

  getCount: async () => {
    const [rows] = await pool.execute(
      "SELECT COUNT(*) as count FROM properties"
    );
    return rows[0].count;
  },

  seedDefaultsIfEmpty: async () => {
    const currentCount = await Property.getCount();
    if (currentCount > 0) {
      return false;
    }

    for (const property of defaultProperties) {
      await pool.execute(
        `INSERT INTO properties (title, price, location, image, beds, baths, area, sqft, type, status, tag, category, featured, description)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          property.title,
          property.price,
          property.location,
          property.image,
          property.beds || 0,
          property.baths || 0,
          property.area,
          property.sqft || 0,
          property.type,
          property.status,
          property.tag || null,
          property.category,
          property.featured ? 1 : 0,
          property.description || null,
        ]
      );
    }

    return true;
  },
};

module.exports = Property;
