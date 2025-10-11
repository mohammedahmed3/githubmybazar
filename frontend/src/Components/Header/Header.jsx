import React from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../common/Logo';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate('/login');
  };
  const handleContactClick = () => {
    navigate('/contact');
  };
  const handleProducts = () =>{
    navigate('/products');
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Logo />
          <nav className="navigation">
            <ul className="nav-links">
              <li><a href="#categories" onClick={handleProducts}
              >Categories</a></li>
              <li><a href="#deals">Deals</a></li>
              <li><a href="#new-arrivals">New Arrivals</a></li>
              <li><a href="#stores">Stores</a></li>
              <button onClick={handleContactClick} className="nav-button">
                  Contact Us
                </button>
            </ul>
          </nav>
          <div className="header-actions">
            <div className="search-bar">
              <input type="text" placeholder="Search" />
            </div>
            <div className="currency-selector">
              <select>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
              </select>
            </div>
            <button className="login-btn" onClick={handleLoginClick}>
              Login
            </button>
            <div className="icons">
              <span className="cart-icon">🛒</span>
              <span className="seller-icon">👤</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;