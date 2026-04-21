import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Pricing from './pages/Pricing';
import ServiceCuratenieGenerala from './pages/ServiceCuratenieGenerala';
import ServiceDupaRenovare from './pages/ServiceDupaRenovare';
import ServiceBirouri from './pages/ServiceBirouri';
import ServiceTextile from './pages/ServiceTextile';
import ServiceScari from './pages/ServiceScari';
import ServiceIgienizare from './pages/ServiceIgienizare';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/curatenie-generala" element={<ServiceCuratenieGenerala />} />
        <Route path="/services/dupa-renovare" element={<ServiceDupaRenovare />} />
        <Route path="/services/birouri" element={<ServiceBirouri />} />
        <Route path="/services/textile" element={<ServiceTextile />} />
        <Route path="/services/scari" element={<ServiceScari />} />
        <Route path="/services/igienizare" element={<ServiceIgienizare />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}
