const express = require("express");
const db = require("../db");

const router = express.Router();

// ADD PRODUCT TO CART
router.post("/add", (req, res) => {
  const { user_id, product_id, quantity } = req.body;
  const qty = Number(quantity || 1);

  if (!user_id || !product_id || !Number.isInteger(qty) || qty < 1) {
    return res.status(400).json({
      message: "Valid user, product and quantity are required."
    });
  }

  db.get(
    "SELECT id, stock FROM products WHERE id = ? AND is_active = 1",
    [product_id],
    (error, product) => {
      if (error) {
        return res.status(500).json({ message: "Database error." });
      }

      if (!product) {
        return res.status(404).json({ message: "Product not found." });
      }

      db.get(
        "SELECT quantity FROM cart_items WHERE user_id = ? AND product_id = ?",
        [user_id, product_id],
        (error, existing) => {
          if (error) {
            return res.status(500).json({ message: "Database error." });
          }

          const totalQty = (existing ? existing.quantity : 0) + qty;

          if (totalQty > product.stock) {
            return res.status(400).json({
              message: "Requested quantity is not available in stock."
            });
          }

          db.run(
            `INSERT INTO cart_items (user_id, product_id, quantity)
             VALUES (?, ?, ?)
             ON CONFLICT(user_id, product_id)
             DO UPDATE SET quantity = excluded.quantity`,
            [user_id, product_id, totalQty],
            function (error) {
              if (error) {
                return res.status(500).json({ message: "Unable to add product." });
              }

              res.status(201).json({
                message: "Product added to cart successfully!"
              });
            }
          );
        }
      );
    }
  );
});

// GET USER CART
router.get("/:user_id", (req, res) => {
  const userId = req.params.user_id;

  const sql = `
    SELECT cart_items.id, cart_items.product_id,
           cart_items.quantity, products.name,
           products.price, products.image_url,
           products.stock,
           (cart_items.quantity * products.price) AS subtotal
    FROM cart_items
    JOIN products ON cart_items.product_id = products.id
    WHERE cart_items.user_id = ?
  `;

  db.all(sql, [userId], (error, items) => {
    if (error) {
      return res.status(500).json({ message: "Unable to fetch cart." });
    }

    const total = items.reduce((sum, item) => sum + item.subtotal, 0);

    res.json({
      message: "Cart fetched successfully!",
      items,
      total
    });
  });
});
// UPDATE CART QUANTITY
router.put("/update", (req, res) => {
  const { user_id, product_id, quantity } = req.body;

  if (!user_id || !product_id || !Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({
      message: "Valid user, product and quantity are required."
    });
  }

  db.get(
    "SELECT stock FROM products WHERE id = ? AND is_active = 1",
    [product_id],
    (error, product) => {
      if (error) {
        return res.status(500).json({ message: "Database error." });
      }

      if (!product) {
        return res.status(404).json({ message: "Product not found." });
      }

      if (quantity > product.stock) {
        return res.status(400).json({
          message: "Requested quantity is not available."
        });
      }

      db.run(
        "UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ?",
        [quantity, user_id, product_id],
        function (error) {
          if (error) {
            return res.status(500).json({ message: "Update failed." });
          }

          if (this.changes === 0) {
            return res.status(404).json({ message: "Cart item not found." });
          }

          res.json({ message: "Cart quantity updated successfully!" });
        }
      );
    }
  );
});
// REMOVE PRODUCT FROM CART
router.delete("/remove", (req, res) => {
  const { user_id, product_id } = req.body;

  if (!user_id || !product_id) {
    return res.status(400).json({
      message: "User ID and Product ID are required."
    });
  }

  db.run(
    "DELETE FROM cart_items WHERE user_id = ? AND product_id = ?",
    [user_id, product_id],
    function (error) {
      if (error) {
        return res.status(500).json({
          message: "Unable to remove product."
        });
      }

      if (this.changes === 0) {
        return res.status(404).json({
          message: "Cart item not found."
        });
      }

      res.json({
        message: "Product removed from cart successfully!"
      });
    }
  );
});
module.exports = router;