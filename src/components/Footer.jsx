import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './common/Logo';

export default function Footer() {
  return (
    <footer className="w-full py-20 bg-[#4C0099] text-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6">
        {/* Main footer content */}
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
          {/* Left Column - Logo and Contact */}
          <div className="md:flex-1">
            <div className="mb-4">
              <Logo invert={true} />
            </div>
            <p className="text-gray-200 mb-6 font-fraunces font-light italic">
              Profesioniști în curățenie pentru spații curate și sănătoase.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              <Link to="mailto:rsdcleaning@gmail.com" className="text-gray-200 hover:text-white transition-colors">
                Email
              </Link>
              <Link to="tel:+40721234567" className="text-gray-200 hover:text-white transition-colors">
                Phone
              </Link>
              <Link to="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-white transition-colors">
                Facebook
              </Link>
            </div>
          </div>

          {/* Right side - Servicii and Info columns */}
          <div className="grid grid-cols-2 sm:flex sm:gap-8 gap-8">
            {/* Servicii Column */}
            <div className="min-w-0 sm:min-w-[150px]">
              <h3 className="font-fraunces font-bold text-lg mb-4">
                Servicii
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/services/curatenie-generala" className="text-gray-200 hover:text-white transition-colors font-fraunces font-light">
                    Curățenie generală
                  </Link>
                </li>
                <li>
                  <Link to="/services/curatenie-birouri" className="text-gray-200 hover:text-white transition-colors font-fraunces font-light">
                    Curățenie birouri
                  </Link>
                </li>
                <li>
                  <Link to="/services/igienizare" className="text-gray-200 hover:text-white transition-colors font-fraunces font-light">
                    Igienizare
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="text-gray-200 hover:text-white transition-colors font-fraunces font-light">
                    Vezi tot
                  </Link>
                </li>
              </ul>
            </div>

            {/* Info Column */}
            <div className="min-w-0 sm:min-w-[150px]">
              <h3 className="font-fraunces font-bold text-lg mb-4">
                Info
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/" className="text-gray-200 hover:text-white transition-colors font-fraunces font-light">
                    Acasă
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-gray-200 hover:text-white transition-colors font-fraunces font-light">
                    Despre noi
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy" className="text-gray-200 hover:text-white transition-colors font-fraunces font-light">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-gray-200 hover:text-white transition-colors font-fraunces font-light">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Separator line */}
        <div className="border-t border-white/20 mb-4"></div>

        {/* Copyright */}
        <div className="text-left text-gray-300 font-fraunces font-light">
          © 2026 - All rights reserved
        </div>
      </div>
    </footer>
  );
}
