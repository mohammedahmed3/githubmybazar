import React, { useState, useRef, useEffect } from "react";
import { MenuIcon, XIcon } from "@heroicons/react/outline";
import { useNavigate } from "react-router-dom";
import { User, ShoppingCart, LogOut, LayoutDashboard, Store } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useUserProfile } from "../../hooks/useUserProfile";
import { supabase } from "../../services/supabase-client";
import { useCart } from "../../context/CartContext";

export default function Header({ Logo }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const { user } = useAuth();
  const { userProfile, loading: profileLoading } = useUserProfile();
  const isSeller = userProfile?.role === 'seller';
  const { itemsCount } = useCart();

  const handleNavigation = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const handleUserClick = () => {
    if (user) {
      setIsDropdownOpen((prev) => !prev);
    } else {
      navigate("/login");
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsDropdownOpen(false);
    navigate("/");
  };

  // Close dropdown if user clicks outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Show loading state for user profile
  if (profileLoading) {
    return (
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/80 border-b border-gray-200/50 shadow-sm">
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center cursor-pointer">
            <Logo />
          </div>
          <div className="animate-pulse bg-gray-200 h-6 w-24 rounded"></div>
        </nav>
      </header>
    );
  }

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/80 border-b border-gray-200/50 shadow-sm">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center cursor-pointer"
          onClick={() => handleNavigation("/")}
        >
          <Logo />
        </div>

        {/* Hamburger Icon */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 text-gray-700 hover:text-teal-600 focus:outline-none z-50 transition-colors"
        >
          {isMenuOpen ? (
            <XIcon className="h-6 w-6" />
          ) : (
            <MenuIcon className="h-6 w-6" />
          )}
        </button>

        {/* Navigation Links */}
        <div
          className={`${
            isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
          } lg:opacity-100 lg:visible transition-all duration-300 lg:flex lg:space-x-8
          absolute lg:static top-0 left-0 w-full lg:w-auto h-screen lg:h-auto 
          flex flex-col lg:flex-row items-center justify-center
          backdrop-blur-xl bg-white/95 lg:bg-transparent lg:backdrop-blur-none`}
        >
          <button
            onClick={() => handleNavigation("/categories")}
            className="block py-3 px-6 lg:py-2 lg:px-4 text-gray-700 hover:text-teal-600 font-medium transition-all duration-200 hover:bg-teal-50 lg:hover:bg-transparent rounded-lg lg:rounded-none border-b border-gray-100 lg:border-none w-full lg:w-auto text-left lg:text-center"
          >
            Categories
          </button>
          <button
            onClick={() => handleNavigation("/products")}
            className="block py-3 px-6 lg:py-2 lg:px-4 text-gray-700 hover:text-teal-600 font-medium transition-all duration-200 hover:bg-teal-50 lg:hover:bg-transparent rounded-lg lg:rounded-none border-b border-gray-100 lg:border-none w-full lg:w-auto text-left lg:text-center"
          >
            Products
          </button>
          
          {/* SELLER PORTAL LINK - Only show for sellers */}
          {isSeller && (
            <button
              onClick={() => handleNavigation("/seller-portal")}
              className="block py-3 px-6 lg:py-2 lg:px-4 text-green-700 hover:text-green-600 font-medium transition-all duration-200 hover:bg-green-50 lg:hover:bg-transparent rounded-lg lg:rounded-none border-b border-gray-100 lg:border-none w-full lg:w-auto text-left lg:text-center"
            >
              <Store className="w-4 h-4 inline mr-1" />
              Seller Portal
            </button>
          )}
          
          <button
            onClick={() => handleNavigation("/contact")}
            className="block py-3 px-6 lg:py-2 lg:px-4 text-gray-700 hover:text-teal-600 font-medium transition-all duration-200 hover:bg-teal-50 lg:hover:bg-transparent rounded-lg lg:rounded-none border-b border-gray-100 lg:border-none w-full lg:w-auto text-left lg:text-center"
          >
            Contact Us
          </button>
          
          {/* Cart Button with Badge */}
          <div className="relative">
            <button
              onClick={() => handleNavigation("/cart")}
              className="block py-3 px-6 lg:py-2 lg:px-4 text-gray-700 hover:text-teal-600 transition-all duration-200 hover:bg-teal-50 lg:hover:bg-transparent rounded-lg lg:rounded-none border-b border-gray-100 lg:border-none w-full lg:w-auto text-left lg:text-center"
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5 inline" />
                {itemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
                    {itemsCount}
                  </span>
                )}
              </div>
              <span className="ml-2 lg:hidden">Cart</span>
            </button>
          </div>

          {/* User Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={handleUserClick}
              className="block py-3 px-6 lg:py-2 lg:px-4 text-gray-700 hover:text-teal-600 transition-all duration-200 hover:bg-teal-50 lg:hover:bg-transparent rounded-lg lg:rounded-none border-b border-gray-100 lg:border-none w-full lg:w-auto text-left lg:text-center"
            >
              <User className="w-5 h-5 inline" />
              <span className="ml-2 lg:hidden">
                {user ? 'Account' : 'Login'}
              </span>
            </button>

            {user && isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white/95 backdrop-blur-xl rounded-xl shadow-xl border border-gray-200/50 z-50 overflow-hidden">
                {/* User Info */}
                <div className="px-4 py-3 bg-gradient-to-r from-teal-50 to-blue-50 border-b border-teal-100">
                  <p className="text-xs text-teal-600 font-medium">Signed in as</p>
                  <p className="text-sm font-semibold text-gray-900 truncate">{user.email}</p>
                  {isSeller && (
                    <span className="inline-block mt-1 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                      Seller
                    </span>
                  )}
                </div>
                
                {/* Dashboard Button */}
                <button
                  onClick={() => {
                    setIsDropdownOpen(false);
                    navigate("/dash");
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-teal-50 transition-all duration-200 border-b border-gray-100"
                >
                  <LayoutDashboard size={18} className="text-teal-500" />
                  <span className="font-medium">Dashboard</span>
                </button>
                
                {/* SELLER PORTAL Button - Only show for sellers */}
                {isSeller && (
                  <button
                    onClick={() => {
                      setIsDropdownOpen(false);
                      navigate("/seller-portal");
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-green-700 hover:bg-green-50 transition-all duration-200 border-b border-gray-100"
                  >
                    <Store size={18} className="text-green-500" />
                    <span className="font-medium">Seller Portal</span>
                  </button>
                )}
                
                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-all duration-200"
                >
                  <LogOut size={18} />
                  <span className="font-medium">Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}