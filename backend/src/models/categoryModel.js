const db = require('../config/database');

const Category = {
  // Get all categories
  getAll: async () => {
    try {
      const [rows] = await db.query('SELECT * FROM categories ORDER BY category_name');
      return rows;
    } catch (error) {
      throw error;
    }
  },

  // Get category by ID
  getById: async (id) => {
    try {
      const [rows] = await db.query('SELECT * FROM categories WHERE category_id = ?', [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  },

  // Create new category
  create: async (categoryData) => {
    try {
      const { category_name, description } = categoryData;
      const [result] = await db.query(
        'INSERT INTO categories (category_name, description) VALUES (?, ?)',
        [category_name, description]
      );
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }
};

module.exports = Category;
