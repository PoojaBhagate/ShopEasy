# ShopEasy – E-Commerce Website

## Project Overview

ShopEasy is a full-stack e-commerce web application developed using React.js, Node.js, Express.js and SQLite.

The application allows customers to browse products, search products, manage shopping carts, place orders and view their order history.

It also provides an Admin Dashboard to manage products, categories and customer orders.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Lucide React
- Vite

### Backend
- Node.js
- Express.js
- REST API

### Database
- SQLite

### Authentication
- JWT (JSON Web Token)
- bcrypt Password Hashing

### Development Tools
- Visual Studio Code
- Postman
- Git and GitHub

## Features

### Customer Features
- User Registration
- User Login and Logout
- Product Listing
- Product Search
- Category Filtering
- Add Products to Cart
- Update Cart Quantity
- Remove Products from Cart
- Shopping Cart Total
- Checkout
- Cash on Delivery (COD)
- Order History
- Order Details

### Admin Features
- Admin Login
- Admin Dashboard
- Add Products
- Edit Products
- Delete Products
- Manage Categories
- View Customer Orders
- Update Order Status

## Project Structure

```text
shopeasy-fronted/
│
├── public/
│
├── src/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Home.jsx
│   │   ├── Checkout.jsx
│   │   ├── ForgotPassword.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── AdminProducts.jsx
│   │   ├── AdminCategories.jsx
│   │   └── AdminOrders.jsx
│   │
│   ├── App.jsx
│   ├── OrderHistory.jsx
│   └── OrderDetails.jsx
│
├── server/
│   ├── routes/
│   ├── middleware/
│   ├── db.js
│   ├── app.js
│   ├── schema.sql
│   ├── seed.sql
│   └── .env
│
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

## GitHub Repository

[ShopEasy-Ecommerce](https://github.com/PoojaBhagate/ShopEasy-Ecommerce)

### 2. Open Project Folder

```bash
cd shopeasy-fronted
```

### 3. Install Frontend Dependencies

```bash
npm install
```

### 4. Install Backend Dependencies

```bash
cd server
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside the server folder.

```env
PORT=5000
JWT_SECRET=your_secure_secret_key
```

Use your own secure secret key. Do not upload the real `.env` file to GitHub.

### 6. Initialize Database

Run the database initialization and seed scripts provided in the server folder:

```bash
node init-db.js
node seed-db.js
```

### 7. Start Backend Server

```bash
node app.js
```

Backend runs at:

http://localhost:5000

### 8. Start Frontend

Open another terminal in the main project folder.

```bash
npm run dev
```

Frontend runs at:

http://localhost:5173

## Database Tables

- users
- categories
- products
- cart_items
- orders
- order_items

## API Modules

- Authentication API
- Products API
- Cart API
- Orders API
- Admin API

## Payment Method

Currently, the application supports Cash on Delivery (COD).

## Project Purpose

This project was developed as part of a Web Development Internship to gain practical experience in full-stack application development, REST API integration, database management and authentication.

## Developer

Developed as part of Acmegrade Web Development Internship.