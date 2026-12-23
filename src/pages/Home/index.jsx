import React, { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Play } from 'lucide-react';
import Hero from '../../components/Hero/Hero';
import MarqueeRibbon from '../../components/ui/MarqueeRibbon';
import QuickRepairEstimator from '../../components/ui/QuickRepairEstimator';
import InteractiveServicesStage from '../../components/ui/InteractiveServicesStage';
import BeforeAfterAlteration from '../../components/ui/BeforeAfterAlteration';
import StorySection from '../../components/StorySection/StorySection';
import SpotlightCard from '../../components/ui/SpotlightCard';
import MagneticButton from '../../components/ui/MagneticButton';
import Testimonials from '../../components/Testimonials/Testimonials';
import GoogleMap from '../../components/GoogleMap/GoogleMap';
import { PILLARS } from '../../data/atelierData';

gsap.registerPlugin(ScrollTrigger);

const Atelier3DScene = lazy(() => import('../../components/ui/Atelier3DScene'));

const Home = () => {
  const craftRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      if (craftRef.current) {
        gsap.from('.craft-pillar-card', {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: craftRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[#FBF9F5] text-[#17211E]">
      {/* 1. Sunlit Architectural Expanding Cinema Hero (Real Needle Video Frames) */}
      <Hero />

      {/* 2. Continuous Specialties Ribbon */}
      <MarqueeRibbon />

      {/* 3. Interactive Quick Repair Estimator for Alterations */}
      <QuickRepairEstimator />

      {/* 4. Master-Detail Interactive Services Explorer (All 8 Specialties) */}
      <InteractiveServicesStage />

      {/* 5. Interactive Craft Lab: Before/After Slider + Daylight 3D Sculpture + 4 Pillars */}
      <section ref={craftRef} className="py-20 sm:py-28 bg-[#FBF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
            <div className="lg:col-span-5">
              <span className="font-tech text-[11px] uppercase tracking-[0.24em] text-[#B85334]">
                Precisión Visible
              </span>
              <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#17211E] mt-2 mb-4 leading-[1.02]">
                El detalle que distingue un{' '}
                <span className="italic text-[#B85334]">buen arreglo</span>
              </h2>
              <p className="text-sm sm:text-base text-[#58635E] leading-relaxed mb-6">
                No cosemos en serie: cada pantalón, vestido o abrigo se marca a tiza, se
                ajusta con alfileres y se remata con el hilo exacto de la prenda.
              </p>

              {/* Daylight Interactive 3D Textile Sculpture Card */}
              <div className="rounded-3xl bg-[#F3EFE6] border border-[#17211E]/10 p-4">
                <div className="flex items-center justify-between px-2 mb-1">
                  <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#B85334]">
                    Hilo &amp; Aguja 3D
                  </span>
                  <span className="font-tech text-[10px] text-[#58635E]">
                    Interactivo con ratón
                  </span>
                </div>
                <div className="h-[220px] w-full">
                  <Suspense
                    fallback={
                      <div className="w-full h-full flex items-center justify-center font-tech text-xs text-[#58635E]">
                        Cargando 3D...
                      </div>
                    }
                  >
                    <Atelier3DScene />
                  </Suspense>
                </div>
              </div>
            </div>

            {/* Interactive Before/After Slider */}
            <div className="lg:col-span-7">
              <BeforeAfterAlteration />
            </div>
          </div>

          {/* 4 Craft Pillars in Sunlit Spotlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PILLARS.map((pillar) => (
              <SpotlightCard key={pillar.index} className="craft-pillar-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-tech text-xs font-semibold text-[#B85334]">
                    {pillar.index}
                  </span>
                  <span className="font-tech text-[10px] uppercase tracking-[0.14em] text-[#58635E] bg-[#F3EFE6] px-2.5 py-0.5 rounded-full">
                    {pillar.metric}
                  </span>
                </div>
                <h3 className="font-editorial text-2xl text-[#17211E] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#58635E] leading-relaxed m-0">
                  {pillar.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <div className="stitch-line" />

      {/* 6. Second Scroll-Scrubbed Visual Story (Rebuilt 6 Authentic Sewing Acts, Zero Iron) */}
      <StorySection />

      {/* 7. Dual-Style Infinite Testimonials Marquee Wall */}
      <Testimonials />

      {/* 8. Video Classes Modular Academy Callout */}
      <section className="py-16 bg-[#FBF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#1E352F] text-[#FBF9F5] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-[0_24px_60px_rgba(30,53,47,0.18)]">
            <div className="flex items-start sm:items-center gap-5 max-w-2xl">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#B85334] text-white shadow-md">
                <Play className="w-6 h-6 fill-current ml-0.5" />
              </div>
              <div>
                <span className="font-tech text-[10px] uppercase tracking-[0.24em] text-[#E9C48B]">
                  Plataforma de Clases por Módulos
                </span>
                <h2 className="font-editorial text-3xl sm:text-4xl text-white mt-1 mb-2 leading-tight">
                  Aprende costura y arreglos paso a paso en vídeo
                </h2>
                <p className="text-sm text-[#C8D4D0] m-0">
                  Accede a nuestro reproductor limpio organizado por módulos prácticos, sin distracciones.
                </p>
              </div>
            </div>
            <MagneticButton to="/clases" variant="cream" size="lg" className="shrink-0">
              <span>Abrir Clases en Vídeo</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* 9. Basauri Workshop Map */}
      <GoogleMap />
    </div>
  );
};

export default Home;
