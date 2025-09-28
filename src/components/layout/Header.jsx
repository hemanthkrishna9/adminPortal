import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: '/profile', label: 'Profile' },
    { path: '/configure', label: 'Configure' },
    { path: '/items', label: 'Items' },
    { path: '/charges', label: 'Charges' },
    { path: '/tables', label: 'Tables' },
    { path: '/history', label: 'History' },
    { path: '/reports', label: 'Reports' },
  ];

  return (
    <header className="bg-slate-700 text-white px-4 sm:px-6 py-4 fixed top-0 left-0 right-0 z-50">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center">
            <span className="text-sm font-bold">N</span>
          </div>
          <Link to="/" className="text-lg sm:text-xl font-semibold">NxT</Link>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex space-x-6 xl:space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm xl:text-base cursor-pointer hover:text-blue-300 transition-colors ${
                location.pathname === item.path ? 'text-blue-300' : ''
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* User Info & Actions */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          <div className="hidden sm:flex items-center space-x-2">
            <span className="text-xs sm:text-sm">👤 {user?.name}</span>
          </div>
          <button 
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 px-2 sm:px-3 py-1 rounded text-xs sm:text-sm transition-colors"
          >
            Logout
          </button>
          
          {/* Mobile menu button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2"
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <nav className="lg:hidden mt-4 pt-4 border-t border-slate-600">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-4 py-2 rounded text-sm ${
                  location.pathname === item.path 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:bg-slate-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;