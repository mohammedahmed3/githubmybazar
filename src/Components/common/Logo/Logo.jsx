import React from 'react';
import './Logo.css';
import logoImage from '../../../assets/images/logo.png';
import { useNavigate } from 'react-router';

const Logo = () => {

  const navigate = useNavigate();
  const handleClick = () => {
    navigate('/');
  }

  return (
    <div className="logo">
      <img src={logoImage} alt="Big Bazzar" className="logo-image" 
      onClick={handleClick}/>
    </div>
  );
};

export default Logo;