import React from 'react';
import Header from '../../components/Header';
import Hero from '../../components/Hero';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Header />
      <Hero />
    </div>
  );
};

export default LandingPage;