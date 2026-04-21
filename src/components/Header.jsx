import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './common/Logo';

export default function Header({ showGlow = true }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Determine scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down - hide header
        setIsHidden(true);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up - show header
        setIsHidden(false);
      }
      
      // Update scroll state for styling
      setIsScrolled(currentScrollY > 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
      isHidden ? '-translate-y-full' : 'translate-y-0'
    } ${isScrolled ? 'bg-white shadow-lg py-3' : 'bg-white py-4 md:py-6 border-t border-b border-black'}`}>
      {/* Content container - max-w-[1440px] mx-auto px-6 */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 flex items-center justify-between relative">
        {/* Logo */}
        <Logo />
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 md:space-x-8">
          <Link to="/" className="text-gray-700 hover:text-purple-900 transition-colors text-sm md:text-base">
            Acasa
          </Link>
          <Link to="/about" className="text-gray-700 hover:text-purple-900 transition-colors text-sm md:text-base">
            Despre Noi
          </Link>
          <Link to="/services" className="text-gray-700 hover:text-purple-900 transition-colors text-sm md:text-base">
            Servicii
          </Link>
          <Link to="/pricing" className="text-purple-900 font-semibold hover:text-gray-700 transition-colors text-sm md:text-base">
            Preturi
          </Link>
          <Link to="/contact" className="text-gray-700 hover:text-purple-900 transition-colors text-sm md:text-base">
            Contact
          </Link>
        </nav>
        
        {/* Desktop Contact button */}
        <div className="hidden md:block">
          <Link to="/contact" className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors">
            Contacteaza-ne!
          </Link>
        </div>

        {/* Mobile hamburger button */}
        <button
          className="md:hidden z-50 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6 text-gray-900" />
          ) : (
            <Menu className="w-6 h-6 text-gray-900" />
          )}
        </button>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-lg md:hidden">
            <nav className="flex flex-col px-4 py-4 space-y-4">
              <Link
                to="/"
                className="text-gray-700 hover:text-purple-900 transition-colors text-base"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Acasa
              </Link>
              <Link
                to="/about"
                className="text-gray-700 hover:text-purple-900 transition-colors text-base"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Despre Noi
              </Link>
              <Link
                to="/services"
                className="text-gray-700 hover:text-purple-900 transition-colors text-base"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Servicii
              </Link>
              <Link
                to="/pricing"
                className="text-purple-900 font-semibold hover:text-gray-700 transition-colors text-base"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Preturi
              </Link>
              <Link
                to="/contact"
                className="text-gray-700 hover:text-purple-900 transition-colors text-base"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                to="/contact"
                className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors text-center mt-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contacteaza-ne!
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
