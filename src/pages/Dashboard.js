// src/pages/Dashboard.js - UPDATED
import React, { useState, useEffect } from 'react';
import { FiClock, FiUser, FiAlertCircle, FiTrendingUp, FiCalendar, FiCheckCircle } from 'react-icons/fi';
import ClockButton from '../components/ClockButton';

const Dashboard = () => {
  const [attendanceSummary, setAttendanceSummary] = useState({
    totalEmployees: 150,
    clockedIn: 120,
    lateToday: 15,
    absentRate: '5%',
    presentRate: '75%'
  });

  const [lateArrivals, setLateArrivals] = useState([
    { name: 'Michael B', schedule: '09:00', clockIn: '9:12', lateBy: '12MIN' },
    { name: 'Michael B', schedule: '09:00', clockIn: '9:12', lateBy: '12MIN' },
    { name: 'Michael B', schedule: '09:00', clockIn: '9:12', lateBy: '12MIN' },
    { name: 'Michael B', schedule: '09:00', clockIn: '9:12', lateBy: '12MIN' }
  ]);

  const [activityLog, setActivityLog] = useState([]);
  const [user] = useState({
    id: 'EMP001',
    name: 'John Paul',
    department: 'Engineering'
  });

  // Load activity log from localStorage
  useEffect(() => {
    const log = JSON.parse(localStorage.getItem('activityLog') || '[]');
    setActivityLog(log.slice(0, 10)); // Show last 10 activities
  }, []);

  const handleClockIn = (logEntry) => {
    // Update attendance summary
    setAttendanceSummary(prev => ({
      ...prev,
      clockedIn: prev.clockedIn + 1
    }));
    
    // Add to activity log
    setActivityLog(prev => [logEntry, ...prev.slice(0, 9)]);
  };

  const handleClockOut = (logEntry) => {
    // Update attendance summary
    setAttendanceSummary(prev => ({
      ...prev,
      clockedIn: Math.max(0, prev.clockedIn - 1)
    }));
    
    // Add to activity log
    setActivityLog(prev => [logEntry, ...prev.slice(0, 9)]);
  };

  const upcomingShifts = [
    { name: 'Maheva M.', time: '9:00-17:00', today: true },
    { name: 'Maheva M.', time: '9:00-17:00', today: false },
    { name: 'Maheva M.', time: '9:00-17:00', today: false },
    { name: 'Maheva M.', time: '9:00-17:00', today: false }
  ];

  return (
    <div className="main-content">
      <div className="header">
        <h1 className="header-title">Dashboard</h1>
        <div className="user-welcome">
          Welcome back, <strong>{user.name}</strong>!
        </div>
      </div>
      
      {/* Clock In/Out Section - Front and Center */}
      <div className="clock-section">
        <div className="clock-card">
          <h3 style={{ marginBottom: '20px', color: '#333', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FiClock /> Employee Clock In/Out
          </h3>
          <ClockButton 
            userId={user.id}
            userName={user.name}
            onClockIn={handleClockIn}
            onClockOut={handleClockOut}
          />
        </div>
      </div>
      
      {/* Attendance Summary */}
      <div className="dashboard-grid">
        <div className="card">
          <div className="card-title">Total Employee</div>
          <div className="card-value">{attendanceSummary.totalEmployees}</div>
          <FiUser style={{ fontSize: '24px', color: '#667eea', marginTop: '10px' }} />
        </div>
        
        <div className="card">
          <div className="card-title">Clocked In</div>
          <div className="card-value">{attendanceSummary.clockedIn}</div>
          <div className="card-percentage">{attendanceSummary.presentRate}</div>
          <FiCheckCircle style={{ fontSize: '24px', color: '#4CAF50', marginTop: '10px' }} />
        </div>
        
        <div className="card">
          <div className="card-title">Late Today</div>
          <div className="card-value">{attendanceSummary.lateToday}</div>
          <FiAlertCircle style={{ fontSize: '24px', color: '#FF9800', marginTop: '10px' }} />
        </div>
        
        <div className="card">
          <div className="card-title">Absent Rate</div>
          <div className="card-value">{attendanceSummary.absentRate}</div>
          <FiTrendingUp style={{ fontSize: '24px', color: '#F44336', marginTop: '10px' }} />
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        {/* Recent Activity */}
        <div className="card">
          <h3 style={{ marginBottom: '20px', color: '#333', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FiClock /> Recent Activity
          </h3>
          <div className="activity-list">
            {activityLog.length > 0 ? (
              activityLog.map((activity, index) => (
                <div key={index} className="activity-item">
                  <div className="activity-time">
                    {new Date(activity.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                  <div className="activity-text">
                    <strong>{activity.userName}</strong> {activity.action === 'clockIn' ? 'clocked in' : 'clocked out'}
                  </div>
                  <span className={`badge ${activity.action === 'clockIn' ? 'badge-success' : 'badge-warning'}`}>
                    {activity.action === 'clockIn' ? 'IN' : 'OUT'}
                  </span>
                </div>
              ))
            ) : (
              <div className="no-activity">No recent activity</div>
            )}
          </div>
        </div>
        
        {/* Upcoming Shifts */}
        <div className="card">
          <h3 style={{ marginBottom: '20px', color: '#333', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FiCalendar /> Upcoming Shifts
          </h3>
          <div>
            {upcomingShifts.map((shift, index) => (
              <div key={index} className="shift-card">
                <div className="shift-header">
                  <div className="shift-name">{shift.name}</div>
                  {shift.today && <span className="today-badge">Today</span>}
                </div>
                <div className="shift-time">{shift.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Late Arrivals Table */}
      <div style={{ marginTop: '30px' }}>
        <div className="table-container">
          <h3 style={{ padding: '20px', margin: 0 }}>Late Arrivals Today</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Schedule</th>
                <th>Clock In</th>
                <th>Late By</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {lateArrivals.map((arrival, index) => (
                <tr key={index}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div className="user-avatar-small">
                        {arrival.name.charAt(0)}
                      </div>
                      {arrival.name}
                    </div>
                  </td>
                  <td>{arrival.schedule}</td>
                  <td>{arrival.clockIn}</td>
                  <td>
                    <span className="badge badge-danger">{arrival.lateBy}</span>
                  </td>
                  <td>
                    <span className="badge badge-success">Present</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;