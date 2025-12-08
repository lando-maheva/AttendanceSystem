// src/components/Sidebar.js
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  FiHome,
  FiClock, 
  FiCalendar, 
  FiUsers, 
  FiFileText, 
  FiUser,
  FiLogOut
} from 'react-icons/fi';

const Sidebar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">Smart Attendance</div>
      </div>
      
      <div className="sidebar-nav">
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => 
            `nav-item ${isActive ? 'active' : ''}`
          }
        >
          <FiHome className="nav-icon" />
          Dashboard
        </NavLink>
        
        <NavLink 
          to="/schedules" 
          className={({ isActive }) => 
            `nav-item ${isActive ? 'active' : ''}`
          }
        >
          <FiCalendar className="nav-icon" />
          Schedules
        </NavLink>
        
        <NavLink 
          to="/attendance" 
          className={({ isActive }) => 
            `nav-item ${isActive ? 'active' : ''}`
          }
        >
          <FiUsers className="nav-icon" />
          Attendance
        </NavLink>
        
        <NavLink 
          to="/admin" 
          className={({ isActive }) => 
            `nav-item ${isActive ? 'active' : ''}`
          }
        >
          <FiFileText className="nav-icon" />
          Admin Panel
        </NavLink>
        
        <NavLink 
          to="/profile" 
          className={({ isActive }) => 
            `nav-item ${isActive ? 'active' : ''}`
          }
        >
          <FiUser className="nav-icon" />
          Profile
        </NavLink>
        
        <div className="nav-item" onClick={handleLogout} style={{ cursor: 'pointer' }}>
          <FiLogOut className="nav-icon" />
          Logout
        </div>
      </div>
    </div>
  );
};

export default Sidebar;