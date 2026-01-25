import { useEffect, useState } from "react";
import { clockIn, clockOut, getAttendance } from "../services/attendance.service";

export default function ClockCard() {
  const [attendance, setAttendance] = useState(null);
  const [timer, setTimer] = useState(0);
  const [loading, setLoading] = useState(false);

  const active = attendance && !attendance.clock_out;

  // Load today's attendance
  useEffect(() => {
    getAttendance().then((data) => {
      if (Array.isArray(data) && data.length > 0) {
        const today = new Date().toISOString().split("T")[0];
        const todayAttendance = data.find(
          (a) => a.date === today
        );
        if (todayAttendance) {
          setAttendance(todayAttendance);
        }
      }
    });
  }, []);

  // Timer logic
  useEffect(() => {
    let interval;
    if (active) {
      interval = setInterval(() => {
        const start = new Date(attendance.clock_in);
        const now = new Date();
        setTimer(Math.floor((now - start) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [active, attendance]);

  const handleClockIn = async () => {
    setLoading(true);
    const res = await clockIn();
    if (!res.error) {
      setAttendance(res.attendance);
    }
    setLoading(false);
  };

  const handleClockOut = async () => {
    setLoading(true);
    const res = await clockOut();
    if (!res.error) {
      setAttendance(res.attendance);
    }
    setLoading(false);
  };

  const formatTime = (sec) => {
    const h = String(Math.floor(sec / 3600)).padStart(2, "0");
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow-xl rounded-2xl p-6">
      <h2 className="text-2xl font-bold text-center mb-4">
        Attendance
      </h2>

      {active && (
        <p className="text-center text-lg font-mono mb-4">
          ⏱️ {formatTime(timer)}
        </p>
      )}

      {!attendance && (
        <button
          onClick={handleClockIn}
          disabled={loading}
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
        >
          Clock In
        </button>
      )}

      {active && (
        <button
          onClick={handleClockOut}
          disabled={loading}
          className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
        >
          Clock Out
        </button>
      )}

      {attendance?.clock_out && (
        <p className="text-center text-green-700 font-semibold">
          ✅ You have clocked out today
        </p>
      )}
    </div>
  );
}
