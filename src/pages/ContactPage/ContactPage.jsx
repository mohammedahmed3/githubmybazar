import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import './ContactPage.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    queryType: 'general'
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', formData);
      alert('Thank you for your message! We will get back to you within 24 hours.');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        queryType: 'general'
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div className="contact-page">
      {/* Header */}
      <header className="contact-header">
        <div className="container">
          <div className="contact-nav">
            <div className="contact-logo" onClick={handleGoHome}>
              <span className="logo-text">Big Bazzar</span>
            </div>
            <button className="back-home" onClick={handleGoHome}>
              ← Back to Home
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="contact-main">
        <div className="container">
          <div className="contact-container">
            {/* Contact Info Section */}
            <div className="contact-info">
              <div className="contact-info-content">
                <h1 className="contact-title">Get in Touch</h1>
                <p className="contact-subtitle">
                  We're here to help! Whether you have questions about shopping, 
                  selling, or anything else, our team is ready to assist you.
                </p>
                
                <div className="contact-methods">
                  <div className="contact-method">
                    <div className="method-icon">📧</div>
                    <div className="method-info">
                      <h3>Email Us</h3>
                      <p>support@bigbazzar.com</p>
                      <span>We'll reply within 24 hours</span>
                    </div>
                  </div>
                  
                  <div className="contact-method">
                    <div className="method-icon">📞</div>
                    <div className="method-info">
                      <h3>Call Us</h3>
                      <p>+1 (555) 123-4567</p>
                      <span>Mon-Fri from 8am to 6pm</span>
                    </div>
                  </div>
                  
                  <div className="contact-method">
                    <div className="method-icon">💬</div>
                    <div className="method-info">
                      <h3>Live Chat</h3>
                      <p>Available 24/7</p>
                      <span>Get instant help</span>
                    </div>
                  </div>
                </div>

                <div className="contact-features">
                  <div className="feature">
                    <span className="feature-icon">🚀</span>
                    <span>Quick Response</span>
                  </div>
                  <div className="feature">
                    <span className="feature-icon">🛡️</span>
                    <span>Secure & Private</span>
                  </div>
                  <div className="feature">
                    <span className="feature-icon">🌍</span>
                    <span>Global Support</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form Section */}
            <div className="contact-form-section">
              <div className="form-wrapper">
                <div className="form-header">
                  <h2>Send us a Message</h2>
                  <p>Fill out the form below and we'll get back to you soon</p>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="name-fields">
                    <div className="form-group">
                      <label htmlFor="firstName" className="form-label">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="Enter your first name"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="lastName" className="form-label">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="Enter your last name"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Enter your email address"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="queryType" className="form-label">
                      Query Type *
                    </label>
                    <select
                      id="queryType"
                      name="queryType"
                      value={formData.queryType}
                      onChange={handleChange}
                      className="form-input"
                      required
                    >
                      <option value="general">General Inquiry</option>
                      <option value="shopping">Shopping Help</option>
                      <option value="seller">Seller Support</option>
                      <option value="technical">Technical Issue</option>
                      <option value="billing">Billing Question</option>
                      <option value="feedback">Feedback</option>
                      <option value="complaint">Complaint</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject" className="form-label">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Brief subject of your message"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="form-input textarea"
                      placeholder="Please describe your query in detail..."
                      rows="5"
                      required
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="submit-button primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="loading-spinner"></span>
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactPage;