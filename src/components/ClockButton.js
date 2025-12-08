// src/components/ClockButton.js
import React, { useState, useEffect } from 'react';
import { FiClock } from 'react-icons/fi';

const ClockButton = ({ userId, userName, onClockIn, onClockOut }) => {
  const [clockedIn, setClockedIn] = useState(false);
  const [clockTime, setClockTime] = useState(null);
  const [loading, setLoading] = useState(false);

  // Check if user is already clocked in (from localStorage)
  useEffect(() => {
    const status = localStorage.getItem(`attendance_${userId}`);
    if (status) {
      const data = JSON.parse(status);
      setClockedIn(data.clockedIn);
      setClockTime(data.time);
    }
  }, [userId]);

  const handleClockAction = async () => {
    setLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const now = new Date();
    const currentTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const actionType = clockedIn ? 'clockOut' : 'clockIn';
    
    // Update local state
    setClockedIn(!clockedIn);
    setClockTime(currentTime);
    
    // Save to localStorage
    localStorage.setItem(`attendance_${userId}`, JSON.stringify({
      clockedIn: !clockedIn,
      time: currentTime,
      date: now.toISOString().split('T')[0]
    }));
    
    // Log the action
    const logEntry = {
      userId,
      userName,
      action: actionType,
      time: currentTime,
      timestamp: now.toISOString()
    };
    
    // Save to activity log
    const activityLog = JSON.parse(localStorage.getItem('activityLog') || '[]');
    activityLog.unshift(logEntry);
    localStorage.setItem('activityLog', JSON.stringify(activityLog.slice(0, 50))); // Keep last 50 entries
    
    // Call callback functions
    if (!clockedIn && onClockIn) {
      onClockIn(logEntry);
    } else if (clockedIn && onClockOut) {
      onClockOut(logEntry);
    }
    
    setLoading(false);
  };

  const getScheduleTime = () => {
    const hour = new Date().getHours();
    return hour >= 12 ? '17:00' : '09:00'; // 9 AM schedule, 5 PM schedule
  };

  const calculateLateMinutes = (clockTime) => {
    const scheduleTime = getScheduleTime();
    const [scheduleHour, scheduleMinute] = scheduleTime.split(':').map(Number);
    const [clockHour, clockMinute] = clockTime.split(':').map(Number);
    
    const scheduleTotal = scheduleHour * 60 + scheduleMinute;
    const clockTotal = clockHour * 60 + clockMinute;
    
    return Math.max(0, clockTotal - scheduleTotal);
  };

  const isLate = () => {
    if (!clockTime || !clockedIn) return false;
    const lateMinutes = calculateLateMinutes(clockTime);
    return lateMinutes > 0;
  };

  return (
    <div className="clock-button-container">
      <div className="clock-status">
        <div className="clock-status-indicator">
          <div className={`status-dot ${clockedIn ? 'clocked-in' : 'clocked-out'}`}></div>
          <span className="status-text">
            {clockedIn ? `Clocked In at ${clockTime}` : 'Not Clocked In'}
          </span>
        </div>
        {clockedIn && clockTime && isLate() && (
          <div className="late-badge">
            Late by {calculateLateMinutes(clockTime)} minutes
          </div>
        )}
      </div>
      
      <button
        className={`clock-btn ${clockedIn ? 'clock-out' : 'clock-in'} ${loading ? 'loading' : ''}`}
        onClick={handleClockAction}
        disabled={loading}
      >
        <FiClock className="clock-icon" />
        {loading ? 'Processing...' : (clockedIn ? 'CLOCK OUT' : 'CLOCK IN')}
        <div className="current-time">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
      </button>
      
      <div className="schedule-info">
        <div className="schedule-item">
          <span className="schedule-label">Schedule Today:</span>
          <span className="schedule-time">{getScheduleTime()}</span>
        </div>
        <div className="schedule-item">
          <span className="schedule-label">Current Time:</span>
          <span className="schedule-time">{new Date().toLocaleTimeString()}</span>
        </div>
      </div>
    </div>
  );
};

export default ClockButton;