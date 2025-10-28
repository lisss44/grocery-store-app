const express = require('express');
const router = express.Router();
const Cart = require('../models/cartModel');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  try {
    const items = await Cart.getByCustomerId(req.customer.customer_id);
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/items', auth, async (req, res) => {
  try {
    const { product_id, quantity } = req.body;
    await Cart.addItem(req.customer.customer_id, product_id, quantity);
    res.status(201).json({ message: 'Item added to cart' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/items/:productId', auth, async (req, res) => {
  try {
    const { quantity } = req.body;
    await Cart.updateQuantity(req.customer.customer_id, req.params.productId, quantity);
    res.json({ message: 'Cart updated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/items/:productId', auth, async (req, res) => {
  try {
    await Cart.removeItem(req.customer.customer_id, req.params.productId);
    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/', auth, async (req, res) => {
  try {
    await Cart.clearCart(req.customer.customer_id);
    res.json({ message: 'Cart cleared' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
