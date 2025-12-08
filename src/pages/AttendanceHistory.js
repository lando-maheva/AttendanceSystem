// src/pages/AttendanceHistory.js
import React, { useState, useEffect } from 'react';
import { FiCalendar, FiDownload, FiFilter } from 'react-icons/fi';

const AttendanceHistory = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [filterMonth, setFilterMonth] = useState(new Date().getMonth() + 1);
  const [filterYear, setFilterYear] = useState(new Date().getFullYear());

  useEffect(() => {
    // Generate sample attendance data
    const generateData = () => {
      const daysInMonth = new Date(filterYear, filterMonth, 0).getDate();
      const data = [];
      
      for (let i = 1; i <= daysInMonth; i++) {
        const date = new Date(filterYear, filterMonth - 1, i);
        const dayOfWeek = date.getDay();
        
        // Skip weekends for sample data
        if (dayOfWeek !== 0 && dayOfWeek !== 6) {
          const clockIn = `0${8 + Math.floor(Math.random() * 2)}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`;
          const clockOut = `17:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`;
          const lateMinutes = Math.max(0, (parseInt(clockIn.split(':')[0]) * 60 + parseInt(clockIn.split(':')[1])) - (9 * 60));
          
          data.push({
            date: date.toISOString().split('T')[0],
            day: date.toLocaleDateString('en-US', { weekday: 'short' }),
            clockIn,
            clockOut,
            lateBy: lateMinutes > 0 ? `${lateMinutes}min` : 'On Time',
            status: lateMinutes > 15 ? 'Late' : 'Present',
            hours: '8.0'
          });
        }
      }
      
      return data;
    };
    
    setAttendanceData(generateData());
  }, [filterMonth, filterYear]);

  const calculateStats = () => {
    const totalDays = attendanceData.length;
    const presentDays = attendanceData.filter(d => d.status !== 'Absent').length;
    const lateDays = attendanceData.filter(d => d.status === 'Late').length;
    const absentDays = totalDays - presentDays;
    
    return {
      totalDays,
      presentDays,
      lateDays,
      absentDays,
      attendanceRate: totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0
    };
  };

  const stats = calculateStats();

  const exportToCSV = () => {
    const csv = [
      ['Date', 'Day', 'Clock In', 'Clock Out', 'Late By', 'Status', 'Hours'],
      ...attendanceData.map(row => [
        row.date,
        row.day,
        row.clockIn,
        row.clockOut,
        row.lateBy,
        row.status,
        row.hours
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance_${filterYear}_${filterMonth}.csv`;
    a.click();
  };

  return (
    <div className="main-content">
      <div className="header">
        <h1 className="header-title">Attendance History</h1>
        <div className="header-actions">
          <button className="btn" onClick={exportToCSV}>
            <FiDownload /> Export CSV
          </button>
        </div>
      </div>
      
      {/* Stats Summary */}
      <div className="dashboard-grid">
        <div className="card">
          <div className="card-title">Total Working Days</div>
          <div className="card-value">{stats.totalDays}</div>
        </div>
        
        <div className="card">
          <div className="card-title">Days Present</div>
          <div className="card-value">{stats.presentDays}</div>
          <div className="card-percentage">{stats.attendanceRate}%</div>
        </div>
        
        <div className="card">
          <div className="card-title">Days Late</div>
          <div className="card-value">{stats.lateDays}</div>
        </div>
        
        <div className="card">
          <div className="card-title">Days Absent</div>
          <div className="card-value">{stats.absentDays}</div>
        </div>
      </div>
      
      {/* Filters */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FiFilter /> Filter by Month
        </h3>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <div className="form-group" style={{ flex: 1 }}>
            <select 
              className="form-input"
              value={filterMonth}
              onChange={(e) => setFilterMonth(parseInt(e.target.value))}
            >
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {new Date(2000, i).toLocaleString('default', { month: 'long' })}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group" style={{ flex: 1 }}>
            <select 
              className="form-input"
              value={filterYear}
              onChange={(e) => setFilterYear(parseInt(e.target.value))}
            >
              {Array.from({ length: 5 }, (_, i) => {
                const year = new Date().getFullYear() - 2 + i;
                return <option key={year} value={year}>{year}</option>;
              })}
            </select>
          </div>
        </div>
      </div>
      
      {/* Attendance Table */}
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Day</th>
              <th>Clock In</th>
              <th>Clock Out</th>
              <th>Late By</th>
              <th>Status</th>
              <th>Hours</th>
            </tr>
          </thead>
          <tbody>
            {attendanceData.map((row, index) => (
              <tr key={index}>
                <td>{row.date}</td>
                <td>{row.day}</td>
                <td>
                  <span className={`badge ${row.clockIn > '09:15' ? 'badge-warning' : 'badge-success'}`}>
                    {row.clockIn}
                  </span>
                </td>
                <td>{row.clockOut}</td>
                <td>
                  <span className={`badge ${row.lateBy === 'On Time' ? 'badge-success' : 'badge-warning'}`}>
                    {row.lateBy}
                  </span>
                </td>
                <td>
                  <span className={`badge ${
                    row.status === 'Present' ? 'badge-success' :
                    row.status === 'Late' ? 'badge-warning' :
                    'badge-danger'
                  }`}>
                    {row.status}
                  </span>
                </td>
                <td>{row.hours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceHistory;