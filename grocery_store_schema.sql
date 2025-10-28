-- Grocery Store Database Schema

-- Drop database if exists and create new one
DROP DATABASE IF EXISTS grocery_store;
CREATE DATABASE grocery_store;
USE grocery_store;

-- Categories table
CREATE TABLE categories (
    category_id INT PRIMARY KEY AUTO_INCREMENT,
    category_name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE products (
    product_id INT PRIMARY KEY AUTO_INCREMENT,
    product_name VARCHAR(200) NOT NULL,
    description TEXT,
    category_id INT,
    price DECIMAL(10, 2) NOT NULL,
    stock_quantity INT DEFAULT 0,
    unit VARCHAR(50), -- e.g., 'kg', 'lbs', 'piece', 'dozen'
    image_url VARCHAR(500),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE SET NULL
);

-- Customers table
CREATE TABLE customers (
    customer_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Addresses table
CREATE TABLE addresses (
    address_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT NOT NULL,
    address_type ENUM('billing', 'shipping') NOT NULL,
    street_address VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100),
    postal_code VARCHAR(20) NOT NULL,
    country VARCHAR(100) NOT NULL,
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id) ON DELETE CASCADE
);

-- Orders table
CREATE TABLE orders (
    order_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT NOT NULL,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_amount DECIMAL(10, 2) NOT NULL,
    order_status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    shipping_address_id INT,
    billing_address_id INT,
    payment_method VARCHAR(50),
    payment_status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id) ON DELETE CASCADE,
    FOREIGN KEY (shipping_address_id) REFERENCES addresses(address_id),
    FOREIGN KEY (billing_address_id) REFERENCES addresses(address_id)
);

-- Order Items table
CREATE TABLE order_items (
    order_item_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(product_id)
);

-- Shopping Cart table
CREATE TABLE shopping_cart (
    cart_id INT PRIMARY KEY AUTO_INCREMENT,
    customer_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE,
    UNIQUE KEY unique_cart_item (customer_id, product_id)
);

-- Reviews table
CREATE TABLE reviews (
    review_id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT NOT NULL,
    customer_id INT NOT NULL,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    review_text TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id) ON DELETE CASCADE
);

-- Insert sample categories
INSERT INTO categories (category_name, description) VALUES
('Fruits & Vegetables', 'Fresh produce including fruits and vegetables'),
('Dairy & Eggs', 'Milk, cheese, yogurt, eggs, and other dairy products'),
('Meat & Seafood', 'Fresh and frozen meat, poultry, and seafood'),
('Bakery', 'Bread, pastries, cakes, and baked goods'),
('Pantry Staples', 'Rice, pasta, canned goods, and dry goods'),
('Beverages', 'Soft drinks, juices, water, and other beverages'),
('Snacks', 'Chips, cookies, candy, and other snack items'),
('Frozen Foods', 'Frozen meals, vegetables, and desserts');

-- Insert sample products
INSERT INTO products (product_name, description, category_id, price, stock_quantity, unit, image_url) VALUES
('Organic Bananas', 'Fresh organic bananas', 1, 2.99, 150, 'lbs', 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400'),
('Whole Milk', 'Fresh whole milk', 2, 4.49, 80, 'gallon', 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400'),
('Chicken Breast', 'Boneless skinless chicken breast', 3, 8.99, 50, 'lbs', 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400'),
('Sourdough Bread', 'Freshly baked sourdough bread', 4, 5.99, 30, 'loaf', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400'),
('Jasmine Rice', 'Premium jasmine rice', 5, 12.99, 100, '5lbs bag', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400'),
('Orange Juice', 'Fresh squeezed orange juice', 6, 6.99, 60, 'half gallon', 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400'),
('Potato Chips', 'Original flavor potato chips', 7, 3.99, 120, 'bag', 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400'),
('Frozen Pizza', 'Pepperoni frozen pizza', 8, 9.99, 40, 'piece', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400');
