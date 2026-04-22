import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import heroImage from '../images/img1.avif';

export default function Hero() {
  return (
    <section className="w-full bg-white box-border overflow-x-hidden">
      {/* Content container - max-w-[1440px] mx-auto px-6 */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-20 md:py-32 lg:py-40 relative">
        {/* Top-left blurred circle (partially off-screen) - responsive */}
        <div className="absolute -top-20 md:-top-40 -left-20 md:-left-60 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-gradient-to-br from-purple-400 to-purple-600 rounded-full blur-3xl opacity-30 z-0 pointer-events-none"></div>
        
        {/* Right-centered blurred circle - responsive */}
        <div className="absolute top-1/2 right-0 transform translate-x-1/4 md:translate-x-1/3 -translate-y-1/2 w-[400px] md:w-[1000px] h-[300px] md:h-[550px] bg-gradient-to-br from-purple-500 to-purple-700 rounded-full blur-3xl opacity-30 z-0 pointer-events-none"></div>
        
        <div className="flex flex-col md:flex-row items-center justify-between relative z-10 gap-8 md:gap-12">
          {/* Left content */}
          <div className="flex-1 w-full">
            <motion.h1
              className="text-3xl md:text-4xl lg:text-5xl font-fraunces font-semibold text-gray-900 mb-6 md:mb-8 lg:mb-12 text-left"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              Curatenie la cel mai mare nivel.
            </motion.h1>
            <motion.p
              className="text-base md:text-lg font-fraunces font-light italic text-gray-700 mb-6 md:mb-8 lg:mb-10 text-left"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.3}}
            >
              Oferim cele mai premium servicii de curatenie, de la curatenie usoara pana la curatat dupa constructor
            </motion.p>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.5 }}
            >
              <Link
                to="/contact"
                className="inline-block bg-purple-600 text-white px-6 py-3 md:px-8 md:py-3 rounded-lg hover:bg-purple-700 transition-colors text-sm md:text-base"
              >
                Contacteaza-ne!
              </Link>
            </motion.div>
          </div>
          
          {/* Right content */}
          <div className="flex-1 w-full flex justify-center md:justify-end items-center">
            <motion.img
              src={heroImage}
              alt="Cleaning services"
              width={450}
              height={450}
              className="w-full max-w-[300px] md:max-w-[400px] lg:max-w-[450px] h-auto aspect-square object-cover rounded-lg"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
