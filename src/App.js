// src/App.js
import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import CreateAccount from "./pages/CreateAccount";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Schedules from "./pages/Schedules";
import UserProfile from "./pages/UserProfile";
import AttendanceRecord from "./pages/AttendanceRecord";
import AdminPanel from "./pages/AdminPanel";
import ForgotPassword from "./pages/ForgotPassword";
import Sidebar from "./components/Sidebar";
// Add this route in src/App.js
import QuickClock from "./pages/QuickClock";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <Router>
      <div className="App">
        {isLoggedIn && <Sidebar user={user} onLogout={handleLogout} />}
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/create-account" element={<CreateAccount />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route
            path="/dashboard"
            element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />}
          />
          <Route
            path="/schedules"
            element={isLoggedIn ? <Schedules /> : <Navigate to="/login" />}
          />
          <Route
            path="/profile"
            element={
              isLoggedIn ? (
                <UserProfile user={user} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route
            path="/attendance"
            element={
              isLoggedIn ? <AttendanceRecord /> : <Navigate to="/login" />
            }
          />
          <Route
            path="/admin"
            element={isLoggedIn ? <AdminPanel /> : <Navigate to="/login" />}
          />
          // Add this route in your Routes
          <Route
            path="/quick-clock"
            element={isLoggedIn ? <QuickClock /> : <Navigate to="/login" />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
