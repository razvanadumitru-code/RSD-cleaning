import React, { useMemo, useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, animate, useMotionValue } from 'framer-motion';
import planImage from '../images/price.webp';

export default function PricingPlanner({
  accentColor = '#7C3AED',
  heading = 'Planner de Preț',
  currency = 'RON',
  initialArea = 60,
  initialRooms = 2,
  baseRatePerM2 = 3.2,
  roomRate = 35,
  cleaningTypeMultipliers = {
    standard: 1,
    deep: 1.35,
    post: 1.6,
  },
  extrasPricing = {
    windows: 60,
    fridge: 35,
    oven: 40,
    ironing: 55,
  },
  minArea = 20,
  maxArea = 250,
  minRooms = 1,
  maxRooms = 10,
}) {
  const [area, setArea] = useState(initialArea);
  const [rooms, setRooms] = useState(initialRooms);
  const [cleaningType, setCleaningType] = useState('standard');
  const [extras, setExtras] = useState({
    windows: false,
    fridge: false,
    oven: false,
    ironing: false,
  });

  const price = useMemo(() => {
    const multiplier = cleaningTypeMultipliers[cleaningType] ?? 1;

    const extrasTotal = Object.entries(extras).reduce((sum, [key, enabled]) => {
      if (!enabled) return sum;
      return sum + (extrasPricing[key] ?? 0);
    }, 0);

    const subtotal = area * baseRatePerM2 + rooms * roomRate;
    const total = subtotal * multiplier + extrasTotal;

    return Math.round(total / 5) * 5;
  }, [area, rooms, cleaningType, extras, baseRatePerM2, roomRate, cleaningTypeMultipliers, extrasPricing]);

  const priceMotionValue = useMotionValue(price);
  const [displayPrice, setDisplayPrice] = useState(price);

  useEffect(() => {
    const unsubscribe = priceMotionValue.on('change', (latest) => {
      setDisplayPrice(Math.round(latest));
    });

    return unsubscribe;
  }, [priceMotionValue]);

  useEffect(() => {
    const controls = animate(priceMotionValue, price, {
      duration: 0.8,
      ease: 'easeOut',
    });

    return () => controls.stop();
  }, [price, priceMotionValue]);

  const particles = [
    { type: 'sparkle', className: 'top-10 left-12 w-2 h-2 animate-pulse', opacity: 'opacity-70' },
    { type: 'sparkle', className: 'top-24 right-16 w-1.5 h-1.5 animate-pulse', opacity: 'opacity-60' },
    { type: 'sparkle', className: 'bottom-24 right-28 w-2 h-2 animate-pulse', opacity: 'opacity-70' },
  ];

  const Slider = ({ label, value, min, max, step = 1, onChange }) => {
    const pct = ((value - min) / (max - min)) * 100;

    return (
      <div>
        <div className="flex items-end justify-between">
          <div className="text-sm font-semibold text-slate-900 font-sans">{label}</div>
          <div className="text-sm font-semibold text-slate-900 font-sans">
            <span style={{ color: accentColor }}>{value}</span>
          </div>
        </div>

        <div className="mt-3">
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-full"
            style={{
              accentColor,
              background: `linear-gradient(to right, ${accentColor} 0%, ${accentColor} ${pct}%, #E2E8F0 ${pct}%, #E2E8F0 100%)`,
              height: 6,
              borderRadius: 9999,
            }}
          />
          <div className="mt-2 flex justify-between text-xs text-slate-500 font-sans">
            <span>{min}</span>
            <span>{max}</span>
          </div>
        </div>
      </div>
    );
  };

  const Radio = ({ value, current, onChange, label }) => (
    <label className="flex items-center gap-3 cursor-pointer select-none">
      <input
        type="radio"
        name="cleaningType"
        value={value}
        checked={current === value}
        onChange={() => onChange(value)}
        className="h-4 w-4"
        style={{ accentColor }}
      />
      <span className="text-sm text-slate-700 font-sans">{label}</span>
    </label>
  );

  const Check = ({ name, label }) => {
    const enabled = extras[name];

    return (
      <button
        type="button"
        onClick={() => setExtras((prev) => ({ ...prev, [name]: !prev[name] }))}
        className={
          enabled
            ? 'flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition-colors bg-white'
            : 'flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition-colors bg-white'
        }
        style={{ borderColor: enabled ? accentColor : '#E2E8F0' }}
      >
        <div>
          <div className="text-sm font-semibold text-slate-900 font-sans">{label}</div>
          <div className="text-xs text-slate-500 font-sans">+ {extrasPricing[name]} {currency}</div>
        </div>
        <div
          className="h-6 w-6 rounded-full border flex items-center justify-center"
          style={{
            borderColor: enabled ? accentColor : '#CBD5E1',
            backgroundColor: enabled ? accentColor : 'transparent',
          }}
        >
          <svg
            viewBox="0 0 20 20"
            className={enabled ? 'h-4 w-4 text-white' : 'h-4 w-4 text-transparent'}
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16.707 5.293a1 1 0 010 1.414l-7.2 7.2a1 1 0 01-1.414 0l-3.8-3.8a1 1 0 011.414-1.414l3.093 3.093 6.493-6.493a1 1 0 011.414 0z" />
          </svg>
        </div>
      </button>
    );
  };

  return (
    <section className="w-full bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-10 py-12 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          <div className="space-y-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              <div className="text-sm font-semibold text-slate-500 font-sans">Preț estimativ</div>
              <h2 className="mt-2 text-4xl font-bold text-slate-900 font-sans">{heading}</h2>
              <motion.p 
                className="mt-4 text-slate-600 font-light leading-relaxed font-sans"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
              >
                Ajustează suprafața, camerele și serviciile extra pentru o estimare rapidă.
              </motion.p>
            </motion.div>

            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
            >
              <Slider
                label="Suprafață (m²)"
                value={area}
                min={minArea}
                max={maxArea}
                step={5}
                onChange={setArea}
              />

              <Slider
                label="Număr Camere"
                value={rooms}
                min={minRooms}
                max={maxRooms}
                step={1}
                onChange={setRooms}
              />

              <div>
                <div className="text-sm font-semibold text-slate-900 font-sans">Tip Curățenie</div>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                    <Radio value="standard" current={cleaningType} onChange={setCleaningType} label="Standard" />
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                    <Radio value="deep" current={cleaningType} onChange={setCleaningType} label="Deep" />
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
                    <Radio
                      value="post"
                      current={cleaningType}
                      onChange={setCleaningType}
                      label="Post-Renovare"
                    />
                  </div>
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-slate-900 font-sans">Servicii Extra</div>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Check name="windows" label="Geamuri" />
                  <Check name="fridge" label="Curatare Frigider" />
                  <Check name="oven" label="Curatare Aragaz" />
                  <Check name="ironing" label="Igienizare saltea" />
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.7 }}
          >
            <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-gradient-to-br from-slate-50 to-white shadow-sm">
              <div className="absolute inset-0">
                <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl opacity-30" style={{ backgroundColor: accentColor }} />
                <div className="absolute -bottom-28 -left-28 h-72 w-72 rounded-full bg-slate-200 blur-3xl opacity-40" />
              </div>

              <div className="relative p-8 sm:p-10 min-h-[520px]">
                <div className="absolute inset-0">
                  <div
                    className="absolute inset-0 opacity-90"
                    style={{
                      backgroundImage: `url(${planImage})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'top',
                      backgroundRepeat: 'no-repeat',
                    }}
                  />
                  <div className="absolute inset-0 bg-white/15" />
                </div>

                {particles.map((p, idx) => (
                  <div
                    key={idx}
                    className={`absolute ${p.className} ${p.opacity}`}
                    style={
                      p.type === 'sparkle'
                        ? {
                            backgroundColor: accentColor,
                            borderRadius: 4,
                            transform: 'rotate(45deg)',
                          }
                        : {
                            backgroundColor: '#FFFFFF',
                            border: '1px solid #E2E8F0',
                            borderRadius: 9999,
                          }
                    }
                  />
                ))}

                <div className="absolute left-4 right-4 bottom-4 sm:left-8 sm:right-8 sm:bottom-8">
                  <div className="rounded-2xl bg-white shadow-sm border border-slate-100 px-5 sm:px-6 py-5 sm:py-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold text-slate-500 font-sans">Estimare</div>
                      <div className="mt-2 text-5xl sm:text-6xl font-extrabold font-sans" style={{ color: accentColor }}>
                        {displayPrice} {currency}
                      </div>
                    </div>
                    <div className="text-left sm:text-right">
                      <div className="text-xs text-slate-500 font-sans">Suprafață: {area}m²</div>
                      <div className="text-xs text-slate-500 font-sans">Camere: {rooms}</div>
                      <div className="text-xs text-slate-500 font-sans">
                        Tip: {cleaningType === 'standard' ? 'Standard' : cleaningType === 'deep' ? 'Deep' : 'Post-Renovare'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <motion.p 
              className="mt-4 text-xs text-slate-500 font-sans mb-12"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.9 }}
            >
              Prețul este estimativ și poate varia în funcție de gradul de murdărie și cerințe specifice.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeOut', delay: 1.1 }}
            >
              <Link
                to="/contact"
                className="mt-6 block w-full rounded-xl px-6 py-4 text-center font-semibold text-white hover:bg-purple-700 hover:-translate-y-0.5 transition-all duration-300 font-sans"
                style={{ backgroundColor: accentColor }}
              >
                Începe Acum
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
