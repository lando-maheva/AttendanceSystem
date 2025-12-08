// pages/UserProfile.js
import React, { useState } from 'react';

const UserProfile = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: user?.name || 'JOHN PAUL',
    email: 'johnpaul@gmail.com',
    telephone: '678393833'
  });

  const handleChange = (e) => {
    setUserInfo({
      ...userInfo,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    setIsEditing(false);
    alert('Information updated successfully!');
  };

  return (
    <div className="main-content">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            {userInfo.name.charAt(0)}
          </div>
          <div className="profile-info">
            <h2>{userInfo.name}</h2>
            <p>USER'S INFO</p>
          </div>
        </div>
        
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h3>EDIT INFORMATION</h3>
        </div>
        
        <div className="form-group">
          <label className="form-label">First Name</label>
          <input
            type="text"
            name="name"
            className="form-input"
            value={userInfo.name}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-input"
            value={userInfo.email}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Telephone</label>
          <input
            type="tel"
            name="telephone"
            className="form-input"
            value={userInfo.telephone}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>
        
        <div style={{ marginTop: '30px', display: 'flex', gap: '15px' }}>
          {isEditing ? (
            <>
              <button 
                className="btn btn-primary" 
                onClick={handleSave}
                style={{ flex: 1 }}
              >
                UPDATE
              </button>
              <button 
                className="btn" 
                onClick={() => setIsEditing(false)}
                style={{ 
                  flex: 1,
                  backgroundColor: '#f5f5f5',
                  color: '#333'
                }}
              >
                Cancel
              </button>
            </>
          ) : (
            <button 
              className="btn btn-primary" 
              onClick={() => setIsEditing(true)}
              style={{ flex: 1 }}
            >
              Edit Information
            </button>
          )}
        </div>
        
        <div style={{ marginTop: '30px', color: '#777', fontSize: '14px', textAlign: 'center' }}>
          view and modify user's info • Settings • LOGOUT
        </div>
      </div>
    </div>
  );
};

export default UserProfile;