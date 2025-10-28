const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Customer = require('../models/customerModel');

// Register
router.post('/register', async (req, res) => {
  try {
    const { first_name, last_name, email, phone, password } = req.body;
    
    // Check if customer already exists
    const existingCustomer = await Customer.getByEmail(email);
    if (existingCustomer) {
      return res.status(400).json({ error: 'Email already registered' });
    }
    
    const customerId = await Customer.create({ first_name, last_name, email, phone, password });
    
    const token = jwt.sign(
      { customer_id: customerId, email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );
    
    res.status(201).json({ 
      customer_id: customerId,
      token,
      message: 'Registration successful' 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const customer = await Customer.getByEmail(email);
    if (!customer) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const isValidPassword = await Customer.verifyPassword(password, customer.password_hash);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign(
      { customer_id: customer.customer_id, email: customer.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );
    
    res.json({ 
      customer_id: customer.customer_id,
      first_name: customer.first_name,
      last_name: customer.last_name,
      email: customer.email,
      token
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
