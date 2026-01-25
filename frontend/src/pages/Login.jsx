import { useNavigate } from "react-router-dom";

import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import loginImage from "../assets/login.png";

export default function Login() {
  const navigate = useNavigate(); 
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

const submit = async (e) => {
  e.preventDefault();
  setError("");

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      
      body: JSON.stringify(form)
    });

    let data;
    const text = await res.text();

    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      throw new Error("Invalid server response");
    }

    if (!res.ok) {
      setError(data.error || `Login failed (${res.status})`);
      return;
    }

    alert("Login successful");
    navigate("/dashboard"); 
    console.log(data);
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    setError(err.message || "Server error(500");
  }
};


  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl
                   flex w-full max-w-4xl overflow-hidden"
      >
        
        <div className="w-1/2 bg-blue-50 flex items-center justify-center p-6">
          <img
            src={loginImage}
            alt="Login illustration"
            className="w-full h-full object-contain"
          />
        </div>

        
        <form
          onSubmit={submit}
          className="w-1/2 p-10 flex flex-col justify-center bg-white"
        >
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
            Login
          </h2>

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-6 text-center">
              {error}
            </div>
          )}
          
          <div className="flex flex-col gap-5">
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
              autoComplete="email"
              className="w-full px-4 py-3 border border-gray-300
                         rounded-xl bg-white shadow-sm
                         focus:ring-2 focus:ring-blue-500
                         outline-none"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
              autoComplete="current-password"
              className="w-full px-4 py-3 border border-gray-300
                         rounded-xl bg-white shadow-sm
                         focus:ring-2 focus:ring-blue-500
                         outline-none"
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3
                         rounded-xl font-semibold
                         hover:bg-blue-700 transition"
            >
              Login
            </button>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-blue-600 font-semibold hover:underline"
            >
              Register
            </Link>
          </p>
        </form>
      </motion.div>
    </div>
  );
}
