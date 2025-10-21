import React, { useState } from 'react';
// Import icons from Resources folder
import userIcon from '../assets/Resources/mdi_account-alert-outline.png';
import searchIcon from '../assets/Resources/akar-icons_search.png';
import heartIcon from '../assets/Resources/akar-icons_heart.png';
import cartIcon from '../assets/Resources/ant-design_shopping-cart-outlined.png';
import logoIcon from '../assets/Resources/Meubel House_Logos-05.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container-max section-padding">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              {/* Logo Icon from Resources folder */}
              <img 
                src={logoIcon} 
                alt="Furniro Logo" 
                className="w-8 h-8"
              />
              <span className="text-2xl font-bold text-gray-900">Furniro</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-furniro-gold transition-colors">Home</a>
            <a href="#shop" className="text-gray-700 hover:text-furniro-gold transition-colors">Shop</a>
            <a href="#about" className="text-gray-700 hover:text-furniro-gold transition-colors">About</a>
            <a href="#contact" className="text-gray-700 hover:text-furniro-gold transition-colors">Contact</a>
          </nav>

          {/* Desktop Icons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* User Icon */}
            <button className="p-2 text-gray-700 hover:text-furniro-gold transition-colors">
              <img src={userIcon} alt="User" className="w-6 h-6" />
            </button>
            
            {/* Search Icon */}
            <button className="p-2 text-gray-700 hover:text-furniro-gold transition-colors">
              <img src={searchIcon} alt="Search" className="w-6 h-6" />
            </button>
            
            {/* Heart Icon */}
            <button className="p-2 text-gray-700 hover:text-furniro-gold transition-colors">
              <img src={heartIcon} alt="Wishlist" className="w-6 h-6" />
            </button>
            
            {/* Shopping Cart Icon */}
            <button className="p-2 text-gray-700 hover:text-furniro-gold transition-colors">
              <img src={cartIcon} alt="Shopping Cart" className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-gray-700 hover:text-furniro-gold transition-colors"
            onClick={toggleMenu}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-furniro-gold transition-colors py-2">Home</a>
              <a href="#shop" className="text-gray-700 hover:text-furniro-gold transition-colors py-2">Shop</a>
              <a href="#about" className="text-gray-700 hover:text-furniro-gold transition-colors py-2">About</a>
              <a href="#contact" className="text-gray-700 hover:text-furniro-gold transition-colors py-2">Contact</a>
            </nav>
            
            {/* Mobile Icons */}
            <div className="flex items-center justify-center space-x-4 mt-4 pt-4 border-t border-gray-200">
              <button className="p-2 text-gray-700 hover:text-furniro-gold transition-colors">
                <img src={userIcon} alt="User" className="w-6 h-6" />
              </button>
              <button className="p-2 text-gray-700 hover:text-furniro-gold transition-colors">
                <img src={searchIcon} alt="Search" className="w-6 h-6" />
              </button>
              <button className="p-2 text-gray-700 hover:text-furniro-gold transition-colors">
                <img src={heartIcon} alt="Wishlist" className="w-6 h-6" />
              </button>
              <button className="p-2 text-gray-700 hover:text-furniro-gold transition-colors">
                <img src={cartIcon} alt="Shopping Cart" className="w-6 h-6" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
