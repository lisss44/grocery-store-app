# Grocery Store Application

A full-stack e-commerce application for grocery shopping built with Node.js, Express, MySQL, and React.

## Features

- **Product Management**: Browse products by category with search and filtering
- **Shopping Cart**: Add/remove items, update quantities
- **User Authentication**: Register and login with JWT tokens
- **Order Management**: Place orders and view order history
- **Responsive Design**: Mobile-friendly interface

## Tech Stack

### Backend
- Node.js & Express.js
- MySQL database
- JWT authentication
- Bcrypt for password hashing

### Frontend
- React 18
- React Router for navigation
- Axios for API calls
- CSS3 for styling

## Prerequisites

- Node.js (v14 or higher)
- MySQL (v8 or higher)
- npm or yarn

## Installation & Setup

### 1. Database Setup

First, create the MySQL database:

```bash
mysql -u root -p < grocery_store_schema.sql
```

This will create the `grocery_store` database with all tables and sample data.

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your MySQL credentials
# Update DB_PASSWORD and JWT_SECRET
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file (optional, uses localhost:5000 by default)
cp .env.example .env
```

## Running the Application

### Start Backend Server

```bash
cd backend
npm run dev
```

The API will run on http://localhost:5000

### Start Frontend Development Server

```bash
cd frontend
npm start
```

The React app will run on http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get category by ID

### Cart (requires authentication)
- `GET /api/cart` - Get cart items
- `POST /api/cart/items` - Add item to cart
- `PUT /api/cart/items/:productId` - Update item quantity
- `DELETE /api/cart/items/:productId` - Remove item from cart
- `DELETE /api/cart` - Clear cart

### Orders (requires authentication)
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create order from cart
- `PATCH /api/orders/:id/status` - Update order status (admin)

## Database Schema

The database includes the following tables:
- **categories** - Product categories
- **products** - Grocery products
- **customers** - User accounts
- **addresses** - Customer addresses
- **orders** - Order records
- **order_items** - Order line items
- **shopping_cart** - Shopping cart items
- **reviews** - Product reviews

## Default Sample Data

The schema includes 8 product categories and 8 sample products to get started.

## Project Structure

```
grocery-store-app/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── models/
│   │   │   ├── productModel.js
│   │   │   ├── categoryModel.js
│   │   │   ├── customerModel.js
│   │   │   ├── orderModel.js
│   │   │   └── cartModel.js
│   │   ├── routes/
│   │   │   ├── products.js
│   │   │   ├── categories.js
│   │   │   ├── auth.js
│   │   │   ├── cart.js
│   │   │   └── orders.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── ProductList.js
│   │   │   ├── Cart.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Orders.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── .env.example
│   └── package.json
├── grocery_store_schema.sql
└── README.md
```

## Development Notes

- The frontend uses localStorage to persist JWT tokens
- All authenticated routes require Bearer token in Authorization header
- Passwords are hashed using bcrypt before storage
- Cart items are automatically cleared when an order is placed
- Product stock is automatically updated when orders are placed

## Future Enhancements

- Payment gateway integration
- Order tracking and notifications
- Product search functionality
- Admin dashboard
- Product image upload
- Wishlist feature
- Product reviews and ratings display
- Email notifications
- Shipping cost calculation

## License

MIT
