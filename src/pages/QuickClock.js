// src/pages/QuickClock.js
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiClock, FiHome, FiCheck } from 'react-icons/fi';
import ClockButton from '../components/ClockButton';

const QuickClock = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  
  const userId = params.get('id') || 'EMP001';
  const userName = params.get('name') || 'Employee';

  const handleSuccess = (action) => {
    // Show success message for 2 seconds then redirect
    setTimeout(() => {
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <div className="main-content" style={{ maxWidth: '500px', margin: '0 auto' }}>
      <div className="clock-card" style={{ marginTop: '50px' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ 
            width: '80px', 
            height: '80px', 
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            color: 'white',
            fontSize: '32px'
          }}>
            <FiClock />
          </div>
          <h2 style={{ marginBottom: '10px' }}>Quick Clock In/Out</h2>
          <p style={{ color: '#666', marginBottom: '5px' }}>{userName}</p>
          <p style={{ color: '#999', fontSize: '14px' }}>ID: {userId}</p>
        </div>
        
        <ClockButton 
          userId={userId}
          userName={userName}
          onClockIn={() => handleSuccess('clockIn')}
          onClockOut={() => handleSuccess('clockOut')}
        />
        
        <div style={{ marginTop: '30px', textAlign: 'center' }}>
          <button 
            className="btn"
            onClick={() => navigate('/dashboard')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              margin: '0 auto',
              backgroundColor: '#f5f5f5',
              color: '#333'
            }}
          >
            <FiHome /> Back to Dashboard
          </button>
        </div>
      </div>
      
      {/* Success Message Placeholder */}
      <div className="success-message" style={{ 
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: '#4CAF50',
        color: 'white',
        padding: '15px 25px',
        borderRadius: '10px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        opacity: 0,
        transform: 'translateX(100%)',
        transition: 'all 0.3s ease'
      }}>
        <FiCheck /> Clock action successful!
      </div>
    </div>
  );
};

export default QuickClock;