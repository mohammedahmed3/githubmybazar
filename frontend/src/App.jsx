import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage/LandingPage';
import AuthPage from './pages/AuthPage';
import ContactPage from './pages/ContactPage/ContactPage';
import './App.css';
import Products from './pages/Products/Products';
import Header from './components/Header';
import Categories from './pages/Categories/Categories';
import CategoryDetails from './pages/CategoryDetails/CategoryDetails';
import Layout from './Components/Layout/Layout';


function App() {
  return (
      <div className="App">
        <Routes>
          <Route element = {<Layout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path = '/products' element = {<Products />} />
            <Route path = '/categories' element = {<Categories/>} />
            <Route path="/category/:slug" element={<CategoryDetails/>} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>
        </Routes>
      </div>
  );
}

export default App;