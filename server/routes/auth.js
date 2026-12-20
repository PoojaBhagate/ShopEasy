const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../db");

const router = express.Router();

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      message: "Name, email and password are required."
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      message: "Password must be at least 6 characters."
    });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);

    db.run(
      `INSERT INTO users (name, email, password_hash)
       VALUES (?, ?, ?)`,
      [name.trim(), email.trim().toLowerCase(), passwordHash],
      function (error) {
        if (error) {
          if (error.message.includes("UNIQUE")) {
            return res.status(409).json({
              message: "Email already registered."
            });
          }

          return res.status(500).json({
            message: "Registration failed."
          });
        }

        return res.status(201).json({
          message: "Registration successful!",
          userId: this.lastID
        });
      }
    );
  } catch (error) {
    return res.status(500).json({
      message: "Server error."
    });
  }
});

// LOGIN API
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required."
    });
  }

  db.get(
    "SELECT * FROM users WHERE email = ?",
    [email.trim().toLowerCase()],
    async (error, user) => {
      if (error) {
        return res.status(500).json({
          message: "Login failed."
        });
      }

      if (!user) {
        return res.status(401).json({
          message: "Invalid email or password."
        });
      }

      const isMatch = await bcrypt.compare(
        password,
        user.password_hash
      );

      if (!isMatch) {
        return res.status(401).json({
          message: "Invalid email or password."
        });
      }

     const token = jwt.sign(
  {
    id: user.id,
    role: user.role
  },
  process.env.JWT_SECRET,
  { expiresIn: "1d" }
);

      return res.json({
        message: "Login successful!",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      });
    }
  );
});

module.exports = router;