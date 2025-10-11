import React, { useState } from 'react';
import './Login.css';

const Login = ({ onToggleForm, onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(formData);
  };

  return (
    <div className="auth-form-container">
      <h2 className="auth-title">Welcome Back</h2>
      <p className="auth-subtitle">Sign in to your account</p>
      
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email" className="form-label">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="form-input"
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="form-input"
            placeholder="Enter your password"
            required
          />
        </div>

        <div className="form-options">
          <label className="checkbox-container">
            <input type="checkbox" />
            <span className="checkmark"></span>
            Remember me
          </label>
          <a href="#forgot" className="forgot-link">Forgot password?</a>
        </div>

        <button type="submit" className="auth-button primary">
          Sign In
        </button>
      </form>

      <div className="auth-divider">
        <span>or</span>
      </div>

      <div className="social-auth">
        <button className="social-button google">
          <span className="social-icon">🔍</span>
          Continue with Google
        </button>
        <button className="social-button facebook">
          <span className="social-icon">📘</span>
          Continue with Facebook
        </button>
      </div>

      <p className="auth-switch">
        Don't have an account? 
        <button type="button" className="switch-link" onClick={onToggleForm}>
          Sign up
        </button>
      </p>
    </div>
  );
};

export default Login;