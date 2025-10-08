import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import ContactPage from './pages/ContactPage';
import './App.css';
import Products from './pages/Products/Products';
import Header from './components/Header';


function App() {
  return (
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path = '/products' element = {<Products />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </div>
  );
}

export default App;