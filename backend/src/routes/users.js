import express from "express";
import pool from "../db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { authenticationToken } from "../middleware/authentication.js";

const router = express.Router();
router.get("/", authenticationToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT user_id, name, sur_name, email, role, created_at FROM users`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

router.post("/register", async (req, res) => {
  try {
    const { name, sur_name, email, password, gender, tel } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const exists = await pool.query(
      "SELECT 1 FROM users WHERE email = $1",
      [email]
    );

    if (exists.rowCount > 0) {
      return res.status(409).json({ error: "Email already exists" });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await pool.query(
      `
      INSERT INTO users (name, sur_name, email, password, gender, tel, role)
      VALUES ($1, $2, $3, $4, $5, $6, 'EMPLOYEE')
      RETURNING user_id, name, email, role
      `,
      [name, sur_name, email, hash, gender ?? null, tel ?? null]
    );

    res.status(201).json({
      message: "User registered successfully",
      user: user.rows[0],
    });
  } catch (err) {
    console.error("REGISTER ERROR:", err);
    res.status(500).json({ error: "Registration failed" });
  }
});
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query(
      `SELECT user_id, email, password, role, name 
       FROM users 
       WHERE email = $1`,
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const user = result.rows[0];

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // 🔐 TOKEN INCLUDES ROLE
    const token = jwt.sign(
      {
        user_id: user.user_id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        user_id: user.user_id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ error: "Login failed" });
  }
});

export default router;
