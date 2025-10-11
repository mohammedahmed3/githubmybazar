import React from 'react';
import './Logo.css';
import logoImage from '../../../assets/images/logo.png'; // Adjust path as needed

const Logo = () => {
  return (
    <div className="logo">
      <img src={logoImage} alt="Big Bazzar" className="logo-image" />
    </div>
  );
};

export default Logo;