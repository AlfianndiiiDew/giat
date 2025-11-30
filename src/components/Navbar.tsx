"use client"
import React from 'react';
import { Phone } from 'lucide-react';
import { navLinks } from '../data/landingPageData';

interface NavbarProps {
  onLogin: () => void;
  onSignup: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLogin, onSignup }) => {
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl rounded-full border border-black/10 backdrop-blur-xs backdrop-blur-md shadow-lg shadow-black/10">
      <div className="px-6 h-16 flex items-center justify-between">
        
        {/* Logo Section */}
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <span className="bg-gradient-to-r text-black">
            Giat
          </span>
        </div>

        {/* Links Section (Hidden on Mobile) */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-black/70">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className={`hover:text-white transition`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Buttons Section */}
        <div className="flex items-center gap-4">
          <button 
            onClick={onLogin} 
            className="text-sm font-medium hover:text-white text-black/70 transition"
          >
            Sign In
          </button>
          <button 
            onClick={onSignup} 
            className="bg-white text-black hover:bg-red-600 border border-black/10 px-5 py-2 rounded-full text-sm font-medium backdrop-blur-sm transition"
          >
            Sign Up
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;