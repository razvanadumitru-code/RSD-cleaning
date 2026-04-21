import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PricingPlanner from '../components/PricingPlanner';

const ACCENT_PURPLE = '#7C3AED';

export default function Pricing() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  return (
    <div className="min-h-screen bg-white w-full">
      <Header showGlow={false} />
      <div className="pt-16 md:pt-20">
        <PricingPlanner accentColor={ACCENT_PURPLE} heading="Planificator de preț" currency="RON" />
      </div>
      <Footer />
    </div>
  );
}
