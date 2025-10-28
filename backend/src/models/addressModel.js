const db = require('../config/database');

const Address = {
  // Create new address
  create: async (addressData) => {
    try {
      const { 
        customer_id, 
        address_type, 
        street_address, 
        city, 
        state, 
        postal_code, 
        country,
        is_default 
      } = addressData;
      
      // If this is set as default, unset other defaults
      if (is_default) {
        await db.query(
          'UPDATE addresses SET is_default = false WHERE customer_id = ? AND address_type = ?',
          [customer_id, address_type]
        );
      }
      
      const [result] = await db.query(
        `INSERT INTO addresses (customer_id, address_type, street_address, city, state, postal_code, country, is_default) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [customer_id, address_type, street_address, city, state, postal_code, country, is_default || false]
      );
      return result.insertId;
    } catch (error) {
      throw error;
    }
  },

  // Get addresses by customer ID
  getByCustomerId: async (customerId, addressType = null) => {
    try {
      let query = 'SELECT * FROM addresses WHERE customer_id = ?';
      const params = [customerId];
      
      if (addressType) {
        query += ' AND address_type = ?';
        params.push(addressType);
      }
      
      query += ' ORDER BY is_default DESC, created_at DESC';
      
      const [rows] = await db.query(query, params);
      return rows;
    } catch (error) {
      throw error;
    }
  },

  // Get address by ID
  getById: async (id) => {
    try {
      const [rows] = await db.query(
        'SELECT * FROM addresses WHERE address_id = ?',
        [id]
      );
      return rows[0];
    } catch (error) {
      throw error;
    }
  },

  // Update address
  update: async (id, addressData) => {
    try {
      const { 
        street_address, 
        city, 
        state, 
        postal_code, 
        country,
        is_default 
      } = addressData;
      
      // If setting as default, get customer_id first
      if (is_default) {
        const [address] = await db.query('SELECT customer_id, address_type FROM addresses WHERE address_id = ?', [id]);
        if (address.length > 0) {
          await db.query(
            'UPDATE addresses SET is_default = false WHERE customer_id = ? AND address_type = ? AND address_id != ?',
            [address[0].customer_id, address[0].address_type, id]
          );
        }
      }
      
      const [result] = await db.query(
        `UPDATE addresses 
         SET street_address = ?, city = ?, state = ?, postal_code = ?, country = ?, is_default = ?
         WHERE address_id = ?`,
        [street_address, city, state, postal_code, country, is_default || false, id]
      );
      return result.affectedRows;
    } catch (error) {
      throw error;
    }
  },

  // Delete address
  delete: async (id) => {
    try {
      const [result] = await db.query(
        'DELETE FROM addresses WHERE address_id = ?',
        [id]
      );
      return result.affectedRows;
    } catch (error) {
      throw error;
    }
  }
};

module.exports = Address;
