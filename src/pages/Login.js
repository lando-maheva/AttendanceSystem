// src/pages/Login.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiLogIn, FiClock, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials({
      ...credentials,
      [name]: value
    });
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!credentials.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(credentials.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!credentials.password) {
      newErrors.password = 'Password is required';
    } else if (credentials.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock successful login
    const mockUser = {
      name: 'John Paul',
      email: credentials.email,
      role: 'employee',
      id: 'EMP001'
    };
    
    // Remember me functionality
    if (rememberMe) {
      localStorage.setItem('rememberedEmail', credentials.email);
    }
    
    onLogin(mockUser);
    navigate('/dashboard');
    
    setLoading(false);
  };

  // Pre-fill remembered email
  React.useEffect(() => {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
      setCredentials(prev => ({ ...prev, email: rememberedEmail }));
      setRememberMe(true);
    }
  }, []);

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-left">
          <div className="auth-box">
            <div className="auth-header">
              <div className="auth-logo">
                <div className="auth-logo-icon">
                  <FiClock />
                </div>
                Smart Attendance
              </div>
              <h1 className="auth-title">Welcome Back</h1>
              <p className="auth-subtitle">
                Sign in to your account to access the employee attendance system
              </p>
            </div>
            
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  name="email"
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  value={credentials.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                />
                <FiMail className="form-icon" />
                {errors.email && (
                  <div className="form-error">
                    <FiAlertCircle /> {errors.email}
                  </div>
                )}
              </div>
              
              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <label className="form-label">Password</label>
                  <Link to="/forgot-password" className="auth-link" style={{ fontSize: '14px' }}>
                    Forgot Password?
                  </Link>
                </div>
                <input
                  type="password"
                  name="password"
                  className={`form-input ${errors.password ? 'error' : ''}`}
                  value={credentials.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                />
                <FiLock className="form-icon" />
                {errors.password && (
                  <div className="form-error">
                    <FiAlertCircle /> {errors.password}
                  </div>
                )}
              </div>
              
              <div className="form-group" style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
                <input
                  type="checkbox"
                  id="rememberMe"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  style={{ marginRight: '10px', width: '18px', height: '18px' }}
                />
                <label htmlFor="rememberMe" style={{ color: '#4a5568', fontSize: '14px', cursor: 'pointer' }}>
                  Remember me
                </label>
              </div>
              
              <div className="form-footer">
                <button 
                  type="submit" 
                  className={`btn-auth ${loading ? 'loading' : ''}`}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <div className="loading-spinner"></div>
                      Signing In...
                    </>
                  ) : (
                    <>
                      <FiLogIn /> Sign In
                    </>
                  )}
                </button>
              </div>
              
              <div className="auth-links">
                Don't have an account? 
                <Link to="/create-account" className="auth-link">
                  Create Account
                </Link>
              </div>
              
              <div className="auth-divider">
                <span>Or continue with</span>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                <button 
                  type="button" 
                  className="btn"
                  style={{ 
                    backgroundColor: '#f8fafc',
                    color: '#4a5568',
                    border: '2px solid #e2e8f0',
                    padding: '12px',
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Google
                </button>
                
                <button 
                  type="button" 
                  className="btn"
                  style={{ 
                    backgroundColor: '#f8fafc',
                    color: '#4a5568',
                    border: '2px solid #e2e8f0',
                    padding: '12px',
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#000000">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  GitHub
                </button>
              </div>
            </form>
          </div>
        </div>
        
        <div className="auth-right">
          <div className="auth-right-content">
            <h2 className="auth-right-title">Streamline Your Workforce Management</h2>
            <p className="auth-right-subtitle">
              Join thousands of companies using Smart Attendance for efficient employee tracking
            </p>
            
            <div className="auth-features">
              <div className="auth-feature">
                <div className="auth-feature-icon">
                  <FiClock />
                </div>
                <div className="auth-feature-text">
                  <h4>Real-time Tracking</h4>
                  <p>Monitor attendance and clock-ins in real-time with detailed analytics</p>
                </div>
              </div>
              
              <div className="auth-feature">
                <div className="auth-feature-icon">
                  <FiCheckCircle />
                </div>
                <div className="auth-feature-text">
                  <h4>Automated Reports</h4>
                  <p>Generate comprehensive attendance reports automatically</p>
                </div>
              </div>
              
              <div className="auth-feature">
                <div className="auth-feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
                <div className="auth-feature-text">
                  <h4>Secure & Reliable</h4>
                  <p>Enterprise-grade security with 99.9% uptime guarantee</p>
                </div>
              </div>
            </div>
            
            <div style={{ marginTop: '40px', opacity: 0.8, fontSize: '14px' }}>
              <p>"Smart Attendance reduced our admin work by 70%"</p>
              <p style={{ fontWeight: '600', marginTop: '5px' }}>- TechCorp HR Manager</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;