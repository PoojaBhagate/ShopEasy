const express = require("express");
const db = require("../db");

const {
  verifyToken,
  verifyAdmin
} = require("../middleware/authMiddleware");

const router = express.Router();

// All routes require admin login
router.use(verifyToken, verifyAdmin);

// GET ALL CATEGORIES
router.get("/categories", (req, res) => {
  db.all("SELECT * FROM categories ORDER BY id DESC", [], (err, categories) => {
    if (err) {
      return res.status(500).json({ message: "Unable to fetch categories." });
    }
    res.json({ categories });
  });
});

// ADD CATEGORY
router.post("/categories", (req, res) => {
  const { name } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ message: "Category name is required." });
  }

  db.run(
    "INSERT INTO categories (name) VALUES (?)",
    [name.trim()],
    function (err) {
      if (err) {
        return res.status(err.message.includes("UNIQUE") ? 409 : 500).json({
          message: err.message.includes("UNIQUE")
            ? "Category already exists."
            : "Unable to add category."
        });
      }

      res.status(201).json({
        message: "Category added successfully!",
        categoryId: this.lastID
      });
    }
  );
});

// UPDATE CATEGORY
router.put("/categories/:id", (req, res) => {
  const { name } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ message: "Category name is required." });
  }

  db.run(
    "UPDATE categories SET name = ? WHERE id = ?",
    [name.trim(), req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json({ message: "Unable to update category." });
      }

      if (!this.changes) {
        return res.status(404).json({ message: "Category not found." });
      }

      res.json({ message: "Category updated successfully!" });
    }
  );
});

// DELETE CATEGORY
router.delete("/categories/:id", (req, res) => {
  db.run(
    "DELETE FROM categories WHERE id = ?",
    [req.params.id],
    function (err) {
      if (err) {
        return res.status(400).json({
          message: "Unable to delete category. It may be linked to products."
        });
      }

      if (!this.changes) {
        return res.status(404).json({ message: "Category not found." });
      }

      res.json({ message: "Category deleted successfully!" });
    }
  );
});

// GET ALL ORDERS
router.get("/orders", (req, res) => {
  db.all(
    `SELECT id AS order_id, user_id, total_amount, status,
            payment_method, shipping_name, shipping_phone,
            shipping_address, created_at
     FROM orders
     ORDER BY id DESC`,
    [],
    (err, orders) => {
      if (err) {
        return res.status(500).json({ message: "Unable to fetch orders." });
      }

      res.json({ orders });
    }
  );
});

// UPDATE ORDER STATUS
router.put("/orders/:id/status", (req, res) => {
  const { status } = req.body;

  const allowedStatuses = [
    "Placed",
    "Confirmed",
    "Shipped",
    "Delivered",
    "Cancelled"
  ];

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ message: "Invalid order status." });
  }

  db.run(
    "UPDATE orders SET status = ? WHERE id = ?",
    [status, req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json({ message: "Unable to update order status." });
      }

      if (!this.changes) {
        return res.status(404).json({ message: "Order not found." });
      }

      res.json({ message: "Order status updated successfully!", status });
    }
  );
});

// ADD PRODUCT
router.post("/products", (req, res) => {
  const {
    category_id,
    name,
    description,
    price,
    stock,
    image_url
  } = req.body;

  if (!name || price === undefined || price === "" || Number(price) < 0) {
    return res.status(400).json({
      message: "Valid product name and price are required."
    });
  }

  db.run(
    `INSERT INTO products
     (category_id, name, description, price, stock, image_url)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      category_id || null,
      name.trim(),
      description || "",
      Number(price),
      Number(stock) || 0,
      image_url || ""
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ message: "Unable to add product." });
      }

      res.status(201).json({
        message: "Product added successfully!",
        productId: this.lastID
      });
    }
  );
});

// UPDATE PRODUCT
router.put("/products/:id", (req, res) => {
  const {
    category_id,
    name,
    description,
    price,
    stock,
    image_url
  } = req.body;

  if (!name || price === undefined || price === "" || Number(price) < 0) {
    return res.status(400).json({
      message: "Valid product name and price are required."
    });
  }

  db.run(
    `UPDATE products
     SET category_id = ?, name = ?, description = ?,
         price = ?, stock = ?, image_url = ?
     WHERE id = ? AND is_active = 1`,
    [
      category_id || null,
      name.trim(),
      description || "",
      Number(price),
      Number(stock) || 0,
      image_url || "",
      req.params.id
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ message: "Unable to update product." });
      }

      if (!this.changes) {
        return res.status(404).json({ message: "Product not found." });
      }

      res.json({ message: "Product updated successfully!" });
    }
  );
});

// SOFT DELETE PRODUCT
router.delete("/products/:id", (req, res) => {
  db.run(
    "UPDATE products SET is_active = 0 WHERE id = ? AND is_active = 1",
    [req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json({ message: "Unable to delete product." });
      }

      if (!this.changes) {
        return res.status(404).json({ message: "Product not found." });
      }

      res.json({ message: "Product deleted successfully!" });
    }
  );
});

module.exports = router;