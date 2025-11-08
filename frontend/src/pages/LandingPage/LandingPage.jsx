import React from 'react';
import Hero from '../../Components/Hero/Hero';
import Whatsapp from '../../Components/Whatsapp';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Hero/>
      <Whatsapp />
    </div>
  );
};

export default LandingPage;