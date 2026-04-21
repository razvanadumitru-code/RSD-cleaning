import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ContactFormSection from '../components/ContactFormSection';

const ACCENT_PURPLE = '#7C3AED';

export default function Contact() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  return (
    <div className="min-h-screen bg-white w-full">
      <Header showGlow={false} />
      <div className="pt-16 md:pt-20">
        <ContactFormSection accentColor={ACCENT_PURPLE} />
      </div>
      <Footer />
    </div>
  );
}
