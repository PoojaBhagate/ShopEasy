const express = require("express");
const db = require("../db");

const router = express.Router();

// PLACE ORDER - COD
router.post("/place", (req, res) => {
  const { user_id, shipping_name, shipping_phone, shipping_address } = req.body;

  if (!user_id || !shipping_name?.trim() || !shipping_phone?.trim() || !shipping_address?.trim()) {
    return res.status(400).json({ message: "All shipping details are required." });
  }

  db.get("SELECT id FROM users WHERE id = ?", [user_id], (err, user) => {
    if (err) return res.status(500).json({ message: "Database error." });
    if (!user) return res.status(404).json({ message: "User not found." });

    db.all(
      `SELECT c.product_id, c.quantity, p.name, p.price, p.stock
       FROM cart_items c
       JOIN products p ON c.product_id = p.id
       WHERE c.user_id = ?`,
      [user_id],
      (err, items) => {
        if (err) return res.status(500).json({ message: "Unable to fetch cart." });
        if (!items.length) return res.status(400).json({ message: "Your cart is empty." });

        if (items.some(item => item.quantity > item.stock)) {
          return res.status(400).json({ message: "Insufficient stock." });
        }

        const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

        db.serialize(() => {
          db.run("BEGIN IMMEDIATE TRANSACTION");

          db.run(
            `INSERT INTO orders
             (user_id, total_amount, shipping_name, shipping_phone, shipping_address, payment_method)
             VALUES (?, ?, ?, ?, ?, 'COD')`,
            [user_id, total, shipping_name.trim(), shipping_phone.trim(), shipping_address.trim()],
            function (err) {
              if (err) return rollback(500, "Order creation failed.");

              const orderId = this.lastID;
              let completed = 0;
              let failed = false;

              items.forEach(item => {
                db.run(
                  `INSERT INTO order_items (order_id, product_id, quantity, unit_price)
                   VALUES (?, ?, ?, ?)`,
                  [orderId, item.product_id, item.quantity, item.price],
                  function (err) {
                    if (err) return rollback(500, "Unable to save order items.");
                    db.run(
                      "UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?",
                      [item.quantity, item.product_id, item.quantity],
                      function (err) {
                        if (err || this.changes !== 1) {
                          return rollback(400, "Insufficient stock.");
                        }

                        completed++;
                        if (completed === items.length) {
                          db.run("DELETE FROM cart_items WHERE user_id = ?", [user_id], err => {
                            if (err) return rollback(500, "Unable to clear cart.");

                            db.run("COMMIT", err => {
                              if (err) return rollback(500, "Order could not be completed.");

                              res.status(201).json({
                                message: "Order placed successfully!",
                                order_id: orderId,
                                total_amount: total,
                                payment_method: "COD",
                                status: "Placed"
                              });
                            });
                          });
                        }
                      }
                    );
                  }
                );
              });
            }
          );

          function rollback(status, message) {
            if (failed) return;
            failed = true;
            db.run("ROLLBACK", () => res.status(status).json({ message }));
          }
        });
      }
    );
  });
});

// ORDER HISTORY
router.get("/user/:user_id", (req, res) => {
  db.all(
    `SELECT id AS order_id, total_amount, status, payment_method,
            shipping_name, shipping_address, created_at
     FROM orders WHERE user_id = ? ORDER BY id DESC`,
    [req.params.user_id],
    (err, orders) => {
      if (err) return res.status(500).json({ message: "Unable to fetch order history." });
      res.json({ message: "Order history fetched successfully!", orders });
    }
  );
});

// TEST ROUTE
router.get("/test", (req, res) => {
  res.json({ message: "Orders router is working!" });
});

// ORDER DETAILS
router.get("/:id", (req, res) => {
  db.all(
    `SELECT o.id AS order_id, o.total_amount, o.status, o.payment_method,
            o.shipping_name, o.shipping_phone, o.shipping_address, o.created_at,
            oi.product_id, p.name AS product_name, oi.quantity, oi.unit_price
     FROM orders o
     JOIN order_items oi ON o.id = oi.order_id
     JOIN products p ON oi.product_id = p.id
     WHERE o.id = ?`,
    [req.params.id],
    (err, items) => {
      if (err) return res.status(500).json({ message: "Unable to fetch order details." });
      if (!items.length) return res.status(404).json({ message: "Order not found." });

      res.json({
        message: "Order details fetched successfully!",
        order: items[0],
        items
      });
    }
  );
});

module.exports = router;