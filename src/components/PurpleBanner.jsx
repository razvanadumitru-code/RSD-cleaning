import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ServiceBox from './ServiceBox';
import StatsBar from './StatsBar';

export default function PurpleBanner() {
  const services = [
    { title: 'Prospetimea de care ai nevoie.', description: 'Te poți concentra pe ceea ce contează cu adevărat.' },
    { title: 'Salveaza timp.', description: 'Te poți concentra pe ceea ce contează cu adevărat.' },
    { title: 'Experienta profesionala.', description: 'Serviciile noastre de curățenie profesională merg dincolo de suprafață pentru a asigura fiecare colțișor' },
  ];

  const viewport = { once: true, amount: 0.3 };

  const headerGroup = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)' },
  };

  const cardsParent = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2,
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

  const buttonDelay = (services.length - 1) * 0.2 + 0.3 + 0.1;

  return (
    <section className="w-full py-12 md:py-16 relative overflow-visible z-20">
      {/* Background Glow Layer - Decoupled */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute inset-x-0 top-0 bottom-[-150px] bg-gradient-to-b from-purple-300 to-purple-400 blur-3xl opacity-60"></div>
      </div>

      {/* Content Layer */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 text-center relative z-30">
        <motion.div
          variants={headerGroup}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-fraunces font-semibold text-gray-900 mt-[30px] md:mt-[50px] mb-6 md:mb-10">
            Curatam mai mult decat suprafete
          </h2>
          <p className="text-sm md:text-base lg:text-lg font-fraunces font-light italic text-gray-700 mb-12 md:mb-20 max-w-3xl mx-auto text-center px-4">
            În esență, credem că adevărata curățenie depăşeşte ceea ce poate vedea ochiul.
            Echipa noastră de experți se ocupă de murdărie, praf și bacterii.
          </p>
        </motion.div>
        
        {/* Three white boxes - stacked on mobile */}
        <motion.div
          className="flex flex-col md:flex-row justify-center items-center space-y-6 md:space-y-0 md:space-x-8 mb-12 md:mb-20"
          variants={cardsParent}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardItem}
              whileHover={{
                scale: 1.03,
                boxShadow: '0 18px 45px rgba(124, 58, 237, 0.22)',
              }}
              transition={{ type: 'tween', duration: 0.2, ease: 'easeOut' }}
              style={{ boxShadow: '0 12px 30px rgba(124, 58, 237, 0.12)', borderRadius: 16 }}
              className="w-full max-w-md"
            >
              <ServiceBox title={service.title} description={service.description} index={index} />
            </motion.div>
          ))}
        </motion.div>
        
        {/* Despre Noi button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewport}
          transition={{ duration: 0.5, ease: 'easeOut', delay: buttonDelay }}
        >
          <Link to="/about" className="relative z-50 bg-purple-600 text-white px-6 py-3 md:px-8 md:py-3 rounded-lg hover:bg-purple-700 transition-colors font-fraunces font-semibold inline-block text-sm md:text-base">
            Despre Noi
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
