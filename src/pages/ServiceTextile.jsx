import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ContactSection from '../components/ContactSection';

import serviceImage from '../images/srv4.avif';

const ACCENT_PURPLE = '#7C3AED';

export default function ServiceTextile() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  return (
    <div className="min-h-screen bg-white w-full">
      <Header showGlow={false} />
      
      <div className="pt-16 md:pt-20">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-12 md:py-20">
          {/* Hero Section */}
          <section className="mb-12 md:mb-24">
            <motion.h1 
              className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6 font-sans"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              Curățenie canapele & textile
            </motion.h1>
            <motion.p 
              className="text-base md:text-xl text-gray-600 mb-6 md:mb-12 font-sans"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            >
              Curățare în profunzime pentru tapițerie, saltele și textile, cu soluții blânde și eficiente.
            </motion.p>
          </section>

          {/* Description Section */}
          <section className="mb-12 md:mb-24">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.6 }}
              >
                <div className="aspect-[4/3] w-full bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center">
                  <img src={serviceImage} alt="Curățenie canapele & textile" className="w-full h-full object-cover rounded-2xl" />
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.8 }}
              >
                <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-3 md:mb-4 font-sans">De ce să alegi acest serviciu</h2>
                <p className="text-gray-600 leading-relaxed mb-4 font-sans">
                  Textilele din locuința ta acumulează praf, alergeni și pete în timp. Serviciul nostru de curățenie canapele & textile folosește soluții blânde și eficiente pentru a curăța în profunzime fără a deteriora țesăturile.
                </p>
                <p className="text-gray-600 leading-relaxed mb-8 font-sans">
                  Folosim echipamente profesionale de curățare cu aburi și extractoare pentru a garanta rezultate excelente și o igienizare completă.
                </p>

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1, ease: 'easeOut', delay: 1 }}
                >
                  <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-3 md:mb-4 font-sans">Ce include serviciul</h2>
                  <ul className="space-y-3 text-gray-600 font-sans">
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">✓</span>
                      Curățare a canapelelor și fotoliilor
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">✓</span>
                      Curățare a saltelelor
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">✓</span>
                      Curățare a covoarelor
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">✓</span>
                      Curățare a perdelelor
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">✓</span>
                      Îndepărtarea petelor
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">✓</span>
                      Deodorizare
                    </li>
                  </ul>
                </motion.div>
              </motion.div>
            </div>
          </section>

          {/* CTA Section */}
          <motion.section 
            className="mb-12 md:mb-24 text-left"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 1.2 }}
          >
            <h2 className="text-xl md:text-3xl font-bold text-gray-900 mb-4 md:mb-6 font-sans">Ești gata să beneficiezi de serviciul nostru?</h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/pricing"
                className="px-6 md:px-8 py-3 border-2 border-purple-600 text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition-colors font-sans text-center"
              >
                Vezi prețuri
              </Link>
            </div>
          </motion.section>
        </div>
      </div>
      
      <ContactSection />
      <Footer />
    </div>
  );
}
