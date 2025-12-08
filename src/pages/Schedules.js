// pages/Schedules.js
import React from 'react';

const Schedules = () => {
  const days = [
    'Monday', 'Tuesday', 'Wednesday', 'Thursday', 
    'Friday', 'Saturday', 'Sunday'
  ];

  const mondayShift = [
    'Monday', 'Tuesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Sunday'
  ];

  return (
    <div className="main-content">
      <div className="header">
        <h1 className="header-title">Schedules</h1>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        <div className="card">
          <h3 style={{ marginBottom: '20px', color: '#333' }}>Days of Week</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {days.map((day, index) => (
              <li key={index} style={{ 
                padding: '15px', 
                borderBottom: '1px solid #eee',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span>{day}</span>
                <span style={{ 
                  backgroundColor: '#e8f5e9', 
                  color: '#2e7d32',
                  padding: '5px 10px',
                  borderRadius: '4px',
                  fontSize: '12px'
                }}>
                  Active
                </span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="card">
          <h3 style={{ marginBottom: '20px', color: '#333' }}>Monday Shift Schedule</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {mondayShift.map((day, index) => (
              <li key={index} style={{ 
                padding: '15px', 
                borderBottom: '1px solid #eee',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span>{day}</span>
                <span style={{ 
                  color: '#777',
                  fontSize: '14px'
                }}>
                  9:00-17:00
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Schedules;