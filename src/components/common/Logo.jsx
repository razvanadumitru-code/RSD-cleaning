import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import logoSvg from '../../assets/icons/RSDCleaning-svg.svg';

export default function Logo({ className = '', invert = false }) {
  return (
    <Link to="/" className={`relative z-10 inline-flex items-center ${className}`}>
      <motion.img
        src={logoSvg}
        alt="RSD Cleaning"
        className="w-28 h-auto sm:w-32 md:w-44 lg:w-52"
        style={{ filter: invert ? 'brightness(0) invert(1)' : 'none' }}
        animate={{ scale: [1, 1.03, 1] }}
        transition={{
          duration: 0.8,
          ease: 'easeInOut',
          repeat: Infinity,
          repeatDelay: 4.2,
        }}
      />
    </Link>
  );
}
