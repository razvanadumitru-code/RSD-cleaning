import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue } from 'framer-motion';

export default function StatsBar() {
  const stats = [
    {
      number: '1500+',
      text: 'Spații Curățate'
    },
    {
      number: '500+',
      text: 'Clienți Fericiți'
    },
    {
      number: '10+',
      text: 'Profesioniști'
    },
    {
      number: '100%',
      text: 'Garanția Calității'
    }
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-120px' });

  return (
    <section ref={ref} className="w-full py-8 md:py-10 relative z-20">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, index) => (
            <StatItem key={index} stat={stat} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({ stat, isInView }) {
  const raw = String(stat.number ?? '0');
  const numericString = raw.replace(/[^0-9.]/g, '');
  const suffix = raw.replace(/[0-9.]/g, '');
  const target = Number(numericString || 0);

  const mv = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const unsubscribe = mv.on('change', (latest) => {
      setDisplayValue(Math.round(latest));
    });

    return unsubscribe;
  }, [mv]);

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(mv, target, {
      duration: 1.8,
      ease: 'easeOut',
    });

    return () => controls.stop();
  }, [isInView, mv, target]);

  return (
    <div className="text-center">
      <div className="mb-2 overflow-hidden">
        <motion.div
          className="text-3xl md:text-4xl lg:text-5xl font-fraunces font-bold text-white"
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {displayValue}
          {suffix}
        </motion.div>
      </div>
      <motion.div
        className="text-xs md:text-sm lg:text-lg font-fraunces font-light italic text-white"
        initial={{ opacity: 0, y: 14 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {stat.text}
      </motion.div>
    </div>
  );
}
