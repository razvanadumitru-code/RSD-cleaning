import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ContactSection from '../components/ContactSection';

import aboutImage1 from '../images/abt1.webp';
import aboutImage2 from '../images/abt2.webp';
import aboutImage3 from '../images/abt3.webp';

 export default function About() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  return (
    <div className="min-h-screen bg-white w-full">
      <Header showGlow={false} />

      {/* Main Content Container */}
      <div className="pt-16 md:pt-20">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-12 md:py-20">
        
        {/* Top Section - Who we are */}
        <section className="mb-24">
          
          {/* Large Heading */}
          <motion.h1 
            className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-8 md:mb-12 font-sans"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            Despre noi
          </motion.h1>
          
          {/* Two-Column Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
            <motion.div 
              className="aspect-[16/9] w-full max-w-[700px] mx-auto bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
            >
              <img src={aboutImage1} alt="abt1" className="w-full h-full object-cover rounded-2xl" />
            </motion.div>
            <motion.div 
              className="aspect-[16/9] w-full max-w-[700px] mx-auto bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
            >
              <img src={aboutImage2} alt="abt2" className="w-full h-full object-cover rounded-2xl" />
            </motion.div>
          </div>
        </section>

        {/* Middle Section - Our Mission */}
        <section className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Left Side - Heading */}
            <div>
              <motion.h2 
                className="text-2xl md:text-4xl font-bold text-gray-900 font-sans"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.7 }}
              >
                Misiunea noastră
              </motion.h2>
            </div>
            
            {/* Right Side - Text */}
            <div className="space-y-6">
              <motion.p 
                className="text-gray-600 leading-relaxed font-sans"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.9 }}
              >
                La RSD Cleaning, ne angajăm să oferim servicii de curățenie de excepție care depășesc așteptările clienților noștri. Credem că un mediu curat este esențial pentru sănătate, productivitate și bunăstare generală.
              </motion.p>
              <motion.p 
                className="text-gray-600 leading-relaxed font-sans"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: 'easeOut', delay: 1.1 }}
              >
                Folosim doar produse eco-friendly și metode sustenabile care protejează atât mediul înconjurător, cât și sănătatea clienților noștri. Fiecare spațiu este tratat cu atenție la detalii și profesionalism.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Bottom Section - History & Values */}
        <section className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Left Side - History & Values */}
            <div className="order-2 md:order-1">
              <motion.h2 
                className="text-2xl md:text-4xl font-bold text-gray-900 mb-6 md:mb-8 font-fraunces"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: 'easeOut', delay: 1.3 }}
              >
                Istoria noastră
              </motion.h2>
              
              <motion.p 
                className="text-gray-600 leading-relaxed mb-8 font-sans"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: 'easeOut', delay: 1.5 }}
              >
                RSD Cleaning a fost fondată cu pasiunea pentru curățenie și dorința de a oferi servicii profesionale de cea mai înaltă calitate. Ce a început ca o mică echipă dedicată s-a transformat într-un partener de încredere pentru familii și companii.
              </motion.p>
              
              {/* Value List */}
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1, ease: 'easeOut', delay: 1.7 }}
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-2 font-sans flex items-center">

                    Eco-friendly
                  </h3>
                  <p className="text-gray-600 text-sm font-sans">
                    Produse sustenabile care protejează mediul și sănătatea ta
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1, ease: 'easeOut', delay: 1.9 }}
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-2 font-sans flex items-center">

                    Satisfacția clientului
                  </h3>
                  <p className="text-gray-600 text-sm font-sans mb-40">
                    Garantăm rezultate excelente și servicii personalizate
                  </p>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: 'easeOut', delay: 2.1 }}
              >
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 mt-8">
                  <Link
                    to="/services"
                    className="inline-block px-6 md:px-8 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors font-sans text-center"
                  >
                    Vezi Serviciile noastre
                  </Link>
                  <Link
                    to="/pricing"
                    className="inline-block px-6 md:px-8 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors font-sans text-center"
                  >
                    Vezi Prețuri
                  </Link>
                </div>
              </motion.div>
            </div>
            
            {/* Right Side - Large Vertical Image */}
            <motion.div 
              className="order-1 md:order-2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeOut', delay: 1.6 }}
            >
              <div className="aspect-[4/4] bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center">
                <img src={aboutImage3} alt="abt3" className="w-full h-full object-cover rounded-2xl" />
              </div>
            </motion.div>
          </div>
        </section>

      </div>
      </div>

      <ContactSection />
      <Footer />
    </div>
  );
}
