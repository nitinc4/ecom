import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, X, User } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import CartDrawer from './CartDrawer';

interface HeaderProps {
  currentPage: 'home' | 'collections' | 'products';
  setCurrentPage: (page: 'home' | 'collections' | 'products') => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { state } = useCart();

  return (
    <>
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <button 
                onClick={() => setCurrentPage('home')}
                className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-athletic-600 to-energy-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">⚡</span>
                </div>
                <h1 className="text-2xl font-bold text-athletic-900">SportZone</h1>
              </button>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <button 
                onClick={() => setCurrentPage('collections')}
                className={`font-medium transition-colors ${
                  currentPage === 'collections' 
                    ? 'text-athletic-900 border-b-2 border-athletic-600' 
                    : 'text-gray-700 hover:text-athletic-900'
                }`}
              >
                All Sports
              </button>
              <button 
                onClick={() => setCurrentPage('products')}
                className={`font-medium transition-colors ${
                  currentPage === 'products' 
                    ? 'text-athletic-900 border-b-2 border-athletic-600' 
                    : 'text-gray-700 hover:text-athletic-900'
                }`}
              >
                All Products
              </button>
              
            </nav>

            {/* Right side icons */}
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-700 hover:text-athletic-900 transition-colors">
                <Search size={20} />
              </button>
              <button className="p-2 text-gray-700 hover:text-athletic-900 transition-colors">
                <User size={20} />
              </button>
              <button
                onClick={() => setIsCartOpen(true)}
                className="p-2 text-gray-700 hover:text-athletic-900 transition-colors relative"
              >
                <ShoppingCart size={20} />
                {state.totalQuantity > 0 && (
                  <span className="absolute -top-1 -right-1 bg-energy-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-bounce-in">
                    {state.totalQuantity}
                  </span>
                )}
              </button>
              <button
                className="md:hidden p-2 text-gray-700 hover:text-athletic-900 transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-gray-200 py-4">
              <nav className="flex flex-col space-y-2">
                <button 
                  onClick={() => {
                    setCurrentPage('collections');
                    setIsMenuOpen(false);
                  }}
                  className={`text-left font-medium py-2 transition-colors ${
                    currentPage === 'collections' 
                      ? 'text-athletic-900' 
                      : 'text-gray-700 hover:text-athletic-900'
                  }`}
                >
                  All Sports
                </button>
                <a href="#" className="text-gray-700 hover:text-athletic-900 font-medium py-2 transition-colors">
                  Training Gear
                </a>
                <a href="#" className="text-gray-700 hover:text-athletic-900 font-medium py-2 transition-colors">
                  Footwear
                </a>
                <a href="#" className="text-gray-700 hover:text-athletic-900 font-medium py-2 transition-colors">
                  Performance
                </a>
              </nav>
            </div>
          )}
        </div>
      </header>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Header;