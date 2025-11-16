import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage/LandingPage';
import AuthPage from './pages/AuthPage';
import ContactPage from './pages/ContactPage/ContactPage';
import './App.css';
import Products from './pages/Products/Products';
import Categories from './pages/Categories/Categories';
import CategoryDetails from './pages/CategoryDetails/CategoryDetails';
import Layout from './Components/Layout/Layout';
import Dashboard from './pages/Dashboard/Dashboard';
import ProtectedRoute from './Components/ProtectedRoute';
import VendorRegistration from './pages/VendorRegistration/VendorRegistration';
import Profile from './pages/Dashboard/Profile';
import ProductDetails from './pages/ProductDetails/ProductDetails';
import AdminDashboard from './pages/AdminDashboard/AdminDashboard';
import VendorThankYou from './pages/VendorRegistration/VendorThankYou';
import SellerPortal from './pages/SellerPortal/SellerPortal';
import Cart from './pages/Cart/Cart';
import CheckoutSuccess from "./pages/CheckoutSuccess/CheckoutSuccess";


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
            <Route path = "/dash" element = {
              <ProtectedRoute>
                <Dashboard/> 
              </ProtectedRoute>} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/vendor-registration" element={<VendorRegistration />} />
            <Route path="/profile" element={<Profile />} />
            <Route path ="/product/:id" element={<ProductDetails />} />
            <Route path = "/admin" element={<AdminDashboard />} />
            <Route path = "/vendor-confirmation" element={<VendorThankYou />} />
            <Route path = "/seller-portal" element={<SellerPortal />} />
            <Route path = "/cart" element={<Cart />} />
            <Route path="/checkout-success" element={<CheckoutSuccess />} />
          </Route>
        </Routes>
      </div>
  );
}

export default App;