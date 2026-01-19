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
import "dotenv/config";
import tasksRouter from "./routes/tasks-routes.js";


app.use(cors({
  origin: process.env.CLIENT_URL || "*",
  credentials: true
}));


app.use(express.json());
app.use(cookieParser());

app.use("/", express.static(join(__dirname,"public")));

app.use("/api/users", usersRouter);
app.use("/api/auth", authRouter);
app.use("/api/tasks", tasksRouter);

app.listen(PORT, ()=>console.log(`AttendanceSystem running on ${PORT}`));
