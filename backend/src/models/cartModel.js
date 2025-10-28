const db = require('../config/database');

const Cart = {
  // Get cart items for customer
  getByCustomerId: async (customerId) => {
    try {
      const [rows] = await db.query(
        `SELECT sc.*, p.product_name, p.price, p.image_url, p.stock_quantity, p.unit
         FROM shopping_cart sc
         JOIN products p ON sc.product_id = p.product_id
         WHERE sc.customer_id = ? AND p.is_active = true`,
        [customerId]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  },

  // Add item to cart
  addItem: async (customerId, productId, quantity) => {
    try {
      const [result] = await db.query(
        `INSERT INTO shopping_cart (customer_id, product_id, quantity) 
         VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE quantity = quantity + ?`,
        [customerId, productId, quantity, quantity]
      );
      return result;
    } catch (error) {
      throw error;
    }
  },

  // Update cart item quantity
  updateQuantity: async (customerId, productId, quantity) => {
    try {
      const [result] = await db.query(
        'UPDATE shopping_cart SET quantity = ? WHERE customer_id = ? AND product_id = ?',
        [quantity, customerId, productId]
      );
      return result.affectedRows;
    } catch (error) {
      throw error;
    }
  },

  // Remove item from cart
  removeItem: async (customerId, productId) => {
    try {
      const [result] = await db.query(
        'DELETE FROM shopping_cart WHERE customer_id = ? AND product_id = ?',
        [customerId, productId]
      );
      return result.affectedRows;
    } catch (error) {
      throw error;
    }
  },

  // Clear cart
  clearCart: async (customerId) => {
    try {
      const [result] = await db.query(
        'DELETE FROM shopping_cart WHERE customer_id = ?',
        [customerId]
      );
      return result.affectedRows;
    } catch (error) {
      throw error;
    }
  }
};

module.exports = Cart;
