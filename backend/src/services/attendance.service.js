import pool from "../db.js";

export const clockIn = async (user) => {
  if (user.role !== "EMPLOYEE") {
    throw { status: 403, message: "Only employees can clock in" };
  }

  const today = new Date().toISOString().split("T")[0];

  const existing = await pool.query(
    `SELECT 1 FROM attendance WHERE user_id = $1 AND date = $2`,
    [user.id, today]
  );

  if (existing.rowCount > 0) {
    throw { status: 400, message: "Already clocked in today" };
  }

  const result = await pool.query(
    `
    INSERT INTO attendance (user_id, clock_in, date)
    VALUES ($1, NOW(), $2)
    RETURNING *
    `,
    [user.id, today]
  );

  return {
    message: "Clock-in successful",
    attendance: result.rows[0],
  };
};

export const clockOut = async (user) => {
  if (user.role !== "EMPLOYEE") {
    throw { status: 403, message: "Only employees can clock out" };
  }

  const today = new Date().toISOString().split("T")[0];

  const attendanceRes = await pool.query(
    `
    SELECT * FROM attendance
    WHERE user_id = $1
      AND date = $2
      AND clock_out IS NULL
    `,
    [user.id, today]
  );

  if (attendanceRes.rowCount === 0) {
    throw { status: 400, message: "No active clock-in found" };
  }

  const attendance = attendanceRes.rows[0];

  const result = await pool.query(
    `
    UPDATE attendance
    SET
      clock_out = NOW(),
      work_minutes = FLOOR(EXTRACT(EPOCH FROM (NOW() - clock_in)) / 60)
    WHERE attendance_id = $1
    RETURNING *
    `,
    [attendance.attendance_id]
  );

  return {
    message: "Clock-out successful",
    attendance: result.rows[0],
  };
};

export const getAttendance = async (user) => {
  if (["ADMIN", "MANAGER"].includes(user.role)) {
    const res = await pool.query(
      `SELECT * FROM attendance ORDER BY clock_in DESC`
    );
    return res.rows;
  }

  const res = await pool.query(
    `
    SELECT * FROM attendance
    WHERE user_id = $1
    ORDER BY clock_in DESC
    `,
    [user.id]
  );

  return res.rows;
};
