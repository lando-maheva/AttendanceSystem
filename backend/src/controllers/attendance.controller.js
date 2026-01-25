import * as attendanceService from "../services/attendance.service.js";

export const clockIn = async (req, res) => {
  try {
    const result = await attendanceService.clockIn(req.user);
    res.status(201).json(result);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
};

export const clockOut = async (req, res) => {
  try {
    const result = await attendanceService.clockOut(req.user);
    res.json(result);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
};

export const getAttendance = async (req, res) => {
  try {
    const result = await attendanceService.getAttendance(req.user);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
