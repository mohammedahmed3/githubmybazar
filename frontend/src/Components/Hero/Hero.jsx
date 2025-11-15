import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useUserProfile } from '../../hooks/useUserProfile';
import Button from '../common/Logo/Button';
import './Hero.css';

const Hero = () => {
  const { user } = useAuth();
  const { userProfile } = useUserProfile();
  const navigate = useNavigate();

  const handleOnBoardClick = () => {
    if (!user) {
      // If not logged in, open login in same tab
      window.open('/login', '_self');
      return;
    }

    if (userProfile?.role === 'seller') {
      // If already a seller, go to seller portal
      window.open('/seller-portal', '_self');
    } else {
      // If not a seller, go to vendor application
      window.open('/vendor-registration', '_self');
    }
  };
  const handleShopNow = () => {
    navigate('/categories');
  };

  // Get the appropriate button text
  const getButtonText = () => {
    if (!user) return 'Join As Seller';
    return userProfile?.role === 'seller' ? 'Seller Portal' : 'Join As Seller';
  };

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">Welcome To Big Bazzaar</h1>
          <p className="hero-subtitle">Your Global Shopping Destination</p>
          <p className="hero-tagline">Global Marketplace - Shop Worldwide</p>
          <div className="hero-actions">
            <Button variant="primary" size="large" onClick={handleShopNow}>
              Shop Now
            </Button>
            <Button 
              variant="secondary" 
              size="large" 
              onClick={handleOnBoardClick}
            >
              {getButtonText()}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;