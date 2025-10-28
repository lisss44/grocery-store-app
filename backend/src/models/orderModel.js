const db = require('../config/database');

const Order = {
  // Create new order
  create: async (orderData) => {
    const connection = await db.getConnection();
    
    try {
      await connection.beginTransaction();
      
      const { customer_id, items, shipping_address_id, billing_address_id, payment_method, total_amount } = orderData;
      
      // Insert order
      const [orderResult] = await connection.query(
        `INSERT INTO orders (customer_id, total_amount, shipping_address_id, billing_address_id, payment_method) 
         VALUES (?, ?, ?, ?, ?)`,
        [customer_id, total_amount, shipping_address_id, billing_address_id, payment_method]
      );
      
      const orderId = orderResult.insertId;
      
      // Insert order items and update stock
      for (const item of items) {
        await connection.query(
          `INSERT INTO order_items (order_id, product_id, quantity, unit_price, subtotal) 
           VALUES (?, ?, ?, ?, ?)`,
          [orderId, item.product_id, item.quantity, item.unit_price, item.subtotal]
        );
        
        // Decrease stock
        await connection.query(
          'UPDATE products SET stock_quantity = stock_quantity - ? WHERE product_id = ?',
          [item.quantity, item.product_id]
        );
      }
      
      await connection.commit();
      return orderId;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  },

  // Get orders by customer
  getByCustomerId: async (customerId) => {
    try {
      const [rows] = await db.query(
        `SELECT o.*, 
                COUNT(oi.order_item_id) as item_count
         FROM orders o
         LEFT JOIN order_items oi ON o.order_id = oi.order_id
         WHERE o.customer_id = ?
         GROUP BY o.order_id
         ORDER BY o.order_date DESC`,
        [customerId]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  },

  // Get order by ID with items
  getById: async (orderId) => {
    try {
      const [orders] = await db.query(
        `SELECT o.*, 
                c.first_name, c.last_name, c.email,
                sa.street_address as shipping_street, sa.city as shipping_city, 
                sa.state as shipping_state, sa.postal_code as shipping_postal,
                ba.street_address as billing_street, ba.city as billing_city,
                ba.state as billing_state, ba.postal_code as billing_postal
         FROM orders o
         JOIN customers c ON o.customer_id = c.customer_id
         LEFT JOIN addresses sa ON o.shipping_address_id = sa.address_id
         LEFT JOIN addresses ba ON o.billing_address_id = ba.address_id
         WHERE o.order_id = ?`,
        [orderId]
      );
      
      if (orders.length === 0) return null;
      
      const [items] = await db.query(
        `SELECT oi.*, p.product_name, p.image_url
         FROM order_items oi
         JOIN products p ON oi.product_id = p.product_id
         WHERE oi.order_id = ?`,
        [orderId]
      );
      
      return {
        ...orders[0],
        items
      };
    } catch (error) {
      throw error;
    }
  },

  // Update order status
  updateStatus: async (orderId, status) => {
    try {
      const [result] = await db.query(
        'UPDATE orders SET order_status = ? WHERE order_id = ?',
        [status, orderId]
      );
      return result.affectedRows;
    } catch (error) {
      throw error;
    }
  },

  // Update payment status
  updatePaymentStatus: async (orderId, status) => {
    try {
      const [result] = await db.query(
        'UPDATE orders SET payment_status = ? WHERE order_id = ?',
        [status, orderId]
      );
      return result.affectedRows;
    } catch (error) {
      throw error;
    }
  }
};

module.exports = Order;
