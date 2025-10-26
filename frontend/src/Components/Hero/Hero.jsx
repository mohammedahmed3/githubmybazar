import React from 'react';
import Button from '../common/Logo/Button';
import './Hero.css';

const handleOnBoardClick = () => {
    window.open('/vendor-registration', '_blank');
  };

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">Welcome To Big Bazzar</h1>
          <p className="hero-subtitle">Your Global Shopping Destination</p>
          <p className="hero-tagline">Global Marketplace - Shop Worldwide</p>
          <div className="hero-actions">
            <Button variant="primary" size="large">
              Shop Now
            </Button>
            <Button variant="secondary" size="large" onClick={handleOnBoardClick}>
              Join As Seller
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;