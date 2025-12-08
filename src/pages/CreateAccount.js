// src/pages/CreateAccount.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FiUser, 
  FiMail, 
  FiPhone, 
  FiLock, 
  FiCalendar,
  FiCheckCircle,
  FiAlertCircle,
  FiUsers,
  FiBriefcase
} from 'react-icons/fi';

const CreateAccount = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    telephone: '',
    password: '',
    confirmPassword: '',
    gender: '',
    department: '',
    employeeId: ''
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateStep1 = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.telephone) {
      newErrors.telephone = 'Phone number is required';
    } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.telephone.replace(/\D/g, ''))) {
      newErrors.telephone = 'Phone number is invalid';
    }
    
    return newErrors;
  };

  const validateStep2 = () => {
    const newErrors = {};
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, and number';
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!formData.gender) {
      newErrors.gender = 'Gender is required';
    }
    
    if (!agreedToTerms) {
      newErrors.terms = 'You must agree to the terms and conditions';
    }
    
    return newErrors;
  };

  const handleNextStep = () => {
    const stepErrors = validateStep1();
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setStep(2);
  };

  const handlePrevStep = () => {
    setStep(1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const stepErrors = validateStep2();
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Registration data:', formData);
    
    // Show success message
    alert('Account created successfully! Please check your email to verify your account.');
    navigate('/login');
    
    setLoading(false);
  };

  const passwordStrength = () => {
    if (!formData.password) return { score: 0, text: 'None', color: '#e2e8f0' };
    
    let score = 0;
    if (formData.password.length >= 8) score++;
    if (/[a-z]/.test(formData.password)) score++;
    if (/[A-Z]/.test(formData.password)) score++;
    if (/[0-9]/.test(formData.password)) score++;
    if (/[^A-Za-z0-9]/.test(formData.password)) score++;
    
    const levels = [
      { text: 'Very Weak', color: '#e53e3e' },
      { text: 'Weak', color: '#ed8936' },
      { text: 'Fair', color: '#ecc94b' },
      { text: 'Good', color: '#48bb78' },
      { text: 'Strong', color: '#38a169' },
      { text: 'Very Strong', color: '#2f855a' }
    ];
    
    return levels[score];
  };

  const strength = passwordStrength();

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-left">
          <div className="auth-box">
            <div className="auth-header">
              <div className="auth-logo">
                <div className="auth-logo-icon">
                  <FiUsers />
                </div>
                Smart Attendance
              </div>
              <h1 className="auth-title">Create Account</h1>
              <p className="auth-subtitle">
                Join Smart Attendance to streamline your workforce management
              </p>
              
              {/* Progress Steps */}
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '30px',
                gap: '20px'
              }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  flexDirection: 'column',
                  gap: '8px'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: step === 1 ? '#667eea' : '#e2e8f0',
                    color: step === 1 ? 'white' : '#a0aec0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '600',
                    fontSize: '16px',
                    transition: 'all 0.3s'
                  }}>
                    1
                  </div>
                  <span style={{ 
                    fontSize: '12px', 
                    fontWeight: '600',
                    color: step === 1 ? '#667eea' : '#a0aec0'
                  }}>
                    Personal Info
                  </span>
                </div>
                
                <div style={{ 
                  width: '50px', 
                  height: '2px', 
                  background: '#e2e8f0',
                  margin: '0 5px'
                }}></div>
                
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  flexDirection: 'column',
                  gap: '8px'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: step === 2 ? '#667eea' : '#e2e8f0',
                    color: step === 2 ? 'white' : '#a0aec0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '600',
                    fontSize: '16px',
                    transition: 'all 0.3s'
                  }}>
                    2
                  </div>
                  <span style={{ 
                    fontSize: '12px', 
                    fontWeight: '600',
                    color: step === 2 ? '#667eea' : '#a0aec0'
                  }}>
                    Security
                  </span>
                </div>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="auth-form">
              {step === 1 ? (
                <>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        className={`form-input ${errors.firstName ? 'error' : ''}`}
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="John"
                      />
                      <FiUser className="form-icon" />
                      {errors.firstName && (
                        <div className="form-error">
                          <FiAlertCircle /> {errors.firstName}
                        </div>
                      )}
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        className={`form-input ${errors.lastName ? 'error' : ''}`}
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Doe"
                      />
                      <FiUser className="form-icon" />
                      {errors.lastName && (
                        <div className="form-error">
                          <FiAlertCircle /> {errors.lastName}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      className={`form-input ${errors.email ? 'error' : ''}`}
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john.doe@company.com"
                    />
                    <FiMail className="form-icon" />
                    {errors.email && (
                      <div className="form-error">
                        <FiAlertCircle /> {errors.email}
                      </div>
                    )}
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      name="telephone"
                      className={`form-input ${errors.telephone ? 'error' : ''}`}
                      value={formData.telephone}
                      onChange={handleChange}
                      placeholder="+1 (555) 123-4567"
                    />
                    <FiPhone className="form-icon" />
                    {errors.telephone && (
                      <div className="form-error">
                        <FiAlertCircle /> {errors.telephone}
                      </div>
                    )}
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Department</label>
                    <select
                      name="department"
                      className={`form-input ${errors.department ? 'error' : ''}`}
                      value={formData.department}
                      onChange={handleChange}
                    >
                      <option value="">Select Department</option>
                      <option value="engineering">Engineering</option>
                      <option value="hr">Human Resources</option>
                      <option value="sales">Sales</option>
                      <option value="marketing">Marketing</option>
                      <option value="finance">Finance</option>
                      <option value="operations">Operations</option>
                    </select>
                    <FiBriefcase className="form-icon" />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Employee ID (Optional)</label>
                    <input
                      type="text"
                      name="employeeId"
                      className="form-input"
                      value={formData.employeeId}
                      onChange={handleChange}
                      placeholder="EMP-001"
                    />
                    <FiCalendar className="form-icon" />
                  </div>
                  
                  <div className="form-footer">
                    <button 
                      type="button" 
                      className="btn-auth"
                      onClick={handleNextStep}
                    >
                      Continue to Security
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="form-group">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      name="password"
                      className={`form-input ${errors.password ? 'error' : ''}`}
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Create a strong password"
                    />
                    <FiLock className="form-icon" />
                    
                    {/* Password Strength Meter */}
                    {formData.password && (
                      <div style={{ marginTop: '10px' }}>
                        <div style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between',
                          marginBottom: '5px'
                        }}>
                          <span style={{ fontSize: '12px', color: '#4a5568' }}>
                            Password strength: <strong style={{ color: strength.color }}>{strength.text}</strong>
                          </span>
                          <span style={{ fontSize: '12px', color: '#4a5568' }}>
                            {formData.password.length}/8
                          </span>
                        </div>
                        <div style={{
                          height: '6px',
                          background: '#e2e8f0',
                          borderRadius: '3px',
                          overflow: 'hidden'
                        }}>
                          <div style={{
                            width: `${(strength.score / 5) * 100}%`,
                            height: '100%',
                            background: strength.color,
                            transition: 'all 0.3s'
                          }}></div>
                        </div>
                        <div style={{ 
                          fontSize: '12px', 
                          color: '#718096',
                          marginTop: '8px'
                        }}>
                          Must contain uppercase, lowercase, number, and special character
                        </div>
                      </div>
                    )}
                    
                    {errors.password && (
                      <div className="form-error">
                        <FiAlertCircle /> {errors.password}
                      </div>
                    )}
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Confirm Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm your password"
                    />
                    <FiLock className="form-icon" />
                    {errors.confirmPassword && (
                      <div className="form-error">
                        <FiAlertCircle /> {errors.confirmPassword}
                      </div>
                    )}
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Gender</label>
                    <div style={{ display: 'flex', gap: '15px', marginTop: '8px' }}>
                      {['Male', 'Female', 'Other'].map((gender) => (
                        <label key={gender} style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '8px',
                          cursor: 'pointer'
                        }}>
                          <input
                            type="radio"
                            name="gender"
                            value={gender.toLowerCase()}
                            checked={formData.gender === gender.toLowerCase()}
                            onChange={handleChange}
                            style={{ width: '18px', height: '18px' }}
                          />
                          <span style={{ color: '#4a5568' }}>{gender}</span>
                        </label>
                      ))}
                    </div>
                    {errors.gender && (
                      <div className="form-error">
                        <FiAlertCircle /> {errors.gender}
                      </div>
                    )}
                  </div>
                  
                  <div className="form-group" style={{ marginBottom: '30px' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <input
                        type="checkbox"
                        id="terms"
                        checked={agreedToTerms}
                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                        style={{ marginTop: '4px', width: '18px', height: '18px', flexShrink: 0 }}
                      />
                      <label htmlFor="terms" style={{ color: '#4a5568', fontSize: '14px', cursor: 'pointer', lineHeight: '1.5' }}>
                        I agree to the{' '}
                        <Link to="/terms" className="auth-link">Terms of Service</Link>
                        {' '}and{' '}
                        <Link to="/privacy" className="auth-link">Privacy Policy</Link>
                        . I understand that my data will be processed in accordance with company policies.
                      </label>
                    </div>
                    {errors.terms && (
                      <div className="form-error">
                        <FiAlertCircle /> {errors.terms}
                      </div>
                    )}
                  </div>
                  
                  <div className="form-footer">
                    <div style={{ display: 'flex', gap: '15px' }}>
                      <button 
                        type="button" 
                        className="btn"
                        onClick={handlePrevStep}
                        style={{ 
                          flex: 1,
                          backgroundColor: '#f8fafc',
                          color: '#4a5568',
                          border: '2px solid #e2e8f0',
                          padding: '16px',
                          borderRadius: '10px',
                          fontSize: '16px',
                          fontWeight: '600',
                          cursor: 'pointer'
                        }}
                      >
                        Back
                      </button>
                      
                      <button 
                        type="submit" 
                        className={`btn-auth ${loading ? 'loading' : ''}`}
                        disabled={loading}
                        style={{ flex: 1 }}
                      >
                        {loading ? (
                          <>
                            <div className="loading-spinner"></div>
                            Creating Account...
                          </>
                        ) : (
                          <>
                            <FiCheckCircle /> Create Account
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </>
              )}
              
              <div className="auth-links">
                Already have an account? 
                <Link to="/login" className="auth-link">
                  Sign In
                </Link>
              </div>
            </form>
          </div>
        </div>
        
        <div className="auth-right">
          <div className="auth-right-content">
            <h2 className="auth-right-title">Join Our Growing Community</h2>
            <p className="auth-right-subtitle">
              Over 10,000 companies trust Smart Attendance for their workforce management
            </p>
            
            <div className="auth-features">
              <div className="auth-feature">
                <div className="auth-feature-icon">
                  <FiCheckCircle />
                </div>
                <div className="auth-feature-text">
                  <h4>Easy Setup</h4>
                  <p>Get started in minutes with our intuitive setup process</p>
                </div>
              </div>
              
              <div className="auth-feature">
                <div className="auth-feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                  </svg>
                </div>
                <div className="auth-feature-text">
                  <h4>Secure Data</h4>
                  <p>End-to-end encryption with regular security audits</p>
                </div>
              </div>
              
              <div className="auth-feature">
                <div className="auth-feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                  </svg>
                </div>
                <div className="auth-feature-text">
                  <h4>24/7 Support</h4>
                  <p>Dedicated support team available round the clock</p>
                </div>
              </div>
            </div>
            
            <div style={{ 
              marginTop: '40px', 
              padding: '20px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '10px',
              backdropFilter: 'blur(10px)'
            }}>
              <p style={{ fontStyle: 'italic', marginBottom: '10px' }}>
                "Smart Attendance transformed how we manage our remote teams. Highly recommended!"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <FiUser />
                </div>
                <div>
                  <p style={{ fontWeight: '600', fontSize: '14px' }}>Sarah Johnson</p>
                  <p style={{ fontSize: '12px', opacity: 0.8 }}>HR Director, TechSolutions Inc.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAccount;