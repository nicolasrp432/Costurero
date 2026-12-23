import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton/FloatingWhatsAppButton';
import TailorRulerProgress from './components/ui/TailorRulerProgress';
import Home from './pages/Home';

const Services = lazy(() => import('./pages/Services'));
const Process = lazy(() => import('./pages/Process'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Contact = lazy(() => import('./pages/Contact'));
const About = lazy(() => import('./pages/About'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Calendar = lazy(() => import('./pages/Calendar/Calendar'));
const ClasesPage = lazy(() => import('./pages/Clases'));

gsap.registerPlugin(ScrollTrigger);

function RouteLoader() {
  return (
    <div className="min-h-screen bg-[#FBF9F5] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 rounded-full border-2 border-[#B85334]/25 border-t-[#B85334] animate-spin" />
        <span className="font-tech text-[10px] uppercase tracking-[0.24em] text-[#B85334]">
          Cargando El Costurero
        </span>
      </div>
    </div>
  );
}

function App() {
  const location = useLocation();

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
    const timer = setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#17211E] flex flex-col">
      <Navbar />
      <TailorRulerProgress />
      <main className="flex-1">
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/servicios" element={<Services />} />
            <Route path="/proceso" element={<Process />} />
            <Route path="/galeria" element={<Gallery />} />
            <Route path="/precios" element={<Pricing />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="/nosotros" element={<About />} />
            <Route path="/calendario" element={<Calendar />} />
            <Route path="/clases" element={<ClasesPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}

export default App;
