const db = require('../config/database');
const bcrypt = require('bcryptjs');

const Customer = {
  // Create new customer
  create: async (customerData) => {
    try {
      const { first_name, last_name, email, phone, password } = customerData;
      const hashedPassword = await bcrypt.hash(password, 10);
      
      const [result] = await db.query(
        `INSERT INTO customers (first_name, last_name, email, phone, password_hash) 
         VALUES (?, ?, ?, ?, ?)`,
        [first_name, last_name, email, phone, hashedPassword]
      );
      return result.insertId;
    } catch (error) {
      throw error;
    }
  },

  // Get customer by email
  getByEmail: async (email) => {
    try {
      const [rows] = await db.query(
        'SELECT * FROM customers WHERE email = ?',
        [email]
      );
      return rows[0];
    } catch (error) {
      throw error;
    }
  },

  // Get customer by ID
  getById: async (id) => {
    try {
      const [rows] = await db.query(
        'SELECT customer_id, first_name, last_name, email, phone, created_at FROM customers WHERE customer_id = ?',
        [id]
      );
      return rows[0];
    } catch (error) {
      throw error;
    }
  },

  // Verify password
  verifyPassword: async (plainPassword, hashedPassword) => {
    return await bcrypt.compare(plainPassword, hashedPassword);
  },

  // Update customer
  update: async (id, customerData) => {
    try {
      const { first_name, last_name, phone } = customerData;
      const [result] = await db.query(
        'UPDATE customers SET first_name = ?, last_name = ?, phone = ? WHERE customer_id = ?',
        [first_name, last_name, phone, id]
      );
      return result.affectedRows;
    } catch (error) {
      throw error;
    }
  }
};

module.exports = Customer;
