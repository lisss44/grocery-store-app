# Grocery Store Backend API

Production-ready REST API for a grocery store e-commerce application built with Node.js, Express, and MySQL.

## 🚀 Features

### Core Features
- ✅ **Authentication & Authorization** - JWT-based auth with role-based access control (RBAC)
- ✅ **Product Management** - Full CRUD operations for products and categories
- ✅ **Shopping Cart** - Add, update, remove items with stock validation
- ✅ **Order Management** - Complete order processing with status tracking
- ✅ **Address Management** - Shipping and billing addresses
- ✅ **Payment Methods** - Cash on Delivery, extensible for more payment gateways

### Production Features
- ✅ **Security** - Helmet.js, rate limiting, input validation
- ✅ **Logging** - Structured logging with Winston
- ✅ **Error Handling** - Centralized error handling with custom error classes
- ✅ **Email Service** - Order confirmations, password reset, welcome emails
- ✅ **File Upload** - Image upload for products with multer
- ✅ **API Documentation** - Swagger/OpenAPI documentation
- ✅ **Testing** - Jest and Supertest setup
- ✅ **Docker Support** - Full containerization with docker-compose
- ✅ **Admin Dashboard** - Complete admin routes with analytics

## 📋 Prerequisites

- Node.js 18+ 
- MySQL 8.0+
- npm or yarn

## 🛠️ Installation

### 1. Clone and Install Dependencies

```bash
cd backend
npm install
```

### 2. Database Setup

```bash
# Create database
mysql -u root -p

CREATE DATABASE grocery_store;
exit;

# Run migrations
mysql -u root -p grocery_store < ../database/01_schema.sql
mysql -u root -p grocery_store < ../database/02_sample_data.sql
mysql -u root -p grocery_store < ../database/03_addresses.sql
```

### 3. Environment Configuration

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Generate a secure JWT secret
JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(64).toString('hex'))")

# Configure email (for Gmail, use App Password)
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

### 4. Create Required Directories

```bash
mkdir -p uploads/products logs
```

### 5. Start the Server

```bash
# Development
npm run dev

# Production
npm start
```

Server will run on http://localhost:5001

## 🐳 Docker Setup

```bash
# Build and run with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f

# Stop containers
docker-compose down
```

## 📚 API Documentation

Once the server is running, visit:
- **Swagger UI**: http://localhost:5001/api-docs
- **Health Check**: http://localhost:5001/api/health

## 🔑 API Endpoints

### Public Routes
- `POST /api/auth/register` - Register new customer
- `POST /api/auth/login` - Login
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/categories` - Get all categories

### Protected Routes (Requires JWT Token)
- `GET /api/cart` - Get cart items
- `POST /api/cart/items` - Add item to cart
- `PUT /api/cart/items/:id` - Update cart item
- `DELETE /api/cart/items/:id` - Remove from cart
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/addresses` - Get user addresses
- `POST /api/addresses` - Add address

### Admin Routes (Requires Admin Token)
- `GET /api/admin/dashboard/stats` - Dashboard statistics
- `GET /api/admin/orders` - All orders
- `PATCH /api/admin/orders/:id/status` - Update order status
- `GET /api/admin/customers` - All customers
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product
- `GET /api/admin/reports/sales` - Sales report
- `GET /api/admin/reports/top-products` - Top selling products
- `POST /api/upload/product` - Upload product image

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm test -- --coverage
```

## 🔒 Security Features

- **Helmet.js** - Sets secure HTTP headers
- **Rate Limiting** - Prevents brute force attacks
  - General API: 100 requests/15 minutes
  - Auth endpoints: 5 requests/15 minutes
  - Order creation: 5 requests/minute
- **JWT Authentication** - Secure token-based auth
- **Input Validation** - express-validator for all inputs
- **SQL Injection Prevention** - Parameterized queries
- **CORS** - Configurable cross-origin requests

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5001 |
| `NODE_ENV` | Environment | development |
| `DB_HOST` | Database host | 127.0.0.1 |
| `DB_USER` | Database user | root |
| `DB_PASSWORD` | Database password | - |
| `DB_NAME` | Database name | grocery_store |
| `JWT_SECRET` | JWT signing secret | (required) |
| `EMAIL_HOST` | SMTP host | smtp.gmail.com |
| `EMAIL_PORT` | SMTP port | 587 |
| `EMAIL_USER` | Email username | - |
| `EMAIL_PASSWORD` | Email password | - |
| `FRONTEND_URL` | Frontend URL | http://localhost:3000 |
| `LOG_LEVEL` | Logging level | info |

## 📊 Logging

Logs are stored in the `logs/` directory:
- `combined.log` - All logs
- `error.log` - Error logs only
- `exceptions.log` - Uncaught exceptions
- `rejections.log` - Unhandled promise rejections

## 🎨 Project Structure

```
backend/
├── src/
│   ├── config/          # Configuration files
│   │   ├── database.js
│   │   ├── logger.js
│   │   ├── multer.js
│   │   └── swagger.js
│   ├── middleware/      # Express middleware
│   │   ├── auth.js
│   │   ├── adminAuth.js
│   │   ├── errorHandler.js
│   │   └── rateLimiter.js
│   ├── models/          # Database models
│   │   ├── addressModel.js
│   │   ├── cartModel.js
│   │   ├── categoryModel.js
│   │   ├── customerModel.js
│   │   ├── orderModel.js
│   │   └── productModel.js
│   ├── routes/          # API routes
│   │   ├── addresses.js
│   │   ├── admin.js
│   │   ├── auth.js
│   │   ├── cart.js
│   │   ├── categories.js
│   │   ├── orders.js
│   │   ├── products.js
│   │   └── upload.js
│   ├── services/        # Business logic
│   │   └── emailService.js
│   ├── utils/           # Utility functions
│   │   └── errors.js
│   ├── __tests__/       # Test files
│   └── server.js        # Application entry point
├── uploads/             # Uploaded files
├── logs/                # Log files
├── .env                 # Environment variables
├── .env.example         # Environment template
├── Dockerfile           # Docker configuration
├── jest.config.js       # Jest configuration
└── package.json
```

## 👤 Admin Account

To create an admin account, you need to manually update the database or create a migration:

```sql
-- Add role column to customers table
ALTER TABLE customers ADD COLUMN role ENUM('customer', 'admin') DEFAULT 'customer';

-- Make a user admin
UPDATE customers SET role = 'admin' WHERE email = 'admin@example.com';
```

Then login with that account to get an admin JWT token.

## 🚀 Deployment

### Production Checklist

- [ ] Change `JWT_SECRET` to a secure random string
- [ ] Configure proper email credentials
- [ ] Set `NODE_ENV=production`
- [ ] Enable HTTPS
- [ ] Configure proper CORS origins
- [ ] Set up database backups
- [ ] Configure reverse proxy (nginx)
- [ ] Set up monitoring (PM2, New Relic, etc.)
- [ ] Review and adjust rate limits
- [ ] Set up log rotation

### Using PM2 (Recommended)

```bash
npm install -g pm2

# Start application
pm2 start src/server.js --name grocery-api

# Monitor
pm2 monit

# View logs
pm2 logs grocery-api

# Restart
pm2 restart grocery-api
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

ISC

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Check MySQL is running
mysql -u root -p

# Verify connection details in .env
```

### Email Not Sending
```bash
# For Gmail, enable "Less secure app access" or use App Password
# https://support.google.com/accounts/answer/185833
```

### Port Already in Use
```bash
# Change PORT in .env or kill the process
lsof -ti:5001 | xargs kill -9
```

## 📞 Support

For issues and questions, please open an issue on GitHub.
