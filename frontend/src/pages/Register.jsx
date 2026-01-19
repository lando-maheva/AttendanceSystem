import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import attendanceImage from "../assets/attendanceImage.png";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    sur_name: "",
    email: "",
    password: "",
    gender: "",
    tel: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }

      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl
                   flex w-[900px] overflow-hidden"
      >
        {/* IMAGE SIDE */}
        <div className="w-1/2">
          <img
            src={attendanceImage}
            alt="Attendance"
            className="h-full w-full object-cover"
          />
        </div>

        {/* FORM SIDE */}
        <form onSubmit={submit} className="w-1/2 p-10 space-y-4">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">
            Employee Registration
          </h2>

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-lg text-center">
              {error}
            </div>
          )}

          <input
            name="name"
            placeholder="First Name"
            onChange={handleChange}
            className="input"
            required
          />

          <input
            name="sur_name"
            placeholder="Surname"
            onChange={handleChange}
            className="input"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="input"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="input"
            required
          />

          <select
            name="gender"
            onChange={handleChange}
            className="input"
            required
          >
            <option value="">Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <input
            name="tel"
            placeholder="Telephone"
            onChange={handleChange}
            className="input"
            required
          />

          <button
            type="submit"
            className="w-full mt-4 bg-blue-600 text-white py-3 rounded-xl
                       font-semibold hover:bg-blue-700
                       focus:outline-none focus:ring-2 focus:ring-blue-500
                       transition"
          >
            Register
          </button>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 font-semibold hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </motion.div>
    </div>
  );
}
