import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useScroll, useSpring, useTransform } from 'framer-motion';

import contactBg from '../images/img6.avif';

export default function ContactSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const yRaw = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const y = useSpring(yRaw, { stiffness: 120, damping: 30, mass: 0.4 });
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section ref={sectionRef} className="w-full py-24 md:py-32 lg:py-48 relative overflow-hidden">
      <motion.div
        className="absolute inset-0"
        style={{
          y,
          height: '120%',
          top: '-10%',
          backgroundImage: `url(${contactBg})`,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center 75%',
        }}
      />
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      {/* Content container */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 relative z-10">
        <div className="flex items-center min-h-[300px] md:min-h-[400px]">
          {/* Left side content */}
          <motion.div
            className="flex-1 text-white"
            initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h2 className="text-2xl md:text-3xl lg:text-5xl font-fraunces font-semibold mb-4 md:mb-6">
              Pregătit să începi?
            </h2>
            <p className="text-base md:text-lg lg:text-xl font-fraunces font-light italic mb-6 md:mb-8 max-w-2xl">
              Contactează-ne astăzi și descoperă cum putem transforma spațiul tău într-un mediu curat și primitor.
            </p>
            <Link to="/contact">
              <button className="bg-purple-600 text-white px-6 py-3 md:px-8 md:py-4 rounded-lg hover:bg-purple-700 transition-colors font-fraunces font-semibold text-sm md:text-base lg:text-lg">
                Contactează-ne!
              </button>
            </Link>
          </motion.div>

          {/* Right side can remain empty or add decorative elements later */}
          <div className="flex-1 hidden md:block"></div>
        </div>
      </div>
    </section>
  );
}
