import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Hero from '../components/Hero';
import PurpleBanner from '../components/PurpleBanner';
import TripleSection from '../components/TripleSection';
import SecondPurpleBanner from '../components/SecondPurpleBanner';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const fadeInFromBottom = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  return (
    <div className="min-h-screen bg-white w-full flex flex-col gap-0">
      <Header />
      <div className="pt-16 md:pt-20">
      <Hero />
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInFromBottom}
        transition={{ duration: 0.6 }}
      >
        <PurpleBanner />
      </motion.div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInFromBottom}
        transition={{ duration: 0.6 }}
      >
        <TripleSection />
      </motion.div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInFromBottom}
        transition={{ duration: 0.6 }}
      >
        <SecondPurpleBanner />
      </motion.div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInFromBottom}
        transition={{ duration: 0.6 }}
      >
        <ContactSection />
      </motion.div>
      <Footer />
      </div>
    </div>
  );
}
