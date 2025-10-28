const express = require('express');
const router = express.Router();
const upload = require('../config/multer');
const { adminAuth } = require('../middleware/adminAuth');
const { asyncHandler } = require('../middleware/errorHandler');
const path = require('path');
const fs = require('fs').promises;

// Upload product image (admin only)
router.post('/product', adminAuth, upload.single('image'), asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  // Return the URL path to the uploaded image
  const imageUrl = `/uploads/products/${req.file.filename}`;
  
  res.status(201).json({
    message: 'Image uploaded successfully',
    imageUrl,
    filename: req.file.filename
  });
}));

// Delete product image (admin only)
router.delete('/product/:filename', adminAuth, asyncHandler(async (req, res) => {
  const { filename } = req.params;
  const filePath = path.join(__dirname, '../../uploads/products', filename);

  try {
    await fs.unlink(filePath);
    res.json({ message: 'Image deleted successfully' });
  } catch (error) {
    if (error.code === 'ENOENT') {
      return res.status(404).json({ error: 'Image not found' });
    }
    throw error;
  }
}));

module.exports = router;
