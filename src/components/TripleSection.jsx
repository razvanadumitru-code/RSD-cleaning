import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import StatsBar from './StatsBar';

import tripleImage from '../images/img2.webp';

export default function TripleSection() {
  const viewport = { once: true, amount: 0.3 };

  const listParent = {
    hidden: { opacity: 0, x: 50 },
    show: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
        delay: 0.12,
        staggerChildren: 0.08,
      },
    },
  };

  const listItem = {
    hidden: { opacity: 0, y: 10 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.35,
        ease: 'easeOut',
      },
    },
  };

  const iconPop = {
    hidden: { scale: 0 },
    show: {
      scale: 1,
      transition: {
        duration: 0.35,
        ease: 'easeOut',
      },
    },
  };

  return (
    <>
      {/* Top Purple Banner - Overlapping with previous section */}
      <section className="w-full pt-6 md:pt-8 pb-16 md:pb-24 relative mt-0 overflow-visible z-30 pointer-events-none">
        {/* Background Glow Layer - Decoupled */}
        <div className="absolute inset-0 pointer-events-none -z-10">
          <div className="absolute inset-x-0 top-0 bottom-0 bg-gradient-to-b from-purple-300 to-purple-400 blur-3xl opacity-70 rounded-b-full"></div>
        </div>

        {/* Content Layer */}
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 text-center relative z-10 pointer-events-auto">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-fraunces font-semibold text-gray-900 mb-6 md:mb-10 mt-10 md:mt-14">
            De ce sa ne alegi pe noi?
          </h2>
          <p className="text-sm md:text-base lg:text-lg font-fraunces font-light italic text-gray-700 mb-12 md:mb-20 max-w-3xl mx-auto text-center px-4">
            Suntem o echipă profesionistă, cu experiență și pasiune pentru curățenie.
          </p>
        </div>
      </section>

      {/* Middle White Background */}
      <section className="w-full bg-white py-16 md:py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-start justify-between gap-8 md:gap-12">
            {/* Left part - Image */}
            <div className="flex-1 w-full">
              <motion.img
                src={tripleImage}
                alt="Cleaning services"
                className="w-full max-w-[400px] md:max-w-[500px] lg:max-w-[550px] h-auto aspect-square object-cover rounded-lg mx-auto md:mx-0"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewport}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
            </div>
            
            {/* Right part - Header, paragraph, and list */}
            <div className="flex-1 w-full">
              <motion.h2
                className="text-2xl md:text-3xl lg:text-5xl font-fraunces font-semibold text-gray-900 mb-4 md:mb-6 text-left mt-4 md:mt-[-0.5rem]"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewport}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                Nu suntem doar o firma de curatenie.
              </motion.h2>
              <motion.p
                className="text-base md:text-xl lg:text-2xl font-fraunces font-light italic text-gray-700 mb-8 md:mb-16 lg:mb-20 text-left"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewport}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.06 }}
              >
                Suntem partenerul tau de incredere in mentinerea unui mediu curat, sanatos si confortabil.
              </motion.p>
              
              {/* Organized list with square checkmarks */}
              <motion.ul
                className="space-y-3 md:space-y-5 ml-1 mt-8 md:mt-24"
                variants={listParent}
                initial="hidden"
                whileInView="show"
                viewport={viewport}
              >
                <motion.li variants={listItem} className="flex items-start gap-3">
                  <motion.div variants={iconPop} className="w-6 h-6 bg-purple-600 rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-white" />
                  </motion.div>
                  <span className="text-gray-700">Satisfactia clientului este multumirea noastra.</span>
                </motion.li>
                <motion.li variants={listItem} className="flex items-start gap-3">
                  <motion.div variants={iconPop} className="w-6 h-6 bg-purple-600 rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-white" />
                  </motion.div>
                  <span className="text-gray-700">Produse de curatenie ecologice.</span>
                </motion.li>
                <motion.li variants={listItem} className="flex items-start gap-3">
                  <motion.div variants={iconPop} className="w-6 h-6 bg-purple-600 rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-white" />
                  </motion.div>
                  <span className="text-gray-700">Suntem rapizi si eficienti.</span>
                </motion.li>
                <motion.li variants={listItem} className="flex items-start gap-3">
                  <motion.div variants={iconPop} className="w-6 h-6 bg-purple-600 rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-white" />
                  </motion.div>
                  <span className="text-gray-700">Preturile reflecta calitatea.</span>
                </motion.li>
                <motion.li variants={listItem} className="flex items-start gap-3">
                  <motion.div variants={iconPop} className="w-6 h-6 bg-purple-600 rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-white" />
                  </motion.div>
                  <span className="text-gray-700">Echipa profesionista si echipamentele de ultima generatie utilizate.</span>
                </motion.li>
                <motion.li variants={listItem} className="flex items-start gap-3">
                  <motion.div variants={iconPop} className="w-6 h-6 bg-purple-600 rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-white" />
                  </motion.div>
                  <span className="text-gray-700">Fiecare actiune a noastra, are pretul corect.</span>
                </motion.li>
              </motion.ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Purple Banner - Overlapping with next section */}
      <section className="w-full py-24 md:py-32 lg:py-48 relative overflow-visible">
        {/* Stats Bar */}
        <StatsBar />
        {/* Bleeding background blur to overlap with SecondPurpleBanner */}
        <div className="absolute inset-x-0 top-0 bottom-[-100px] bg-gradient-to-b from-purple-400 to-purple-300 blur-3xl opacity-70 rounded-t-full pointer-events-none z-0"></div>
      </section>
     
    </>
  );
}
