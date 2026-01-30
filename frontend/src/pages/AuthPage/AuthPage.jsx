import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AuthPage.css';
import { supabase } from '../../services/supabase-client'
import { useAuth } from '../../context/AuthContext';


const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'customer'
  });
  const navigate = useNavigate();

  const handleToggleForm = () => {
    setIsLogin(!isLogin);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      userType: 'customer'
    });
  };
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLogin) {
      // --- LOGIN LOGIC ---
      const { data, error } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });

      if (error) {
        alert('Login failed: ' + error.message);
        console.error(error);
      } else {
        console.log('Session:', data);
        navigate('/dash');
      }

    } else {
      // --- SIGNUP LOGIC ---
      if (formData.password !== formData.confirmPassword) {
        alert('Passwords do not match!');
        return;
      }

      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            first_name: formData.firstName,
            last_name: formData.lastName,
            user_type: formData.userType, // 'customer' or 'seller'
          },
        },
    });

    if (error) {
      alert('Signup failed: ' + error.message);
      console.error(error);
    } else {
      const emailPayload = {
        email: formData.email,
        firstName: formData.firstName,
        userId: data?.user?.id ?? null,
        type: 'confirmation'
      };
      const { error: emailError } = await supabase.functions.invoke('send-confirmation', {
        body: emailPayload
      });
      if (emailError) {
        console.warn('Confirmation email failed:', emailError.message);
      }
      alert('Signup successful! Please check your email for confirmation.');
      console.log('User:', data);
      navigate('/products');
    }
  }
};

const handleGoogleLogin = async () => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: window.location.origin + '/dashboard' },
  });
  if (error) console.error(error);
};


  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div className="auth-page">

      {/* Main Content */}
      <main className="auth-main">
        <div className="auth-container">
          {/* Left Side - Branding */}
          <div className="auth-branding">
            <div className="branding-content">
              <h1 className="branding-title">
                {isLogin ? 'Welcome Back!' : 'Join Big Bazzar'}
              </h1>
              <p className="branding-subtitle">
                {isLogin 
                  ? 'Sign in to access your personalized shopping experience and track your orders.' 
                  : 'Create your account to start shopping from global sellers or become a seller yourself.'
                }
              </p>
              <div className="branding-features">
                <div className="feature-item">
                  <span className="feature-icon">🌍</span>
                  <span>Global Marketplace</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🛡️</span>
                  <span>Secure Payments</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🚀</span>
                  <span>Fast Delivery</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="auth-form-container">
            <div className="form-wrapper">
              <div className="form-header">
                <h2>{isLogin ? 'Sign In' : 'Create Account'}</h2>
                <p>{isLogin ? 'Enter your credentials to continue' : 'Join our community today'}</p>
              </div>

              <form className="auth-form" onSubmit={handleSubmit}>
                {!isLogin && (
                  <div className="name-fields">
                    <div className="form-group">
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="First Name"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="Last Name"
                        required
                      />
                    </div>
                  </div>
                )}

                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                {!isLogin && (
                  <div className="form-group">
                    <select
                      name="userType"
                      value={formData.userType}
                      onChange={handleChange}
                      className="form-input"
                    >
                      <option value="customer">I want to shop</option>
                      <option value="seller">I want to sell</option>
                    </select>
                  </div>
                )}

                <div className="form-group">
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Enter your password"
                    required
                  />
                </div>

                {!isLogin && (
                  <div className="form-group">
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Confirm your password"
                      required
                    />
                  </div>
                )}

                {isLogin && (
                  <div className="form-options">
                    <label className="checkbox-label">
                      <input type="checkbox" />
                      <span className="checkmark"></span>
                      Remember me
                    </label>
                    <a href="#forgot" className="forgot-link">Forgot password?</a>
                  </div>
                )}

                {!isLogin && (
                  <div className="form-options">
                    <label className="checkbox-label">
                      <input type="checkbox" required />
                      <span className="checkmark"></span>
                      I agree to the <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>
                    </label>
                  </div>
                )}

                <button type="submit" className="submit-button primary">
                  {isLogin ? 'Sign In' : 'Create Account'}
                </button>
              </form>

              <div className="auth-divider">
                <span>or continue with</span>
              </div>

              <div className="social-buttons">
                <button type="button" className="social-button google" onClick={handleGoogleLogin}>
                  <span className="social-icon">🔍</span>
                  Google
                </button>
                <button type="button" className="social-button facebook">
                  <span className="social-icon">📘</span>
                  Facebook
                </button>
              </div>

              <div className="auth-switch">
                <p>
                  {isLogin ? "Don't have an account?" : "Already have an account?"}
                  <button type="button" className="switch-link" onClick={handleToggleForm}>
                    {isLogin ? ' Sign up' : ' Sign in'}
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AuthPage;
