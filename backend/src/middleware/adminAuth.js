const jwt = require('jsonwebtoken');
const { AuthorizationError, AuthenticationError } = require('../utils/errors');

const adminAuth = (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      throw new AuthenticationError('Authentication required');
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    
    // Check if user has admin role
    if (decoded.role !== 'admin') {
      throw new AuthorizationError('Admin access required');
    }
    
    req.admin = decoded;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      next(new AuthenticationError('Invalid token'));
    } else if (error.name === 'TokenExpiredError') {
      next(new AuthenticationError('Token expired'));
    } else {
      next(error);
    }
  }
};

// Middleware to check specific permissions
const checkPermission = (permission) => {
  return (req, res, next) => {
    if (!req.admin) {
      return next(new AuthenticationError('Authentication required'));
    }
    
    // In a full implementation, check admin.permissions array
    // For now, all admins have all permissions
    next();
  };
};

module.exports = { adminAuth, checkPermission };
