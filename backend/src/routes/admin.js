const express = require('express');
const router = express.Router();
const { adminAuth } = require('../middleware/adminAuth');
const { asyncHandler } = require('../middleware/errorHandler');
const db = require('../config/database');
const Product = require('../models/productModel');
const Order = require('../models/orderModel');
const emailService = require('../services/emailService');

// Dashboard statistics
router.get('/dashboard/stats', adminAuth, asyncHandler(async (req, res) => {
  const [orderStats] = await db.query(`
    SELECT 
      COUNT(*) as total_orders,
      SUM(total_amount) as total_revenue,
      AVG(total_amount) as avg_order_value
    FROM orders
  `);

  const [customerStats] = await db.query(`
    SELECT COUNT(*) as total_customers
    FROM customers
  `);

  const [productStats] = await db.query(`
    SELECT 
      COUNT(*) as total_products,
      SUM(stock_quantity) as total_inventory
    FROM products
    WHERE is_active = true
  `);

  const [recentOrders] = await db.query(`
    SELECT o.*, c.first_name, c.last_name, c.email
    FROM orders o
    JOIN customers c ON o.customer_id = c.customer_id
    ORDER BY o.order_date DESC
    LIMIT 10
  `);

  res.json({
    orders: orderStats[0],
    customers: customerStats[0],
    products: productStats[0],
    recentOrders
  });
}));

// Get all orders (with filters)
router.get('/orders', adminAuth, asyncHandler(async (req, res) => {
  const { status, date_from, date_to, limit = 50, offset = 0 } = req.query;
  
  let query = `
    SELECT o.*, 
           c.first_name, c.last_name, c.email,
           COUNT(oi.order_item_id) as item_count
    FROM orders o
    JOIN customers c ON o.customer_id = c.customer_id
    LEFT JOIN order_items oi ON o.order_id = oi.order_id
    WHERE 1=1
  `;
  const params = [];

  if (status) {
    query += ' AND o.order_status = ?';
    params.push(status);
  }

  if (date_from) {
    query += ' AND o.order_date >= ?';
    params.push(date_from);
  }

  if (date_to) {
    query += ' AND o.order_date <= ?';
    params.push(date_to);
  }

  query += ' GROUP BY o.order_id ORDER BY o.order_date DESC LIMIT ? OFFSET ?';
  params.push(parseInt(limit), parseInt(offset));

  const [orders] = await db.query(query, params);
  res.json(orders);
}));

// Update order status
router.patch('/orders/:id/status', adminAuth, asyncHandler(async (req, res) => {
  const { status } = req.body;
  const orderId = req.params.id;

  const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid order status' });
  }

  await Order.updateStatus(orderId, status);

  // Get order details for email
  const order = await Order.getById(orderId);
  
  // Send status update email
  if (order && order.email) {
    await emailService.sendOrderStatusUpdate(order.email, {
      order_id: orderId,
      order_status: status
    });
  }

  res.json({ message: 'Order status updated successfully' });
}));

// Get all customers
router.get('/customers', adminAuth, asyncHandler(async (req, res) => {
  const [customers] = await db.query(`
    SELECT 
      c.*,
      COUNT(DISTINCT o.order_id) as total_orders,
      COALESCE(SUM(o.total_amount), 0) as total_spent
    FROM customers c
    LEFT JOIN orders o ON c.customer_id = o.customer_id
    GROUP BY c.customer_id
    ORDER BY c.created_at DESC
  `);

  res.json(customers);
}));

// Get all products (admin view - including inactive)
router.get('/products', adminAuth, asyncHandler(async (req, res) => {
  const [products] = await db.query(`
    SELECT p.*, c.category_name,
           COALESCE(SUM(oi.quantity), 0) as total_sold
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.category_id
    LEFT JOIN order_items oi ON p.product_id = oi.product_id
    GROUP BY p.product_id
    ORDER BY p.created_at DESC
  `);

  res.json(products);
}));

// Create product (admin only)
router.post('/products', adminAuth, asyncHandler(async (req, res) => {
  const productId = await Product.create(req.body);
  res.status(201).json({ 
    product_id: productId,
    message: 'Product created successfully' 
  });
}));

// Update product (admin only)
router.put('/products/:id', adminAuth, asyncHandler(async (req, res) => {
  await Product.update(req.params.id, req.body);
  res.json({ message: 'Product updated successfully' });
}));

// Delete product (admin only)
router.delete('/products/:id', adminAuth, asyncHandler(async (req, res) => {
  await Product.delete(req.params.id);
  res.json({ message: 'Product deleted successfully' });
}));

// Sales report
router.get('/reports/sales', adminAuth, asyncHandler(async (req, res) => {
  const { date_from, date_to } = req.query;
  
  let query = `
    SELECT 
      DATE(order_date) as date,
      COUNT(*) as order_count,
      SUM(total_amount) as revenue
    FROM orders
    WHERE 1=1
  `;
  const params = [];

  if (date_from) {
    query += ' AND order_date >= ?';
    params.push(date_from);
  }

  if (date_to) {
    query += ' AND order_date <= ?';
    params.push(date_to);
  }

  query += ' GROUP BY DATE(order_date) ORDER BY date DESC';

  const [report] = await db.query(query, params);
  res.json(report);
}));

// Top selling products
router.get('/reports/top-products', adminAuth, asyncHandler(async (req, res) => {
  const [products] = await db.query(`
    SELECT 
      p.product_id,
      p.product_name,
      p.price,
      SUM(oi.quantity) as total_sold,
      SUM(oi.subtotal) as total_revenue
    FROM order_items oi
    JOIN products p ON oi.product_id = p.product_id
    GROUP BY p.product_id
    ORDER BY total_sold DESC
    LIMIT 20
  `);

  res.json(products);
}));

module.exports = router;
