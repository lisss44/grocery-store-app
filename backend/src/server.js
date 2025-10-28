const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

const logger = require('./config/logger');
const { errorHandler } = require('./middleware/errorHandler');
const { apiLimiter, authLimiter, orderLimiter } = require('./middleware/rateLimiter');
const { specs, swaggerUi } = require('./config/swagger');

const app = express();
const PORT = process.env.PORT || 5000;

app.set('trust proxy', 1);

app.use(helmet());

app.use(cors());

const morganFormat = process.env.NODE_ENV === 'production' ? 'combined' : 'dev';
app.use(morgan(morganFormat, {
  stream: { write: (message) => logger.info(message.trim()) }
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

app.use('/api', apiLimiter);

app.use('/api/products', require('./routes/products'));
app.use('/api/categories', require('./routes/categories'));

app.use('/api/auth', authLimiter, require('./routes/auth'));

app.use('/api/cart', require('./routes/cart'));
app.use('/api/addresses', require('./routes/addresses'));

app.use('/api/orders', orderLimiter, require('./routes/orders'));

app.use('/api/admin', require('./routes/admin'));

app.use('/api/upload', require('./routes/upload'));

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Grocery Store API is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use(errorHandler);

process.on('SIGTERM', () => {
  logger.info('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    logger.info('HTTP server closed');
  });
});

const server = app.listen(PORT, () => {
  logger.info(`Server is running on port ${PORT}`);
  logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
