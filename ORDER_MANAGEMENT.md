# Order Management Guide

## Overview
The grocery store application now has a fully functional cart and order system with Cash on Delivery payment support.

## Features

### ✅ Shopping Cart
- Add/remove items
- Update quantities
- Real-time price calculation
- Stock validation
- Persistent cart (until checkout)

### ✅ Payment Methods
- **Cash on Delivery** (default)
- **Credit Card** (coming soon)

### ✅ Order Processing
- Orders stored in database
- Automatic stock updates
- Order tracking with statuses
- Customer order history

## Viewing Orders in Database

### Method 1: Command Line Script (Recommended)

```bash
# View all orders
./view-orders.sh all

# View today's orders
./view-orders.sh today

# View pending orders
./view-orders.sh pending

# View specific order details
./view-orders.sh details 1

# View order statistics
./view-orders.sh stats
```

### Method 2: Direct MySQL Queries

```bash
# Connect to MySQL
mysql -u root grocery_store

# View all orders
SELECT * FROM orders;

# View order with customer info
SELECT 
  o.order_id,
  o.order_date,
  CONCAT(c.first_name, ' ', c.last_name) as customer,
  o.total_amount,
  o.payment_method,
  o.order_status
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id;

# View order items
SELECT * FROM order_items WHERE order_id = 1;
```

### Method 3: SQL File Queries

```bash
# Run any query from VIEW_ORDERS.sql
mysql -u root grocery_store < VIEW_ORDERS.sql
```

## Database Schema

### Orders Table
- `order_id` - Unique order identifier
- `customer_id` - Customer who placed the order
- `order_date` - When order was placed
- `total_amount` - Total order value
- `order_status` - pending, processing, shipped, delivered, cancelled
- `payment_status` - pending, completed, failed, refunded
- `payment_method` - cash_on_delivery, credit_card
- `shipping_address_id` - Delivery address (nullable)
- `billing_address_id` - Billing address (nullable)

### Order Items Table
- `order_item_id` - Unique item identifier
- `order_id` - Associated order
- `product_id` - Product ordered
- `quantity` - Number of items
- `unit_price` - Price at time of order
- `subtotal` - quantity × unit_price

## Order Status Flow

1. **Pending** - Order placed, awaiting processing
2. **Processing** - Order being prepared
3. **Shipped** - Order on the way
4. **Delivered** - Order received by customer
5. **Cancelled** - Order cancelled

## Payment Methods

### Cash on Delivery (COD)
- Selected by default
- Payment collected at delivery
- Payment status: pending → completed (upon delivery)

### Credit Card (Coming Soon)
- Online payment processing
- Immediate payment verification
- Payment status: pending → completed (instantly)

## Testing the Cart & Orders

### 1. Add Items to Cart
```bash
# Login first
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'

# Add to cart (use token from login)
curl -X POST http://localhost:5001/api/cart/items \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"product_id":1,"quantity":2}'
```

### 2. View Cart
```bash
curl http://localhost:5001/api/cart \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 3. Place Order
```bash
curl -X POST http://localhost:5001/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"payment_method":"cash_on_delivery"}'
```

### 4. View Orders
```bash
curl http://localhost:5001/api/orders \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Frontend Usage

### Shopping Flow
1. Browse products at `/`
2. Click "Add to Cart" on any product
3. View cart at `/cart`
4. Select payment method (COD or Credit Card)
5. Click "Place Order"
6. View order confirmation
7. Check order history at `/orders`

### Cart Features
- Real-time quantity updates
- Remove items
- Price calculation
- Stock availability check
- Payment method selection
- Order total display

## Order Statistics

View order statistics with:
```bash
./view-orders.sh stats
```

This shows:
- Total number of orders
- Total revenue
- Average order value
- Highest order amount
- Orders by payment method

## Troubleshooting

### Cart not saving items?
- Make sure you're logged in
- Check authentication token is valid

### Order not being created?
- Verify cart has items
- Check backend logs: `tail -f /tmp/backend.log`
- Verify database connection

### Can't view orders?
```bash
# Check if orders exist
mysql -u root grocery_store -e "SELECT COUNT(*) FROM orders;"

# Check database connection
mysql -u root -e "SHOW DATABASES;"
```

## API Endpoints

### Cart
- `GET /api/cart` - Get cart items
- `POST /api/cart/items` - Add item to cart
- `PUT /api/cart/items/:productId` - Update quantity
- `DELETE /api/cart/items/:productId` - Remove item
- `DELETE /api/cart` - Clear cart

### Orders
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get order details
- `POST /api/orders` - Create order from cart
- `PATCH /api/orders/:id/status` - Update order status (admin)

## Notes

- Orders are automatically created from cart items
- Cart is cleared after successful order
- Stock is automatically updated when order is placed
- All orders are saved with timestamps
- Payment method can be changed before checkout
- Order history persists for all users
