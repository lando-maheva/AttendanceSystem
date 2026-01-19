// import { v4 as uuidv4 } from "uuid";
// import express from "express";
// import pool from "../db.js";
// import bcrypt from "bcrypt";
// import { authenticationToken } from "../middleware/authentication.js";

// const router = express.Router();


// router.get("/", authenticationToken, async (req,res)=>{
//   const result = await pool.query(
//     `SELECT user_id,name,sur_name,email,created_at FROM users`
//   );
//   res.json(result.rows);
// });

// router.post("/register", async (req,res)=>{
//   console.log("USERS REGISTER HIT", req.body);

//   const { name,sur_name,email,password,gender,tel } = req.body;
//   const hash = await bcrypt.hash(password,10);

//   const user = await pool.query(`
//     INSERT INTO users (name, sur_name, email, password, gender, tel)
//     VALUES ($1,$2,$3,$4,$5,$6)
//     RETURNING *;
//   `,[name,sur_name,email,hash,gender,tel]);

//   res.status(201).json(user.rows[0]);
// });

// export default router;
import express from "express";
import pool from "../db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { authenticationToken } from "../middleware/authentication.js";

const router = express.Router();

/* =========================
   GET ALL USERS (PROTECTED)
========================= */
router.get("/", authenticationToken, async (req, res) => {
  const result = await pool.query(
    `SELECT user_id, name, sur_name, email, created_at FROM users`
  );
  res.json(result.rows);
});

/* =========================
   REGISTER
========================= */
router.post("/register", async (req, res) => {
  try {
    const { name, sur_name, email, password, gender, tel } = req.body;

    // check if email exists
    const exists = await pool.query(
      "SELECT 1 FROM users WHERE email = $1",
      [email]
    );

    if (exists.rows.length > 0) {
      return res.status(409).json({ error: "Email already exists" });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await pool.query(
      `
      INSERT INTO users (name, sur_name, email, password, gender, tel)
      VALUES ($1,$2,$3,$4,$5,$6)
      RETURNING user_id, name, email;
      `,
      [name, sur_name, email, hash, gender, tel]
    );

    res.status(201).json(user.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Registration failed" });
  }
});

/* =========================
   LOGIN
========================= */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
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

    // create token
    const token = jwt.sign(
      {
        user_id: user.user_id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        id: user.user_id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Login failed" });
  }
});

export default router;
