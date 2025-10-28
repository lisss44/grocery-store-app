#!/bin/bash

# View Orders Script for Grocery Store Database
# Usage: ./view-orders.sh [command]

DB_NAME="grocery_store"
DB_USER="root"

case "$1" in
  all)
    echo "=== All Orders ==="
    mysql -u $DB_USER $DB_NAME -e "
      SELECT 
        o.order_id,
        DATE_FORMAT(o.order_date, '%Y-%m-%d %H:%i') as date,
        CONCAT(c.first_name, ' ', c.last_name) as customer,
        o.total_amount as total,
        o.payment_method as payment,
        o.order_status as status
      FROM orders o
      JOIN customers c ON o.customer_id = c.customer_id
      ORDER BY o.order_date DESC;
    "
    ;;
    
  today)
    echo "=== Today's Orders ==="
    mysql -u $DB_USER $DB_NAME -e "
      SELECT 
        o.order_id,
        TIME(o.order_date) as time,
        CONCAT(c.first_name, ' ', c.last_name) as customer,
        o.total_amount as total,
        o.payment_method as payment
      FROM orders o
      JOIN customers c ON o.customer_id = c.customer_id
      WHERE DATE(o.order_date) = CURDATE()
      ORDER BY o.order_date DESC;
    "
    ;;
    
  pending)
    echo "=== Pending Orders ==="
    mysql -u $DB_USER $DB_NAME -e "
      SELECT 
        o.order_id,
        DATE_FORMAT(o.order_date, '%Y-%m-%d %H:%i') as date,
        CONCAT(c.first_name, ' ', c.last_name) as customer,
        c.phone,
        o.total_amount as total,
        o.payment_method as payment
      FROM orders o
      JOIN customers c ON o.customer_id = c.customer_id
      WHERE o.order_status = 'pending'
      ORDER BY o.order_date DESC;
    "
    ;;
    
  details)
    if [ -z "$2" ]; then
      echo "Usage: ./view-orders.sh details [order_id]"
      exit 1
    fi
    
    echo "=== Order #$2 Details ==="
    mysql -u $DB_USER $DB_NAME -e "
      SELECT 
        o.order_id,
        DATE_FORMAT(o.order_date, '%Y-%m-%d %H:%i:%s') as order_date,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        c.email,
        c.phone,
        o.total_amount,
        o.order_status,
        o.payment_status,
        o.payment_method
      FROM orders o
      JOIN customers c ON o.customer_id = c.customer_id
      WHERE o.order_id = $2;
    "
    
    echo ""
    echo "=== Order Items ==="
    mysql -u $DB_USER $DB_NAME -e "
      SELECT 
        p.product_name,
        oi.quantity,
        oi.unit_price,
        oi.subtotal
      FROM order_items oi
      JOIN products p ON oi.product_id = p.product_id
      WHERE oi.order_id = $2;
    "
    ;;
    
  stats)
    echo "=== Order Statistics ==="
    mysql -u $DB_USER $DB_NAME -e "
      SELECT 
        COUNT(*) as total_orders,
        SUM(total_amount) as total_revenue,
        AVG(total_amount) as avg_order_value,
        MAX(total_amount) as highest_order
      FROM orders;
    "
    
    echo ""
    echo "=== Orders by Payment Method ==="
    mysql -u $DB_USER $DB_NAME -e "
      SELECT 
        payment_method,
        COUNT(*) as count,
        SUM(total_amount) as revenue
      FROM orders
      GROUP BY payment_method;
    "
    ;;
    
  *)
    echo "Grocery Store - View Orders"
    echo ""
    echo "Usage: ./view-orders.sh [command]"
    echo ""
    echo "Commands:"
    echo "  all       - View all orders"
    echo "  today     - View today's orders"
    echo "  pending   - View pending orders"
    echo "  details   - View order details (requires order_id)"
    echo "  stats     - View order statistics"
    echo ""
    echo "Examples:"
    echo "  ./view-orders.sh all"
    echo "  ./view-orders.sh details 1"
    echo "  ./view-orders.sh today"
    ;;
esac
