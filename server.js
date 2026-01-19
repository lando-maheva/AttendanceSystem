import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

import usersRouter from "./routes/users.js";
import authRouter from "./routes/auth.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;

/* ===== CORS ===== */
app.use(cors({
  origin: process.env.CLIENT_URL || "*",
  credentials: true
}));

/* ===== MIDDLEWARE ===== */
app.use(express.json());
app.use(cookieParser());

/* ===== STATIC FILES ===== */
app.use("/", express.static(join(__dirname,"public")));

/* ===== API ROUTES ===== */
app.use("/api/users", usersRouter);
app.use("/api/auth", authRouter);

/* ===== SERVER START ===== */
app.listen(PORT, ()=>console.log(`🚀 AttendanceSystem API running on port ${PORT}`));
