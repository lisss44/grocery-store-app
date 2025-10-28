const request = require('supertest');
const express = require('express');
const productsRouter = require('../routes/products');

// Mock the database
jest.mock('../config/database');
jest.mock('../models/productModel');

const Product = require('../models/productModel');

// Create a test app
const app = express();
app.use(express.json());
app.use('/api/products', productsRouter);

describe('Products API', () => {
  describe('GET /api/products', () => {
    it('should return all products', async () => {
      const mockProducts = [
        {
          product_id: 1,
          product_name: 'Apple',
          price: 2.99,
          stock_quantity: 100
        },
        {
          product_id: 2,
          product_name: 'Banana',
          price: 1.99,
          stock_quantity: 150
        }
      ];

      Product.getAll = jest.fn().mockResolvedValue(mockProducts);

      const response = await request(app)
        .get('/api/products')
        .expect(200);

      expect(response.body).toEqual(mockProducts);
      expect(Product.getAll).toHaveBeenCalled();
    });

    it('should handle errors', async () => {
      Product.getAll = jest.fn().mockRejectedValue(new Error('Database error'));

      const response = await request(app)
        .get('/api/products')
        .expect(500);

      expect(response.body).toHaveProperty('error');
    });
  });

  describe('GET /api/products/:id', () => {
    it('should return a product by id', async () => {
      const mockProduct = {
        product_id: 1,
        product_name: 'Apple',
        price: 2.99,
        stock_quantity: 100
      };

      Product.getById = jest.fn().mockResolvedValue(mockProduct);

      const response = await request(app)
        .get('/api/products/1')
        .expect(200);

      expect(response.body).toEqual(mockProduct);
      expect(Product.getById).toHaveBeenCalledWith('1');
    });

    it('should return 404 if product not found', async () => {
      Product.getById = jest.fn().mockResolvedValue(null);

      const response = await request(app)
        .get('/api/products/999')
        .expect(404);

      expect(response.body).toHaveProperty('error');
    });
  });
});
