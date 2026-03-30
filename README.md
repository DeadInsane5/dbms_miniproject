# E-Commerce Management System

A full-stack e-commerce management system built with React, Node.js (Express), and MySQL. This project features a clean management interface for entities like products, categories, suppliers, and more.

## Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16.0.0 or higher)
- [MySQL Server](https://dev.mysql.com/downloads/installer/) (v8.0 or higher)
- [Git](https://git-scm.com/)

---

## Step 1: Clone the Repository

Clone the project from GitHub and navigate into the project directory:

```bash
git clone https://github.com/DeadInsane5/dbms_miniproject.git
cd dbms_miniproject
```

---

## Step 2: Database Setup

1. **Start MySQL Server** on your machine.
2. **Import the SQL schema:**
   Open your MySQL terminal or a GUI (like MySQL Workbench) and run the following command to create the database and tables:
   ```bash
   mysql -u your_username -p < db/db_schema.sql
   ```
3. **(Optional) Seed the database:**
   To populate the database with sample data, run:
   ```bash
   mysql -u your_username -p ecommerce_db < db/seed_data.sql
   ```

---

## Step 3: Backend Configuration

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   Open the `.env` file (or create it if it doesn't exist) and update it with your MySQL credentials:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=ecommerce_db
   PORT=5000
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```
   The backend will start on `http://localhost:5000`.

---

## Step 4: Frontend Configuration

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The application should now be accessible at `http://localhost:5173`.

---

## Project Structure

- `backend/`: Express.js server and API endpoints.
- `frontend/`: React + Vite application.
- `db/`: SQL files for database schema and sample data.

## Features

- **Entity Management:** Manage Products, Categories, Suppliers, Customers, and Orders.
- **Modern UI:** Built with React and locked to a clean Light Mode theme.
- **RESTful API:** Robust backend using Express and MySQL.
