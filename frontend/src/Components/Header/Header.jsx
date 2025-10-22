import React, { useState } from "react";
import { MenuIcon, XIcon } from "@heroicons/react/outline";
import { useNavigate } from "react-router-dom";
import { User, ShoppingCart } from "lucide-react";


export default function Header({ Logo }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  
  const handleNavigation = (path) => {
    navigate(path);
  }

  const handleLoginClick = () => {
    navigate('/login');
  };
  const handleCategories = () => {
    navigate("/categories");
  }
  const handleContactClick = () => {
    navigate('/contact');
  };
  const handleProducts = () =>{
    navigate('/products');
  }

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/30 border-b border-white/20 shadow-sm">
      <nav className="container mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Logo />
        </div>

        {/* Hamburger Icon */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 text-gray-700 hover:text-gray-900 focus:outline-none z-50"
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
          bg-white/30 backdrop-blur-xl lg:bg-transparent lg:backdrop-blur-none`}
        >
          <a
            href="#home"
            className="block py-2 px-4 text-gray-800 hover:text-blue-600 transition"
            onClick={handleCategories}
          >
            Categories
          </a>
          <a
            href="#home"
            className="block py-2 px-4 text-gray-800 hover:text-blue-600 transition"
            onClick={handleProducts}
          >
            Products
          </a>
          <a
            href=""
            className="block py-2 px-4 text-gray-800 hover:text-blue-600 transition"
            onClick={handleContactClick}
          >
            Contact Us
          </a>
          <a
            href="#cart"
            className="block py-2 px-4 text-gray-800 hover:text-blue-600 transition"
          >
            <ShoppingCart />
          </a>
          <a
            href="/login"
            className="block py-2 px-4 text-gray-800 hover:text-blue-600 transition"
            onClick={handleLoginClick}
          >
            <User />
          </a>
        </div>
      </nav>
    </header>
  );
}
