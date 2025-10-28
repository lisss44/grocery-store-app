const db = require('../config/database');

const Product = {
  // Get all products
  getAll: async (categoryId = null) => {
    try {
      let query = `
        SELECT p.*, c.category_name 
        FROM products p 
        LEFT JOIN categories c ON p.category_id = c.category_id
        WHERE p.is_active = true
      `;
      const params = [];
      
      if (categoryId) {
        query += ' AND p.category_id = ?';
        params.push(categoryId);
      }
      
      query += ' ORDER BY p.product_name';
      
      const [rows] = await db.query(query, params);
      return rows;
    } catch (error) {
      throw error;
    }
  },

  // Get product by ID
  getById: async (id) => {
    try {
      const [rows] = await db.query(
        `SELECT p.*, c.category_name 
         FROM products p 
         LEFT JOIN categories c ON p.category_id = c.category_id
         WHERE p.product_id = ?`,
        [id]
      );
      return rows[0];
    } catch (error) {
      throw error;
    }
  },

  // Create new product
  create: async (productData) => {
    try {
      const { product_name, description, category_id, price, stock_quantity, unit, image_url } = productData;
      const [result] = await db.query(
        `INSERT INTO products (product_name, description, category_id, price, stock_quantity, unit, image_url) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [product_name, description, category_id, price, stock_quantity, unit, image_url]
      );
      return result.insertId;
    } catch (error) {
      throw error;
    }
  },

  // Update product
  update: async (id, productData) => {
    try {
      const { product_name, description, category_id, price, stock_quantity, unit, image_url, is_active } = productData;
      const [result] = await db.query(
        `UPDATE products 
         SET product_name = ?, description = ?, category_id = ?, price = ?, 
             stock_quantity = ?, unit = ?, image_url = ?, is_active = ?
         WHERE product_id = ?`,
        [product_name, description, category_id, price, stock_quantity, unit, image_url, is_active, id]
      );
      return result.affectedRows;
    } catch (error) {
      throw error;
    }
  },

  // Delete product (soft delete)
  delete: async (id) => {
    try {
      const [result] = await db.query(
        'UPDATE products SET is_active = false WHERE product_id = ?',
        [id]
      );
      return result.affectedRows;
    } catch (error) {
      throw error;
    }
  },

  // Update stock quantity
  updateStock: async (id, quantity) => {
    try {
      const [result] = await db.query(
        'UPDATE products SET stock_quantity = stock_quantity + ? WHERE product_id = ?',
        [quantity, id]
      );
      return result.affectedRows;
    } catch (error) {
      throw error;
    }
  }
};

module.exports = Product;
