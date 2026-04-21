import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ContactSection from '../components/ContactSection';
import ServiceGrid from '../components/ServiceGrid';
import ReviewsGrid from '../components/ReviewsGrid';

const ACCENT_PURPLE = '#7C3AED';

export default function Services() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  useEffect(() => {
    if (location.hash === '#recenzile-clientilor') {
      const element = document.getElementById('recenzile-clientilor');
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location.hash]);

  const services = [
    {
      title: 'Curățenie generală',
      description: 'Întreținere completă pentru locuințe și spații comerciale, cu atenție la fiecare detaliu.',
      imageUrl: '/src/images/srv1.webp',
      link: '/services/curatenie-generala',
    },
    {
      title: 'Curățenie după renovare',
      description: 'Îndepărtăm praful fin, urmele de materiale și redăm spațiului un aspect impecabil.',
      imageUrl: '/src/images/srv2.webp',
      link: '/services/dupa-renovare',
    },
    {
      title: 'Curățenie birouri',
      description: 'Un mediu de lucru curat, ordonat și igienizat, adaptat programului companiei tale.',
      imageUrl: '/src/images/srv3.webp',
      link: '/services/birouri',
    },
    {
      title: 'Curățenie canapele & textile',
      description: 'Curățare în profunzime pentru tapițerie, saltele și textile, cu soluții blânde și eficiente.',
      imageUrl: '/src/images/srv4.webp',
      link: '/services/textile',
    },
    {
      title: 'Curățenie scări de bloc',
      description: 'Întreținere periodică pentru spații comune, cu standarde constante și rezultate vizibile.',
      imageUrl: '/src/images/srv5.webp',
      link: '/services/scari',
    },
    {
      title: 'Igienizare & dezinfectare',
      description: 'Proceduri sigure de igienizare pentru un plus de protecție, cu accent pe zonele intens folosite.',
      imageUrl: '/src/images/srv6.webp',
      link: '/services/igienizare',
    },
  ];

  const reviews = [
    {
      name: 'Andreea Popescu',
      role: 'Homeowner',
      image: '/src/images/img3.webp',
      reviewText: 'Serviciu impecabil, atenție la detalii și comunicare foarte bună. Casa a arătat excelent după intervenție.',
      rating: 5.0,
      platformLogo: 'google',
    },
    {
      name: 'Mihai Ionescu',
      role: 'Office Manager',
      image: '/src/images/img4.webp',
      reviewText: 'Echipă punctuală și profesionistă. Biroul a fost curățat rapid, dar cu rezultate vizibile imediat.',
      rating: 5.0,
      platformLogo: 'google',
    },
    {
      name: 'Elena Dumitrescu',
      role: 'Property Manager',
      image: '/src/images/img5.webp',
      reviewText: 'Am apreciat produsele folosite și modul de lucru. Totul a fost curat, fără mirosuri puternice, foarte plăcut.',
      rating: 5.0,
      platformLogo: 'google',
    },
  ];

  return (
    <div className="min-h-screen bg-white w-full">
      <Header showGlow={false} />

      <div className="pt-16 md:pt-20">
        <ServiceGrid
        services={services}
        accentColor={ACCENT_PURPLE}
        title="Servicii"
        description="Alege serviciul potrivit pentru spațiul tău. Layout curat, editorial, cu accent pe calitate și consistență."
      />

      <div id="recenzile-clientilor">
        <ReviewsGrid reviews={reviews} />
      </div>

      <ContactSection />
      <Footer />
      </div>
    </div>
  );
}
