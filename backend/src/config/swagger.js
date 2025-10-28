const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Grocery Store API',
      version: '1.0.0',
      description: 'REST API for Grocery Store application',
      contact: {
        name: 'API Support',
        email: 'support@grocerystore.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:5001',
        description: 'Development server'
      },
      {
        url: 'https://api.grocerystore.com',
        description: 'Production server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        Product: {
          type: 'object',
          properties: {
            product_id: { type: 'integer' },
            product_name: { type: 'string' },
            description: { type: 'string' },
            category_id: { type: 'integer' },
            price: { type: 'number' },
            stock_quantity: { type: 'integer' },
            unit: { type: 'string' },
            image_url: { type: 'string' },
            is_active: { type: 'boolean' }
          }
        },
        Order: {
          type: 'object',
          properties: {
            order_id: { type: 'integer' },
            customer_id: { type: 'integer' },
            order_date: { type: 'string', format: 'date-time' },
            total_amount: { type: 'number' },
            order_status: { type: 'string', enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'] },
            payment_status: { type: 'string', enum: ['pending', 'completed', 'failed', 'refunded'] },
            payment_method: { type: 'string' }
          }
        },
        Customer: {
          type: 'object',
          properties: {
            customer_id: { type: 'integer' },
            first_name: { type: 'string' },
            last_name: { type: 'string' },
            email: { type: 'string', format: 'email' },
            phone: { type: 'string' }
          }
        },
        Address: {
          type: 'object',
          properties: {
            address_id: { type: 'integer' },
            customer_id: { type: 'integer' },
            address_type: { type: 'string', enum: ['shipping', 'billing'] },
            street_address: { type: 'string' },
            city: { type: 'string' },
            state: { type: 'string' },
            postal_code: { type: 'string' },
            country: { type: 'string' },
            is_default: { type: 'boolean' }
          }
        },
        Error: {
          type: 'object',
          properties: {
            status: { type: 'string' },
            message: { type: 'string' }
          }
        }
      }
    },
    tags: [
      { name: 'Auth', description: 'Authentication endpoints' },
      { name: 'Products', description: 'Product management' },
      { name: 'Categories', description: 'Category management' },
      { name: 'Cart', description: 'Shopping cart operations' },
      { name: 'Orders', description: 'Order management' },
      { name: 'Addresses', description: 'Address management' },
      { name: 'Admin', description: 'Admin dashboard and management' },
      { name: 'Upload', description: 'File upload endpoints' }
    ]
  },
  apis: ['./src/routes/*.js'] // Path to API docs
};

const specs = swaggerJsdoc(options);

module.exports = { specs, swaggerUi };
