-- SQL Queries to View Orders in Database

-- 1. View all orders with customer information
SELECT 
    o.order_id,
    o.order_date,
    CONCAT(c.first_name, ' ', c.last_name) as customer_name,
    c.email,
    o.total_amount,
    o.order_status,
    o.payment_status,
    o.payment_method
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
ORDER BY o.order_date DESC;

-- 2. View order details with items
SELECT 
    o.order_id,
    o.order_date,
    CONCAT(c.first_name, ' ', c.last_name) as customer_name,
    p.product_name,
    oi.quantity,
    oi.unit_price,
    oi.subtotal,
    o.payment_method,
    o.order_status
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
JOIN order_items oi ON o.order_id = oi.order_id
JOIN products p ON oi.product_id = p.product_id
ORDER BY o.order_date DESC, o.order_id;

-- 3. View order summary with item count
SELECT 
    o.order_id,
    o.order_date,
    CONCAT(c.first_name, ' ', c.last_name) as customer_name,
    COUNT(oi.order_item_id) as total_items,
    o.total_amount,
    o.payment_method,
    o.order_status,
    o.payment_status
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
LEFT JOIN order_items oi ON o.order_id = oi.order_id
GROUP BY o.order_id
ORDER BY o.order_date DESC;

-- 4. View specific order details
-- Replace '1' with actual order_id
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
WHERE o.order_id = 1;

-- 5. View items in specific order
-- Replace '1' with actual order_id
SELECT 
    p.product_name,
    p.unit,
    oi.quantity,
    oi.unit_price,
    oi.subtotal
FROM order_items oi
JOIN products p ON oi.product_id = p.product_id
WHERE oi.order_id = 1;

-- 6. View today's orders
SELECT 
    o.order_id,
    TIME(o.order_date) as time,
    CONCAT(c.first_name, ' ', c.last_name) as customer,
    o.total_amount,
    o.payment_method,
    o.order_status
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
WHERE DATE(o.order_date) = CURDATE()
ORDER BY o.order_date DESC;

-- 7. View orders by payment method
SELECT 
    o.payment_method,
    COUNT(*) as order_count,
    SUM(o.total_amount) as total_revenue
FROM orders o
GROUP BY o.payment_method;

-- 8. View pending orders
SELECT 
    o.order_id,
    o.order_date,
    CONCAT(c.first_name, ' ', c.last_name) as customer_name,
    c.phone,
    o.total_amount,
    o.payment_method
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
WHERE o.order_status = 'pending'
ORDER BY o.order_date DESC;

-- 9. View customer order history
-- Replace 'john@example.com' with actual email
SELECT 
    o.order_id,
    o.order_date,
    o.total_amount,
    o.order_status,
    o.payment_method,
    COUNT(oi.order_item_id) as items
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
LEFT JOIN order_items oi ON o.order_id = oi.order_id
WHERE c.email = 'john@example.com'
GROUP BY o.order_id
ORDER BY o.order_date DESC;

-- 10. View best selling products from orders
SELECT 
    p.product_name,
    COUNT(oi.order_item_id) as times_ordered,
    SUM(oi.quantity) as total_quantity,
    SUM(oi.subtotal) as total_revenue
FROM order_items oi
JOIN products p ON oi.product_id = p.product_id
GROUP BY p.product_id
ORDER BY times_ordered DESC;
