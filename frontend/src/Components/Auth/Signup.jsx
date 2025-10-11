import React, { useState } from 'react';
import './Signup.css';

const Signup = ({ onToggleForm, onSignup }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'shopper'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSignup(formData);
  };

  return (
    <div className="auth-form-container">
      <h2 className="auth-title">Join Big Bazzar</h2>
      <p className="auth-subtitle">Create your account</p>
      
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="name-fields">
          <div className="form-group">
            <label htmlFor="firstName" className="form-label">First Name</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className="form-input"
              placeholder="First name"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="lastName" className="form-label">Last Name</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className="form-input"
              placeholder="Last name"
              required
            />
          </div>
        </div>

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
          <label htmlFor="userType" className="form-label">I want to</label>
          <select
            id="userType"
            name="userType"
            value={formData.userType}
            onChange={handleChange}
            className="form-input"
          >
            <option value="shopper">Shop on Big Bazzar</option>
            <option value="seller">Sell on Big Bazzar</option>
          </select>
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
            placeholder="Create a password"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="form-input"
            placeholder="Confirm your password"
            required
          />
        </div>

        <div className="form-options">
          <label className="checkbox-container">
            <input type="checkbox" required />
            <span className="checkmark"></span>
            I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>
          </label>
        </div>

        <button type="submit" className="auth-button primary">
          Create Account
        </button>
      </form>

      <div className="auth-divider">
        <span>or</span>
      </div>

      <div className="social-auth">
        <button className="social-button google">
          <span className="social-icon">🔍</span>
          Sign up with Google
        </button>
        <button className="social-button facebook">
          <span className="social-icon">📘</span>
          Sign up with Facebook
        </button>
      </div>

      <p className="auth-switch">
        Already have an account? 
        <button type="button" className="switch-link" onClick={onToggleForm}>
          Sign in
        </button>
      </p>
    </div>
  );
};

export default Signup;