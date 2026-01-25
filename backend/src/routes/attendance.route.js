import express from "express";
import { authenticationToken } from "../middleware/authentication.js";
import {
  clockIn,
  clockOut,
  getAttendance,
} from "../controllers/attendance.controller.js";

const router = express.Router();

router.post("/clock-in", authenticationToken, clockIn);
router.patch("/clock-out", authenticationToken, clockOut);
router.get("/", authenticationToken, getAttendance);

export default router;
