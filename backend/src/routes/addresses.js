const express = require('express');
const router = express.Router();
const Address = require('../models/addressModel');
const auth = require('../middleware/auth');
const { asyncHandler } = require('../middleware/errorHandler');
const { NotFoundError, ValidationError } = require('../utils/errors');
const { body, validationResult } = require('express-validator');

// Validation rules
const addressValidation = [
  body('street_address').notEmpty().withMessage('Street address is required'),
  body('city').notEmpty().withMessage('City is required'),
  body('state').notEmpty().withMessage('State is required'),
  body('postal_code').notEmpty().withMessage('Postal code is required'),
  body('country').notEmpty().withMessage('Country is required'),
  body('address_type').isIn(['shipping', 'billing']).withMessage('Invalid address type')
];

// Get customer addresses
router.get('/', auth, asyncHandler(async (req, res) => {
  const addresses = await Address.getByCustomerId(req.customer.customer_id);
  res.json(addresses);
}));

// Get specific address
router.get('/:id', auth, asyncHandler(async (req, res) => {
  const address = await Address.getById(req.params.id);
  
  if (!address) {
    throw new NotFoundError('Address not found');
  }
  
  // Ensure customer can only access their own addresses
  if (address.customer_id !== req.customer.customer_id) {
    throw new NotFoundError('Address not found');
  }
  
  res.json(address);
}));

// Create new address
router.post('/', auth, addressValidation, asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ValidationError(errors.array()[0].msg);
  }
  
  const addressData = {
    customer_id: req.customer.customer_id,
    ...req.body
  };
  
  const addressId = await Address.create(addressData);
  res.status(201).json({ 
    address_id: addressId,
    message: 'Address created successfully' 
  });
}));

// Update address
router.put('/:id', auth, addressValidation, asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new ValidationError(errors.array()[0].msg);
  }
  
  const address = await Address.getById(req.params.id);
  
  if (!address) {
    throw new NotFoundError('Address not found');
  }
  
  // Ensure customer can only update their own addresses
  if (address.customer_id !== req.customer.customer_id) {
    throw new NotFoundError('Address not found');
  }
  
  await Address.update(req.params.id, req.body);
  res.json({ message: 'Address updated successfully' });
}));

// Delete address
router.delete('/:id', auth, asyncHandler(async (req, res) => {
  const address = await Address.getById(req.params.id);
  
  if (!address) {
    throw new NotFoundError('Address not found');
  }
  
  // Ensure customer can only delete their own addresses
  if (address.customer_id !== req.customer.customer_id) {
    throw new NotFoundError('Address not found');
  }
  
  await Address.delete(req.params.id);
  res.json({ message: 'Address deleted successfully' });
}));

module.exports = router;
