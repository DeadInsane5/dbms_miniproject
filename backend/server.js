import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// --- ADMIN ROUTES ---
app.post('/admins', (req, res) => {
  const { admin_name, admin_role } = req.body;
  const q = "INSERT INTO admin (admin_name, admin_role) VALUES (?, ?)";
  db.query(q, [admin_name, admin_role], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Admin created successfully.");
  });
});

app.get('/admins', (req, res) => {
  const q = "SELECT * FROM admin";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

app.put('/admins/:id', (req, res) => {
  const q = "UPDATE admin SET admin_name = ?, admin_role = ? WHERE admin_id = ?";
  db.query(q, [req.body.admin_name, req.body.admin_role, req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Admin updated successfully.");
  });
});

app.delete('/admins/:id', (req, res) => {
  const q = "DELETE FROM admin WHERE admin_id = ?";
  db.query(q, [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Admin deleted successfully.");
  });
});

// --- WEBSITE ROUTES ---
app.post('/websites', (req, res) => {
  const { website_url, contact_no, admin_id } = req.body;
  const q = "INSERT INTO website (website_url, contact_no, admin_id) VALUES (?, ?, ?)";
  db.query(q, [website_url, contact_no, admin_id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Website created successfully.");
  });
});

app.get('/websites', (req, res) => {
  const q = "SELECT * FROM website";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

app.delete('/websites/:id', (req, res) => {
  const q = "DELETE FROM website WHERE website_id = ?";
  db.query(q, [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Website deleted successfully.");
  });
});

// --- CATEGORY ROUTES ---
app.post('/categories', (req, res) => {
  const { category_name, website_id } = req.body;
  const q = "INSERT INTO category (category_name, website_id) VALUES (?, ?)";
  db.query(q, [category_name, website_id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Category created successfully.");
  });
});

app.get('/categories', (req, res) => {
  const q = "SELECT * FROM category";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

app.delete('/categories/:id', (req, res) => {
  const q = "DELETE FROM category WHERE category_id = ?";
  db.query(q, [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Category deleted successfully.");
  });
});

// --- SUPPLIER ROUTES ---
app.post('/suppliers', (req, res) => {
  const { supplier_name, supplier_address } = req.body;
  const q = "INSERT INTO supplier (supplier_name, supplier_address) VALUES (?, ?)";
  db.query(q, [supplier_name, supplier_address], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Supplier created successfully.");
  });
});

app.get('/suppliers', (req, res) => {
  const q = "SELECT * FROM supplier";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

app.delete('/suppliers/:id', (req, res) => {
  const q = "DELETE FROM supplier WHERE supplier_id = ?";
  db.query(q, [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Supplier deleted successfully.");
  });
});

// Create Product
app.post('/products', (req, res) => {
  const { product_name, product_price, product_category, supplier_id } = req.body;
  const q = "INSERT INTO product (product_name, product_price, product_category, supplier_id) VALUES (?, ?, ?, ?)";
  db.query(q, [product_name, product_price, product_category, supplier_id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Product created successfully.");
  });
});

// Read All Products
app.get('/products', (req, res) => {
  const q = "SELECT * FROM product";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

// Update Product
app.put('/products/:id', (req, res) => {
  const productId = req.params.id;
  const { product_name, product_price } = req.body;
  const q = "UPDATE product SET product_name = ?, product_price = ? WHERE product_id = ?";
  db.query(q, [product_name, product_price, productId], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Product updated successfully.");
  });
});

// Delete Product
app.delete('/products/:id', (req, res) => {
  const productId = req.params.id;
  const q = "DELETE FROM product WHERE product_id = ?";
  db.query(q, [productId], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Product deleted successfully.");
  });
});

// --- CUSTOMER ROUTES ---
app.post('/customers', (req, res) => {
  const { customer_name, customer_address, customer_contact } = req.body;
  const q = "INSERT INTO customer (customer_name, customer_address, customer_contact) VALUES (?, ?, ?)";
  db.query(q, [customer_name, customer_address, customer_contact], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Customer created successfully.");
  });
});

app.get('/customers', (req, res) => {
  const q = "SELECT * FROM customer";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

app.delete('/customers/:id', (req, res) => {
  const q = "DELETE FROM customer WHERE customer_id = ?";
  db.query(q, [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Customer deleted successfully.");
  });
});

// --- CART ROUTES ---
app.post('/carts', (req, res) => {
  const { customer_id } = req.body;
  const q = "INSERT INTO cart (customer_id) VALUES (?)";
  db.query(q, [customer_id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Cart created successfully.");
  });
});

app.get('/carts', (req, res) => {
  const q = "SELECT * FROM cart";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

app.delete('/carts/:id', (req, res) => {
  const q = "DELETE FROM cart WHERE cart_id = ?";
  db.query(q, [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Cart deleted successfully.");
  });
});

// --- ORDER ROUTES ---
app.post('/orders', (req, res) => {
  const { customer_id } = req.body;
  const q = "INSERT INTO orders (customer_id) VALUES (?)";
  db.query(q, [customer_id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Order created successfully.");
  });
});

app.get('/orders', (req, res) => {
  const q = "SELECT * FROM orders";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

app.delete('/orders/:id', (req, res) => {
  const q = "DELETE FROM orders WHERE order_id = ?";
  db.query(q, [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Order deleted successfully.");
  });
});

// --- PAYMENT ROUTES ---
app.post('/payments', (req, res) => {
  const { payment_amount, order_id } = req.body;
  const q = "INSERT INTO payment (payment_amount, order_id) VALUES (?, ?)";
  db.query(q, [payment_amount, order_id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Payment recorded successfully.");
  });
});

app.get('/payments', (req, res) => {
  const q = "SELECT * FROM payment";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

app.delete('/payments/:id', (req, res) => {
  const q = "DELETE FROM payment WHERE payment_id = ?";
  db.query(q, [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Payment deleted successfully.");
  });
});

// --- TRACKING ROUTES ---
app.post('/tracking', (req, res) => {
  const { courier_name, order_id } = req.body;
  const q = "INSERT INTO tracking (courier_name, order_id) VALUES (?, ?)";
  db.query(q, [courier_name, order_id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Tracking info added successfully.");
  });
});

app.get('/tracking', (req, res) => {
  const q = "SELECT * FROM tracking";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

app.delete('/tracking/:id', (req, res) => {
  const q = "DELETE FROM tracking WHERE tracking_id = ?";
  db.query(q, [req.params.id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Tracking deleted successfully.");
  });
});

// --- JUNCTION TABLES: CART ITEMS ---
app.post('/cart-items', (req, res) => {
  const { cart_quantity, cart_id, product_id } = req.body;
  const q = "INSERT INTO cart_items (cart_quantity, cart_id, product_id) VALUES (?, ?, ?)";
  db.query(q, [cart_quantity, cart_id, product_id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Item added to cart.");
  });
});

app.get('/cart-items', (req, res) => {
  const q = "SELECT * FROM cart_items";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

// --- JUNCTION TABLES: ORDER ITEMS ---
app.post('/order-items', (req, res) => {
  const { order_quantity, price_at_purchase, order_id, product_id } = req.body;
  const q = "INSERT INTO order_items (order_quantity, price_at_purchase, order_id, product_id) VALUES (?, ?, ?, ?)";
  db.query(q, [order_quantity, price_at_purchase, order_id, product_id], (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json("Item added to order.");
  });
});

app.get('/order-items', (req, res) => {
  const q = "SELECT * FROM order_items";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    return res.json(data);
  });
});

app.listen(5000, () => console.log("Backend running on port 5000"));
