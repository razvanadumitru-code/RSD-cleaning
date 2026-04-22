import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import ServiceCard from './ServiceCard';

export default function ServiceGrid({
  services,
  accentColor = '#7C3AED',
  title,
  description,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1, margin: '-80px 0px' });

  const headerGroup = {
    hidden: { opacity: 0},
    show: { opacity: 1},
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
    hidden: { opacity: 0 , y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section ref={ref} className="w-full bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-12 md:py-20">
        {(title || description) && (
          <motion.div
            className="max-w-2xl"
            variants={headerGroup}
            initial="hidden"
            animate={isInView ? 'show' : 'hidden'}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {title && (
              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 font-sans">{title}</h2>
            )}
            {description && (
              <p className="mt-4 text-gray-600 font-light leading-relaxed font-sans text-sm md:text-base">{description}</p>
            )}
          </motion.div>
        )}

        <div className={(title || description) ? 'mt-14' : ''}>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
            variants={cardsParent}
            initial="hidden"
            animate={isInView ? 'show' : 'hidden'}
          >
            {services.map((service) => (
              <motion.div key={service.title} variants={cardItem}>
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  imageUrl={service.imageUrl}
                  link={service.link}
                  accentColor={accentColor}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
