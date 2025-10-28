const nodemailer = require('nodemailer');
const logger = require('../config/logger');

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: process.env.EMAIL_PORT || 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

// Verify transporter configuration
transporter.verify((error, success) => {
  if (error) {
    logger.error('Email transporter verification failed:', error);
  } else {
    logger.info('Email service is ready');
  }
});

const emailService = {
  // Send welcome email
  sendWelcomeEmail: async (email, name) => {
    try {
      const mailOptions = {
        from: `"${process.env.APP_NAME || 'Grocery Store'}" <${process.env.EMAIL_FROM}>`,
        to: email,
        subject: 'Welcome to Our Grocery Store!',
        html: `
          <h1>Welcome, ${name}!</h1>
          <p>Thank you for registering with us. We're excited to have you on board!</p>
          <p>Start shopping for fresh groceries and enjoy great deals.</p>
          <p>Best regards,<br>The Grocery Store Team</p>
        `
      };

      await transporter.sendMail(mailOptions);
      logger.info(`Welcome email sent to ${email}`);
    } catch (error) {
      logger.error('Error sending welcome email:', error);
      // Don't throw error - email failure shouldn't break registration
    }
  },

  // Send order confirmation email
  sendOrderConfirmation: async (email, orderData) => {
    try {
      const { order_id, total_amount, items } = orderData;
      
      const itemsList = items.map(item => 
        `<li>${item.product_name} - Quantity: ${item.quantity} - $${item.subtotal.toFixed(2)}</li>`
      ).join('');

      const mailOptions = {
        from: `"${process.env.APP_NAME || 'Grocery Store'}" <${process.env.EMAIL_FROM}>`,
        to: email,
        subject: `Order Confirmation #${order_id}`,
        html: `
          <h1>Order Confirmation</h1>
          <p>Thank you for your order!</p>
          <h2>Order #${order_id}</h2>
          <h3>Order Details:</h3>
          <ul>${itemsList}</ul>
          <p><strong>Total: $${total_amount.toFixed(2)}</strong></p>
          <p>We'll notify you when your order is ready for delivery.</p>
          <p>Best regards,<br>The Grocery Store Team</p>
        `
      };

      await transporter.sendMail(mailOptions);
      logger.info(`Order confirmation email sent to ${email} for order ${order_id}`);
    } catch (error) {
      logger.error('Error sending order confirmation:', error);
    }
  },

  // Send password reset email
  sendPasswordReset: async (email, resetToken) => {
    try {
      const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
      
      const mailOptions = {
        from: `"${process.env.APP_NAME || 'Grocery Store'}" <${process.env.EMAIL_FROM}>`,
        to: email,
        subject: 'Password Reset Request',
        html: `
          <h1>Password Reset</h1>
          <p>You requested a password reset. Click the link below to reset your password:</p>
          <p><a href="${resetUrl}">Reset Password</a></p>
          <p>This link will expire in 1 hour.</p>
          <p>If you didn't request this, please ignore this email.</p>
          <p>Best regards,<br>The Grocery Store Team</p>
        `
      };

      await transporter.sendMail(mailOptions);
      logger.info(`Password reset email sent to ${email}`);
    } catch (error) {
      logger.error('Error sending password reset email:', error);
      throw error; // Throw for password reset as it's critical
    }
  },

  // Send order status update
  sendOrderStatusUpdate: async (email, orderData) => {
    try {
      const { order_id, order_status } = orderData;
      
      const statusMessages = {
        processing: 'Your order is being processed',
        shipped: 'Your order has been shipped',
        delivered: 'Your order has been delivered',
        cancelled: 'Your order has been cancelled'
      };

      const mailOptions = {
        from: `"${process.env.APP_NAME || 'Grocery Store'}" <${process.env.EMAIL_FROM}>`,
        to: email,
        subject: `Order #${order_id} - ${statusMessages[order_status]}`,
        html: `
          <h1>Order Status Update</h1>
          <p>${statusMessages[order_status]}</p>
          <p>Order #${order_id}</p>
          <p>Best regards,<br>The Grocery Store Team</p>
        `
      };

      await transporter.sendMail(mailOptions);
      logger.info(`Status update email sent to ${email} for order ${order_id}`);
    } catch (error) {
      logger.error('Error sending order status update:', error);
    }
  }
};

module.exports = emailService;
