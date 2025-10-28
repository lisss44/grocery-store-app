const express = require('express');
const router = express.Router();
const Order = require('../models/orderModel');
const Cart = require('../models/cartModel');
const auth = require('../middleware/auth');

// Get customer orders
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.getByCustomerId(req.customer.customer_id);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get order by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.getById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    // Ensure customer can only view their own orders
    if (order.customer_id !== req.customer.customer_id) {
      return res.status(403).json({ error: 'Access denied' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create order from cart
router.post('/', auth, async (req, res) => {
  try {
    const { shipping_address_id, billing_address_id, payment_method } = req.body;
    
    // Get cart items
    const cartItems = await Cart.getByCustomerId(req.customer.customer_id);
    if (cartItems.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }
    
    // Calculate total
    let total = 0;
    const items = cartItems.map(item => {
      const subtotal = item.price * item.quantity;
      total += subtotal;
      return {
        product_id: item.product_id,
        quantity: item.quantity,
        unit_price: item.price,
        subtotal
      };
    });
    
    // Create order
    const orderId = await Order.create({
      customer_id: req.customer.customer_id,
      items,
      shipping_address_id,
      billing_address_id,
      payment_method,
      total_amount: total
    });
    
    // Clear cart
    await Cart.clearCart(req.customer.customer_id);
    
    res.status(201).json({ 
      order_id: orderId,
      total_amount: total,
      message: 'Order created successfully' 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update order status (admin)
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    await Order.updateStatus(req.params.id, status);
    res.json({ message: 'Order status updated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
