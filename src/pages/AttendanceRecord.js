// pages/AttendanceRecord.js
import React from 'react';

const AttendanceRecord = () => {
  const attendanceStats = {
    present: 0,
    lateCheckIns: 0,
    checkIns: 0,
    checkOuts: 0
  };

  return (
    <div className="main-content">
      <div className="header">
        <h1 className="header-title">Employee Attendance Record</h1>
      </div>
      
      <div className="dashboard-grid">
        <div className="card">
          <div className="card-title">Attendance</div>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div className="card-value">Present</div>
            <div style={{ 
              backgroundColor: '#e8f5e9',
              color: '#2e7d32',
              padding: '10px 15px',
              borderRadius: '6px',
              fontSize: '20px',
              fontWeight: '700'
            }}>
              {attendanceStats.present}
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="card-title">Late Check-ins</div>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div className="card-value">Late</div>
            <div style={{ 
              backgroundColor: '#fff8e1',
              color: '#f57c00',
              padding: '10px 15px',
              borderRadius: '6px',
              fontSize: '20px',
              fontWeight: '700'
            }}>
              {attendanceStats.lateCheckIns}
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="card-title">Check-ins</div>
          <div className="card-value">{attendanceStats.checkIns}</div>
        </div>
        
        <div className="card">
          <div className="card-title">Check-outs</div>
          <div className="card-value">{attendanceStats.checkOuts}</div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceRecord;