import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';

import bannerImg3 from '../images/img3.avif';
import bannerImg4 from '../images/img4.avif';
import bannerImg5 from '../images/img5.webp';

export default function SecondPurpleBanner() {
  const services = [
    {
      image: bannerImg3,
      title: 'Curățenie generală',
      description: 'Reîmprospătează-ți spațiul cu serviciul nostru de curățenie la domiciliu.'
    },
    {
      image: bannerImg4,
      title: 'Curățenie Birouri',
      description: 'Respiră mai curat cu serviciul nostru de îndepărtare a prafului.'
    },
    {
      image: bannerImg5,
      title: 'Igienizare',
      description: 'Protejează-ți spațiul cu serviciul nostru de dezinfecție.'
    }
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const headerGroup = {
    hidden: { opacity: 0 },
    show: { opacity: 1 },
  };

  const cardsParent = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardItem = {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const buttonDelay = (services.length - 1) * 0.15 + 0.6 + 0.15;

  return (
    <section ref={ref} className="w-full py-12 md:py-16 relative mt-[-50px] md:mt-[-100px] overflow-visible z-0">
      {/* Background Glow Layer - Decoupled */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute inset-x-0 top-[-100px] bottom-0 bg-gradient-to-b from-purple-300 to-purple-400 blur-3xl opacity-60"></div>
      </div>

      {/* Content Layer */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 text-center relative z-10">
        <motion.div
          variants={headerGroup}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="text-2xl md:text-3xl lg:text-5xl font-fraunces font-semibold text-gray-900 mt-[40px] md:mt-[70px] mb-6 md:mb-10">
            Serviciile Noastre
          </h2>
          <p className="text-sm md:text-base lg:text-lg font-fraunces font-light italic text-gray-700 mb-12 md:mb-20 max-w-3xl mx-auto text-center px-4">
            Alege una dintre categoriile noastre principale de servicii pentru a descoperi solutiile potrivite pentru tine.
          </p>
        </motion.div>

        {/* Three boxes with image top half and text bottom half - stacked on mobile */}
        <motion.div
          className="flex flex-col md:flex-row justify-center items-center space-y-6 md:space-y-0 md:space-x-8 mb-12 md:mb-20"
          variants={cardsParent}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardItem}
              className="w-full max-w-[350px] md:w-[405px] h-[280px] md:h-[300px] bg-white rounded-lg shadow-lg border-4 border-purple-600 overflow-hidden"
            >
              {/* Top half - Image */}
              <div className="w-full h-[130px] md:h-[140px]">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
              </div>

              {/* Bottom half - Text */}
              <div className="w-full h-[130px] md:h-[140px] p-3 md:p-4 flex flex-col justify-center">
                <h3 className="text-lg md:text-xl font-fraunces font-semibold text-gray-900 mb-2 text-left h-8">{service.title}</h3>
                <p className="text-gray-600 font-fraunces font-light italic text-left text-xs md:text-sm h-12 overflow-hidden">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Serviciile noastre button */}
        <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
            >
              <Link
                to="/services"
                className="inline-block bg-purple-600 text-white px-6 py-3 md:px-8 md:py-3 rounded-lg hover:bg-purple-700 transition-colors text-sm md:text-base"
              >
                Vezi serviciile noastre
              </Link>
            </motion.div>
      </div>
    </section>
  );
}
