-- 0. Create database
CREATE DATABASE IF NOT EXISTS ecommerce_db;
USE ecommerce_db;

-- 1. Table admin
CREATE TABLE admin (
  admin_id  INT PRIMARY KEY AUTO_INCREMENT,
  admin_name VARCHAR(100) NOT NULL UNIQUE,
  admin_role VARCHAR(20)
);

-- 2. Table website
CREATE TABLE website (
  website_id INT PRIMARY KEY AUTO_INCREMENT,
  website_url VARCHAR(255) NOT NULL UNIQUE,
  contact_no VARCHAR(20),
  admin_id INT,
  FOREIGN KEY(admin_id) REFERENCES admin(admin_id)
);

-- 3. Table category
CREATE TABLE category (
  category_id INT PRIMARY KEY AUTO_INCREMENT,
  category_name VARCHAR(20) NOT NULL,
  website_id INT,
  FOREIGN KEY(website_id) REFERENCES website(website_id)
);

-- 4. Table supplier
CREATE TABLE supplier (
  supplier_id INT PRIMARY KEY AUTO_INCREMENT,
  supplier_name VARCHAR(100) NOT NULL,
  supplier_address VARCHAR(255)
);

-- 5. Table product
CREATE TABLE product (
  product_id INT PRIMARY KEY AUTO_INCREMENT,
  product_name VARCHAR(100) NOT NULL,
  product_price DECIMAL(10, 2) NOT NULL,
  product_category INT,
  supplier_id INT,
  FOREIGN KEY(product_category) REFERENCES category(category_id),
  FOREIGN KEY(supplier_id) REFERENCES supplier(supplier_id)
);

-- 6. Table customer
CREATE TABLE customer (
  customer_id INT PRIMARY KEY AUTO_INCREMENT,
  customer_name VARCHAR(100) NOT NULL,
  customer_address VARCHAR(255),
  customer_contact VARCHAR(20) UNIQUE
);

-- 7. Table cart
CREATE TABLE cart (
  cart_id INT PRIMARY KEY AUTO_INCREMENT,
  customer_id INT,
  FOREIGN KEY(customer_id) REFERENCES customer(customer_id)
);

-- 8. Table orders
CREATE TABLE orders (
  order_id INT PRIMARY KEY AUTO_INCREMENT,
  order_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  customer_id INT,
  FOREIGN KEY(customer_id) REFERENCES customer(customer_id)
);

-- 9. Table payment
CREATE TABLE payment (
  payment_id INT PRIMARY KEY AUTO_INCREMENT,
  payment_amount DECIMAL(10, 2),
  payment_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  order_id INT,
  FOREIGN KEY(order_id) REFERENCES orders(order_id)
);

-- 10. Table tracking
CREATE TABLE tracking (
  tracking_id INT PRIMARY KEY AUTO_INCREMENT,
  courier_name VARCHAR(100),
  order_id INT,
  FOREIGN KEY(order_id) REFERENCES orders(order_id)
);

-- 11. Junction Table order_items
CREATE TABLE order_items (
  order_quantity INT NOT NULL DEFAULT 1,
  price_at_purchase DECIMAL(10, 2) NOT NULL,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  PRIMARY KEY (order_id, product_id),
  FOREIGN KEY(order_id) REFERENCES orders(order_id),
  FOREIGN KEY(product_id) REFERENCES product(product_id)
);

-- 12. Junction Table cart_items
CREATE TABLE cart_items (
  cart_quantity INT NOT NULL DEFAULT 1,
  cart_id INT NOT NULL,
  product_id INT NOT NULL,
  PRIMARY KEY (cart_id, product_id),
  FOREIGN KEY(cart_id) REFERENCES cart(cart_id),
  FOREIGN KEY(product_id) REFERENCES product(product_id)
);
