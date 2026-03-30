-- Seed Data for E-Commerce DBMS

USE ecommerce_db;

-- 1. admin
INSERT INTO admin (admin_name, admin_role) VALUES 
('Alice Smith', 'SuperAdmin'),
('Bob Jones', 'Manager');

-- 2. website
INSERT INTO website (website_url, contact_no, admin_id) VALUES 
('https://mystore.com', '123-456-7890', 1),
('https://techshop.net', '987-654-3210', 2);

-- 3. category
INSERT INTO category (category_name, website_id) VALUES 
('Electronics', 1),
('Clothing', 1),
('Books', 2);

-- 4. supplier
INSERT INTO supplier (supplier_name, supplier_address) VALUES 
('Global Tech Inc', '123 Silicon Valley, CA'),
('Fashion Hub', '456 Seventh Ave, NY'),
('Book Barn', '789 Library Lane, OR');

-- 5. product
INSERT INTO product (product_name, product_price, product_category, supplier_id) VALUES 
('Smartphone', 699.99, 1, 1),
('Laptop', 1200.50, 1, 1),
('T-Shirt', 19.99, 2, 2),
('Jeans', 49.95, 2, 2),
('Python Crash Course', 35.00, 3, 3);

-- 6. customer
INSERT INTO customer (customer_name, customer_address, customer_contact) VALUES 
('Charlie Brown', '101 Pine St, Minneapolis', '555-0101'),
('Dana White', '202 Oak Rd, Las Vegas', '555-0202');

-- 7. cart
INSERT INTO cart (customer_id) VALUES (1), (2);

-- 8. orders
INSERT INTO orders (customer_id) VALUES (1), (2);

-- 9. payment
INSERT INTO payment (payment_amount, order_id) VALUES 
(719.98, 1),
(35.00, 2);

-- 10. tracking
INSERT INTO tracking (courier_name, order_id) VALUES 
('FedEx', 1),
('UPS', 2);

-- 11. order_items
INSERT INTO order_items (order_quantity, price_at_purchase, order_id, product_id) VALUES 
(1, 699.99, 1, 1),
(1, 19.99, 1, 3),
(1, 35.00, 2, 5);

-- 12. cart_items
INSERT INTO cart_items (cart_quantity, cart_id, product_id) VALUES 
(2, 1, 4),
(1, 2, 5);
