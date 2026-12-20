const express = require("express");
const db = require("../db");

const router = express.Router();

// GET ALL PRODUCTS + SEARCH + CATEGORY FILTER
router.get("/", (req, res) => {
  const { search, category } = req.query;
  console.log("QUERY PARAMETERS:", req.query);
  let sql = `
    SELECT
      products.*,
      categories.name AS category_name
    FROM products
    LEFT JOIN categories
      ON products.category_id = categories.id
    WHERE products.is_active = 1
  `;

  const params = [];

  if (search && search.trim()) {
    sql += ` AND (
      products.name LIKE ?
      OR products.description LIKE ?
    )`;

    const keyword = `%${search.trim()}%`;
    params.push(keyword, keyword);
  }

  if (category) {
    sql += ` AND (
      categories.id = ?
      OR categories.name = ?
    )`;

    params.push(category, category);
  }

  sql += " ORDER BY products.id DESC";

  db.all(sql, params, (error, products) => {
    if (error) {
      return res.status(500).json({
        message: "Unable to fetch products."
      });
    }

    res.json({
      message: "Products fetched successfully!",
      count: products.length,
      products
    });
  });
});

// GET SINGLE PRODUCT
router.get("/:id", (req, res) => {
  const { id } = req.params;

  db.get(
    `SELECT products.*, categories.name AS category_name
     FROM products
     LEFT JOIN categories ON products.category_id = categories.id
     WHERE products.id = ? AND products.is_active = 1`,
    [id],
    (error, product) => {
      if (error) {
        return res.status(500).json({
          message: "Unable to fetch product."
        });
      }

      if (!product) {
        return res.status(404).json({
          message: "Product not found."
        });
      }

      res.json({
        message: "Product fetched successfully!",
        product
      });
    }
  );
});

module.exports = router;