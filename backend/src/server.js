import express from "express";
import dotenv from "dotenv";
import usersRoutes from "./routes/users.js";
import authRoutes from "./routes/auth.js";
import taskRoutes from "./routes/tasks.js";
import attendanceRoutes from "./routes/attendance.route.js";
import cors from "cors";

dotenv.config();
const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/users", usersRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/attendance", attendanceRoutes);

console.log(">>> TASK ROUTE REGISTERED <<<");
app.use("/api/tasks", taskRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`AttendanceSystem running on ${PORT}`);
});
