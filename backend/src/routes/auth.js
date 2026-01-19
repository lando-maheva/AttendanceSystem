// import express from "express";
// import pool from "../db.js";
// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import { jwtTokens } from "../utils/jwt-helpers.js";

// const router = express.Router();


// router.post("/login", async (req,res) => {
//     try {
//         const { email, password } = req.body;

//         const userRes = await pool.query(
//             "SELECT * FROM users WHERE email=$1",
//             [email]
//         );

//         if (userRes.rows.length === 0)
//             return res.status(401).json({ error:"Invalid email or password" });

//         const user = userRes.rows[0];

//         const valid = await bcrypt.compare(password, user.password);
//         if (!valid)
//             return res.status(401).json({ error:"Invalid email or password" });

       
//         const admin = await pool.query(
//             "SELECT admin_id FROM admin WHERE user_id=$1",
//             [user.user_id]
//         );

//         const employee = await pool.query(
//             "SELECT employee_id FROM employee WHERE user_id=$1",
//             [user.user_id]
//         );

//         user.admin_id = admin.rows[0]?.admin_id || null;
//         user.employee_id = employee.rows[0]?.employee_id || null;

//         const tokens = jwtTokens(user);
//         res.cookie("refreshToken", tokens.refreshToken, { httpOnly:true });

//         res.json(tokens);

//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });

// router.get("/refresh_token", (req,res)=>{
//     const token = req.cookies.refreshToken;
//     if(!token) return res.status(401).json({error:"No refresh token"});

//     jwt.verify(token, process.env.REFRESH_TOKEN_SECRET, (err,user)=>{
//         if(err) return res.status(403).json({error:"Invalid token"});
//         const tokens = jwtTokens(user);
//         res.cookie("refreshToken", tokens.refreshToken, {httpOnly:true});
//         res.json(tokens);
//     });
// });

// export default router;
import express from "express";
import pool from "../db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { jwtTokens } from "../utils/jwt-helpers.js";

const router = express.Router();

/* =========================
   LOGIN
========================= */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Find user
    const userRes = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (userRes.rows.length === 0) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const user = userRes.rows[0];

    // 2. Verify password
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // 3. Check roles
    const adminRes = await pool.query(
      "SELECT admin_id FROM admin WHERE user_id = $1",
      [user.user_id]
    );

    const employeeRes = await pool.query(
      "SELECT employee_id FROM employee WHERE user_id = $1",
      [user.user_id]
    );

    // 4. Build SAFE user payload (IMPORTANT)
    const tokenUser = {
      user_id: user.user_id,
      email: user.email,
      admin_id: adminRes.rows[0]?.admin_id || null,
      employee_id: employeeRes.rows[0]?.employee_id || null,
    };

    // 5. Generate tokens
    const tokens = jwtTokens(tokenUser);

    // 6. Store refresh token securely
    res.cookie("refreshToken", tokens.refreshToken, {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });

    // 7. Send access token only
    res.json({
      accessToken: tokens.accessToken,
      user: tokenUser,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Login failed" });
  }
});

/* =========================
   REFRESH TOKEN
========================= */
router.get("/refresh_token", (req, res) => {
  try {
    const token = req.cookies.refreshToken;

    if (!token) {
      return res.status(401).json({ error: "No refresh token" });
    }

    jwt.verify(
      token,
      process.env.REFRESH_TOKEN_SECRET,
      (err, user) => {
        if (err) {
          return res.status(403).json({ error: "Invalid refresh token" });
        }

        // Re-issue tokens
        const tokens = jwtTokens({
          user_id: user.user_id,
          email: user.email,
          admin_id: user.admin_id,
          employee_id: user.employee_id,
        });

        // Rotate refresh token
        res.cookie("refreshToken", tokens.refreshToken, {
          httpOnly: true,
          sameSite: "strict",
          secure: process.env.NODE_ENV === "production",
        });

        res.json({
          accessToken: tokens.accessToken,
        });
      }
    );
  } catch (err) {
    res.status(500).json({ error: "Token refresh failed" });
  }
});

/* =========================
   LOGOUT (RECOMMENDED)
========================= */
router.post("/logout", (req, res) => {
  res.clearCookie("refreshToken", {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
  });

  res.json({ message: "Logged out successfully" });
});

export default router;
