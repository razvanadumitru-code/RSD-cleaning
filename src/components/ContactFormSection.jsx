import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

function ContactIcon({ icon: Icon }) {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-100">
      <Icon className="h-5 w-5 text-purple-600" aria-hidden="true" />
    </div>
  );
}

const Map = () => (
  <div className="aspect-[4/3] w-full max-w-sm md:max-w-md rounded-2xl overflow-hidden mt-8">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d45963.57477852551!2d26.0208469!3d44.4267649!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1ff4770adb5b7%3A0x58147f39579fe6fa!2sBucharest%2C%20Romania!5e0!3m2!1sen!2sus!4v1612345678901!5m2!1sen!2sus"
      width="100%"
      height="100%"
      style={{ border: 0 }}
      allowFullScreen=""
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      title="Google Maps - Bucharest"
    />
  </div>
);

export default function ContactFormSection({
  title = 'Cere o ofertă!',
  accentColor = '#7C3AED',
  contactInfo = {
    address: 'Strada Exemplu nr. 123, București',
    phone: '+40 721 234 567',
    email: 'contact@rsdcleaning.ro',
    program: 'Luni - Vineri: 08:00 - 18:00',
  },
  serviceOptions = [
    'Curățenie generală',
    'Curățenie după renovare',
    'Curățenie birouri',
    'Curățenie canapele & textile',
    'Curățenie scări de bloc',
    'Igienizare & dezinfectare',
  ],
  onSubmit = (formData) => console.log('Form submitted:', formData),
}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call with 0.5s delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    onSubmit(formData);
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <section className="w-full bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-10 py-12 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <AnimatePresence>
            {!isSubmitted && (
              <motion.div 
                className="space-y-10"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                <motion.h2 
                  className="text-2xl md:text-4xl font-bold text-slate-900 font-sans"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                >
                  {title}
                </motion.h2>

                <motion.div 
                  className="space-y-6"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                >
              <div className="flex items-start gap-4">
                <ContactIcon icon={MapPin} />
                <div>
                  <div className="font-semibold text-slate-900 font-sans">Adresă</div>
                  <div className="text-slate-600 font-sans">{contactInfo.address}</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <ContactIcon icon={Phone} />
                <div>
                  <div className="font-semibold text-slate-900 font-sans">Telefon</div>
                  <div className="text-slate-600 font-sans">{contactInfo.phone}</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <ContactIcon icon={Mail} />
                <div>
                  <div className="font-semibold text-slate-900 font-sans">Email</div>
                  <div className="text-slate-600 font-sans">{contactInfo.email}</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <ContactIcon icon={Clock} />
                <div>
                  <div className="font-semibold text-slate-900 font-sans">Program</div>
                  <div className="text-slate-600 font-sans">{contactInfo.program}</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
            >
              <Map />
            </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div 
            className={isSubmitted ? "flex items-start lg:col-span-2 justify-center" : "flex items-start"}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.7 }}
          >
            <div className={isSubmitted ? "w-full max-w-lg rounded-3xl bg-white shadow-xl p-8" : "w-full rounded-3xl bg-white shadow-xl p-8"}>
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-900 font-sans mb-2">
                    Nume
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-slate-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all font-sans"
                    placeholder="Numele tău"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-900 font-sans mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-slate-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all font-sans"
                    placeholder="email@exemplu.ro"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-slate-900 font-sans mb-2">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-slate-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all font-sans"
                    placeholder="+40 721 234 567"
                  />
                </div>

                <div>
                  <label htmlFor="serviceType" className="block text-sm font-semibold text-slate-900 font-sans mb-2">
                    Tip serviciu
                  </label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-slate-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all font-sans bg-white"
                  >
                    <option value="">Selectează un serviciu</option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-900 font-sans mb-2">
                    Mesaj
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-slate-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all font-sans resize-none"
                    placeholder="Descrie-ne nevoile tale..."
                  />
                </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-xl bg-purple-600 px-6 py-4 font-semibold text-white hover:bg-purple-700 hover:-translate-y-0.5 transition-all duration-300 font-sans disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none"
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.9 }}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg
                          className="animate-spin h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Se trimite...
                      </span>
                    ) : (
                      'Trimite mesaj'
                    )}
                  </motion.button>
                  </motion.form>
                ) : (
                  <motion.div
                    className="text-center py-12"
                    initial={{ opacity: 0, x: 100, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
                      className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6"
                      style={{ backgroundColor: accentColor }}
                    >
                      <svg
                        className="w-8 h-8 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </motion.div>
                    <h3 className="text-2xl font-bold text-gray-900 font-sans mb-3">
                      Mesaj trimis cu succes!
                    </h3>
                    <p className="text-gray-600 font-sans mb-8">
                      Vă mulțumim! Echipa RSD Cleaning vă va contacta în cel mai scurt timp posibil.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Link
                        to="/"
                        className="px-8 py-3 rounded-xl font-semibold text-white hover:bg-purple-700 transition-all duration-300 font-sans"
                        style={{ backgroundColor: accentColor }}
                      >
                        Acasă
                      </Link>
                      <Link
                        to="/services#recenzile-clientilor"
                        className="px-6 py-3 rounded-xl font-semibold text-white bg-gray-800 hover:bg-gray-900 transition-all duration-300 font-sans"
                      >
                        Recenzile Clientilor
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
