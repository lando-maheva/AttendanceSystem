import express from "express";
import pool from "../db.js";
import { authenticationToken } from "../middleware/authentication.js";

const router = express.Router();

router.post("/", authenticationToken, async (req, res) => {
  try {
    const { title, description, assigned_to, expected_minutes } = req.body;

    // role check
    if (!["ADMIN", "MANAGER"].includes(req.user.role)) {
      return res.status(403).json({ error: "Access denied" });
    }

    // validation
    if (!title || !assigned_to || !expected_minutes) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const result = await pool.query(
      `
      INSERT INTO tasks (
        task_id,
        title,
        description,
        assigned_by,
        assigned_to,
        expected_minutes,
        status
      )
      VALUES (
        uuid_generate_v4(),
        $1, $2, $3, $4, $5, 'Pending'
      )
      RETURNING *;
      `,
      [
        title,
        description || null,
        req.user.user_id, // assigned_by
        assigned_to,
        expected_minutes,
      ]
    );

    res.status(201).json({
      message: "Task created successfully",
      task: result.rows[0],
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
