// src/pages/ForgotPassword.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiCheckCircle, FiArrowLeft } from 'react-icons/fi';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }
    
    setLoading(true);
    setError('');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock success response
    setSubmitted(true);
    setLoading(false);
  };

  if (submitted) {
    return (
      <div className="auth-container">
        <div className="auth-wrapper">
          <div className="auth-left">
            <div className="auth-box" style={{ textAlign: 'center' }}>
              <div className="auth-header">
                <div className="auth-logo">
                  <div className="auth-logo-icon">
                    <FiCheckCircle />
                  </div>
                  Smart Attendance
                </div>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: '#c6f6d5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  color: '#38a169',
                  fontSize: '32px'
                }}>
                  <FiCheckCircle />
                </div>
                <h1 className="auth-title">Check Your Email</h1>
                <p className="auth-subtitle">
                  We've sent password reset instructions to<br />
                  <strong>{email}</strong>
                </p>
                
                <div style={{ 
                  background: '#f0fff4', 
                  padding: '20px', 
                  borderRadius: '10px',
                  margin: '30px 0',
                  textAlign: 'left'
                }}>
                  <p style={{ marginBottom: '10px', color: '#2d3748' }}>
                    <strong>What's next?</strong>
                  </p>
                  <ul style={{ 
                    color: '#718096', 
                    paddingLeft: '20px',
                    lineHeight: '1.8'
                  }}>
                    <li>Check your email inbox (and spam folder)</li>
                    <li>Click the reset link in the email</li>
                    <li>Create a new password for your account</li>
                  </ul>
                </div>
                
                <div style={{ marginTop: '30px' }}>
                  <button 
                    onClick={() => navigate('/login')}
                    className="btn-auth"
                  >
                    <FiArrowLeft /> Back to Login
                  </button>
                </div>
                
                <div className="auth-links" style={{ marginTop: '20px' }}>
                  Didn't receive the email?{' '}
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="auth-link"
                    style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    Resend
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-left">
          <div className="auth-box">
            <div className="auth-header">
              <div className="auth-logo">
                <div className="auth-logo-icon">
                  <FiMail />
                </div>
                Smart Attendance
              </div>
              <h1 className="auth-title">Forgot Password</h1>
              <p className="auth-subtitle">
                Enter your email address and we'll send you instructions to reset your password
              </p>
            </div>
            
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className={`form-input ${error ? 'error' : ''}`}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  placeholder="Enter your email address"
                />
                <FiMail className="form-icon" />
                {error && (
                  <div className="form-error">
                    {error}
                  </div>
                )}
              </div>
              
              <div className="form-footer">
                <button 
                  type="submit" 
                  className={`btn-auth ${loading ? 'loading' : ''}`}
                  disabled={loading}
                >
                  {loading ? 'Sending...' : 'Send Reset Instructions'}
                </button>
              </div>
              
              <div className="auth-links" style={{ textAlign: 'center' }}>
                <Link to="/login" className="auth-link">
                  <FiArrowLeft /> Back to Login
                </Link>
              </div>
            </form>
          </div>
        </div>
        
        <div className="auth-right">
          <div className="auth-right-content">
            <h2 className="auth-right-title">Secure Account Recovery</h2>
            <p className="auth-right-subtitle">
              We take your account security seriously. Reset your password safely and securely.
            </p>
            
            <div className="auth-features">
              <div className="auth-feature">
                <div className="auth-feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                  </svg>
                </div>
                <div className="auth-feature-text">
                  <h4>Secure Process</h4>
                  <p>Encrypted password reset with time-limited links</p>
                </div>
              </div>
              
              <div className="auth-feature">
                <div className="auth-feature-icon">
                  <FiMail />
                </div>
                <div className="auth-feature-text">
                  <h4>Email Verification</h4>
                  <p>Instructions sent only to verified email addresses</p>
                </div>
              </div>
              
              <div className="auth-feature">
                <div className="auth-feature-icon">
                  <FiCheckCircle />
                </div>
                <div className="auth-feature-text">
                  <h4>Instant Support</h4>
                  <p>Get help from our support team if needed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;