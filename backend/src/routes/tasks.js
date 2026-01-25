import express from "express";
import pool from "../db.js";
import { authenticationToken } from "../middleware/authentication.js";

const router = express.Router();
router.get("/", authenticationToken, async (req, res) => {
  try {
    let result;

    if (["ADMIN", "MANAGER"].includes(req.user.role)) {
      result = await pool.query(
        `SELECT * FROM tasks ORDER BY created_at DESC`
      );
    } else {
      result = await pool.query(
        `SELECT * FROM tasks 
         WHERE assigned_to = $1 
         ORDER BY created_at DESC`,
        [req.user.user_id]
      );
    }

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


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
        title,
        description,
        assigned_by,
        assigned_to,
        expected_minutes
      )
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
      `,
      [
        title,
        description,
        req.user.user_id, // assigned_by (ADMIN/MANAGER)
        assigned_to,
        expected_minutes
      ]
    );

    res.status(201).json({
      message: "Task created successfully",
      task: result.rows[0],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.patch("/:id/status", authenticationToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = ["Pending", "In Progress", "Completed"];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    // Check task ownership
    const taskRes = await pool.query(
      "SELECT assigned_to FROM tasks WHERE task_id = $1",
      [id]
    );

    if (taskRes.rowCount === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    const task = taskRes.rows[0];

    // EMPLOYEE can update only their task
    if (
      req.user.role === "EMPLOYEE" &&
      task.assigned_to !== req.user.user_id
    ) {
      return res.status(403).json({ error: "Access denied" });
    }
    const result = await pool.query(
      `UPDATE tasks
       SET status = $1
       WHERE task_id = $2
       RETURNING *`,
      [status, id]
    );

    res.json({
      message: "Task status updated",
      task: result.rows[0],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


export default router;
