import React from 'react';
import Header from '../../components/Header';
import Hero from '../../components/Hero';
import Logo from "../../Components/common/Logo";
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Header Logo = {Logo}/>
      <Hero/>
    </div>
  );
};

export default LandingPage;