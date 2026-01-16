'use client';

import Link from 'next/link';
import { useState } from 'react';
import { 
  FaHome, 
  FaBoxOpen, 
  FaPlusCircle, 
  FaUser, 
  FaShoppingBag,
  FaBars,
  FaTimes,
  FaChevronDown
} from 'react-icons/fa';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Main Navigation Bar */}
        <div className="flex justify-between items-center py-3">
          {/* Logo */}
          <Link 
            href="/" 
            className="text-2xl md:text-3xl font-extrabold flex items-center gap-2 hover:scale-105 transition-transform duration-300"
          >
            <FaShoppingBag className="text-yellow-300 text-xl md:text-2xl" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-white">
              Next Express Shop
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            <DesktopNavLink href="/" icon={<FaHome />} label="Home" />
            <DesktopNavLink href="/items" icon={<FaBoxOpen />} label="Items" />
            <DesktopNavLink href="/items/add" icon={<FaPlusCircle />} label="Add Item" />
            
            {/* Desktop Login Button */}
            <Link 
              href="/login" 
              className="flex items-center gap-2 bg-white text-purple-600 px-4 lg:px-5 py-2 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 hover:bg-gradient-to-r hover:from-yellow-100 hover:to-pink-100 group"
            >
              <FaUser className="group-hover:rotate-12 transition-transform" />
              <span className="hidden lg:inline">Login</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-2xl p-2 rounded-lg hover:bg-white/20 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 animate-slideDown">
            <div className="flex flex-col space-y-3 pt-3 border-t border-white/30">
              <MobileNavLink 
                href="/" 
                icon={<FaHome />} 
                label="Home" 
                onClick={() => setIsMenuOpen(false)}
              />
              <MobileNavLink 
                href="/items" 
                icon={<FaBoxOpen />} 
                label="Items" 
                onClick={() => setIsMenuOpen(false)}
              />
              <MobileNavLink 
                href="/items/add" 
                icon={<FaPlusCircle />} 
                label="Add Item" 
                onClick={() => setIsMenuOpen(false)}
              />
              
              {/* Mobile Login Button */}
              <Link 
                href="/login" 
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-white text-purple-600 px-4 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 mt-2"
              >
                <FaUser />
                <span>Login / Register</span>
              </Link>

              {/* Additional Mobile-only Links */}
              <div className="pt-3 border-t border-white/20">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-white/20 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">More Options</span>
                  </div>
                  <FaChevronDown className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isDropdownOpen && (
                  <div className="pl-4 space-y-2 mt-2 animate-fadeIn">
                    <Link href="/about" className="block p-2 rounded-lg hover:bg-white/20">
                      About Us
                    </Link>
                    <Link href="/contact" className="block p-2 rounded-lg hover:bg-white/20">
                      Contact
                    </Link>
                    <Link href="/faq" className="block p-2 rounded-lg hover:bg-white/20">
                      FAQ
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// Desktop Navigation Link Component
function DesktopNavLink({ href, icon, label }) {
  return (
    <Link 
      href={href} 
      className="flex flex-col items-center px-3 py-2 rounded-xl hover:bg-white/20 transition-all duration-300 group relative"
    >
      <div className="flex items-center gap-2">
        <div className="text-xl group-hover:scale-110 group-hover:text-yellow-300 transition-transform duration-300">
          {icon}
        </div>
        <span className="font-medium group-hover:font-semibold hidden lg:inline">
          {label}
        </span>
      </div>
      <span className="lg:hidden text-xs font-semibold mt-1">{label}</span>
      <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 group-hover:w-3/4 h-1 bg-yellow-300 rounded-full transition-all duration-300"></div>
    </Link>
  );
}

// Mobile Navigation Link Component
function MobileNavLink({ href, icon, label, onClick }) {
  return (
    <Link 
      href={href} 
      onClick={onClick}
      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/20 transition-all duration-300 active:scale-95"
    >
      <div className="text-xl">
        {icon}
      </div>
      <span className="font-semibold">{label}</span>
    </Link>
  );
}