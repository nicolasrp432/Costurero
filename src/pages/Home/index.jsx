import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import Hero from '../../components/Hero/Hero';
import StorySection from '../../components/StorySection/StorySection';
import Testimonials from '../../components/Testimonials/Testimonials';
import GoogleMap from '../../components/GoogleMap/GoogleMap';
import MarqueeRibbon from '../../components/ui/MarqueeRibbon';
import SpotlightCard from '../../components/ui/SpotlightCard';
import MagneticButton from '../../components/ui/MagneticButton';
import { PILLARS, SERVICES_DATA } from '../../data/atelierData';

gsap.registerPlugin(ScrollTrigger);

const Atelier3DScene = lazy(() => import('../../components/ui/Atelier3DScene'));

const Home = () => {
  const pillarsRef = useRef(null);
  const bentoRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      if (pillarsRef.current) {
        gsap.from('.pillar-reveal', {
          y: 36,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: pillarsRef.current,
            start: 'top 76%',
            once: true,
          },
        });
      }

      if (bentoRef.current) {
        gsap.from('.bento-reveal', {
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bentoRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const featuredNovia = SERVICES_DATA.find((s) => s.id === 'novia');
  const featuredConfeccion = SERVICES_DATA.find((s) => s.id === 'confeccion');
  const featuredArreglos = SERVICES_DATA.find((s) => s.id === 'arreglos');
  const featuredHogar = SERVICES_DATA.find((s) => s.id === 'hogar');

  return (
    <div className="bg-[#0E0D0B] text-[#F4EFE6]">
      {/* 1. Scroll-Scrubbed Real Needle Video Hero */}
      <Hero />

      {/* 2. Continuous Couture Ribbon */}
      <MarqueeRibbon />

      {/* 3. Second Scroll-Scrubbed Storytelling Sequence (Generated 6-Act Video) */}
      <StorySection />

      {/* 4. Interactive 3D Textile Sculpture + Why Choose Us Pillars */}
      <section
        ref={pillarsRef}
        className="relative py-24 sm:py-32 bg-[#0E0D0B] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Interactive 3D Golden Silk & Needle Sculpture */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-[#C8A252]/25 bg-gradient-to-b from-[#171410] to-[#0E0D0B] p-6 sm:p-8 overflow-hidden">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-tech text-[10px] uppercase tracking-[0.26em] text-[#C8A252]">
                    Objeto 3D Interactivo
                  </span>
                  <span className="font-tech text-[10px] text-[#A39A8B]">
                    Mueve el cursor
                  </span>
                </div>

                <div className="h-[320px] sm:h-[380px] w-full">
                  <Suspense
                    fallback={
                      <div className="w-full h-full flex items-center justify-center font-tech text-xs text-[#C8A252]/70">
                        Cargando escultura 3D...
                      </div>
                    }
                  >
                    <Atelier3DScene />
                  </Suspense>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-5 mt-2 border-t border-[#C8A252]/18">
                  <div>
                    <div className="font-editorial text-3xl text-[#E2C686]">15+</div>
                    <div className="font-tech text-[10px] uppercase tracking-[0.14em] text-[#A39A8B] mt-0.5">
                      Años oficio
                    </div>
                  </div>
                  <div>
                    <div className="font-editorial text-3xl text-[#E2C686]">3.000+</div>
                    <div className="font-tech text-[10px] uppercase tracking-[0.14em] text-[#A39A8B] mt-0.5">
                      Clientes
                    </div>
                  </div>
                  <div>
                    <div className="font-editorial text-3xl text-[#E2C686]">100%</div>
                    <div className="font-tech text-[10px] uppercase tracking-[0.14em] text-[#A39A8B] mt-0.5">
                      A medida
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Editorial Why Choose Us Grid */}
            <div className="lg:col-span-7">
              <div className="mb-10">
                <div className="inline-flex items-center gap-3 mb-4">
                  <span className="h-px w-8 bg-[#C8A252]" />
                  <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#C8A252]">
                    Por qué elegirnos
                  </span>
                </div>
                <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] text-[#F4EFE6]">
                  Artesanía que se siente{' '}
                  <span className="italic text-[#E2C686]">en cada costura</span>
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#A39A8B] max-w-xl">
                  En El Costurero somos apasionados por la confección de calidad y la
                  atención personalizada. Cada prenda recibe el tiempo y la precisión que merece.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PILLARS.map((pillar) => (
                  <SpotlightCard key={pillar.index} className="pillar-reveal p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-tech text-xs text-[#C8A252]">
                        {pillar.index}
                      </span>
                      <span className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#A39A8B] border border-[#C8A252]/20 px-2.5 py-0.5 rounded-full">
                        {pillar.metric}
                      </span>
                    </div>
                    <h3 className="font-editorial text-2xl text-[#F4EFE6] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A39A8B] leading-relaxed m-0">
                      {pillar.description}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Asymmetric Editorial Bento Services Showcase (Warm Raw Linen Cream) */}
      <section
        ref={bentoRef}
        className="relative py-24 sm:py-32 bg-[#F4EFE6] text-[#171411]"
      >
        <div className="stitch-divider-light absolute top-0 left-0 right-0" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-[#8C6A24]" />
                <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#8C6A24]">
                  Nuestros Servicios
                </span>
              </div>
              <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#171411] leading-[1.04]">
                Especialidades del <span className="italic text-[#7A1E2C]">Atelier</span>
              </h2>
            </div>

            <MagneticButton to="/servicios" variant="obsidian" size="md">
              <span>Ver los 8 Servicios</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>

          {/* Asymmetric Bento Grid matching Mockup 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* 01 Tall Feature: Novia e Invitada */}
            {featuredNovia && (
              <Link
                to="/servicios#novia"
                className="bento-reveal group lg:col-span-5 lg:row-span-2 relative overflow-hidden rounded-2xl border border-[#171411]/12 bg-[#FAF6EF] flex flex-col justify-between transition-all duration-500 hover:border-[#C8A252] hover:shadow-[0_24px_50px_rgba(23,20,17,0.12)]"
              >
                <div className="p-7 sm:p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-tech text-xs text-[#8C6A24]">01</span>
                    <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#5C5549]">
                      {featuredNovia.category}
                    </span>
                  </div>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-[#171411] mb-3">
                    {featuredNovia.title}
                  </h3>
                  <p className="text-sm text-[#5C5549] leading-relaxed m-0">
                    {featuredNovia.shortDesc}
                  </p>
                </div>
                <div className="relative h-72 sm:h-80 lg:h-[340px] w-full overflow-hidden mt-auto">
                  <img
                    src={featuredNovia.image}
                    alt={featuredNovia.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#0E0D0B]/85 text-[#E2C686] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            )}

            {/* 02 Wide Feature: Confección a Medida */}
            {featuredConfeccion && (
              <Link
                to="/servicios#confeccion"
                className="bento-reveal group lg:col-span-7 relative overflow-hidden rounded-2xl border border-[#171411]/12 bg-[#FAF6EF] grid grid-cols-1 sm:grid-cols-12 transition-all duration-500 hover:border-[#C8A252] hover:shadow-[0_24px_50px_rgba(23,20,17,0.12)]"
              >
                <div className="sm:col-span-6 p-7 sm:p-8 flex flex-col justify-between">
                  <div>
                    <span className="font-tech text-xs text-[#8C6A24]">02</span>
                    <h3 className="font-editorial text-3xl text-[#171411] mt-3 mb-3">
                      {featuredConfeccion.title}
                    </h3>
                    <p className="text-sm text-[#5C5549] leading-relaxed m-0">
                      {featuredConfeccion.shortDesc}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 mt-6 font-tech text-[11px] uppercase tracking-[0.2em] text-[#171411] group-hover:text-[#7A1E2C] transition-colors">
                    Explorar <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="sm:col-span-6 relative h-56 sm:h-full overflow-hidden">
                  <img
                    src={featuredConfeccion.image}
                    alt={featuredConfeccion.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </Link>
            )}

            {/* 03 Arreglos y Transformaciones */}
            {featuredArreglos && (
              <Link
                to="/servicios#arreglos"
                className="bento-reveal group lg:col-span-4 relative overflow-hidden rounded-2xl border border-[#171411]/12 bg-[#FAF6EF] flex flex-col justify-between transition-all duration-500 hover:border-[#C8A252] hover:shadow-[0_20px_44px_rgba(23,20,17,0.1)]"
              >
                <div className="p-6">
                  <span className="font-tech text-xs text-[#8C6A24]">03</span>
                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#171411] mt-2 mb-2">
                    {featuredArreglos.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C5549] leading-relaxed m-0">
                    {featuredArreglos.shortDesc}
                  </p>
                </div>
                <div className="relative h-44 w-full overflow-hidden">
                  <img
                    src={featuredArreglos.image}
                    alt={featuredArreglos.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </Link>
            )}

            {/* 04 Textil Hogar */}
            {featuredHogar && (
              <Link
                to="/servicios#hogar"
                className="bento-reveal group lg:col-span-3 relative overflow-hidden rounded-2xl border border-[#171411]/12 bg-[#FAF6EF] flex flex-col justify-between transition-all duration-500 hover:border-[#C8A252] hover:shadow-[0_20px_44px_rgba(23,20,17,0.1)]"
              >
                <div className="p-6">
                  <span className="font-tech text-xs text-[#8C6A24]">04</span>
                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#171411] mt-2 mb-2">
                    {featuredHogar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C5549] leading-relaxed m-0">
                    {featuredHogar.shortDesc}
                  </p>
                </div>
                <div className="relative h-44 w-full overflow-hidden">
                  <img
                    src={featuredHogar.image}
                    alt={featuredHogar.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </Link>
            )}
          </div>

          {/* Editorial Video Classes Banner Strip */}
          <div className="bento-reveal mt-8 rounded-2xl bg-[#0E0D0B] text-[#F4EFE6] p-7 sm:p-10 border border-[#C8A252]/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#C8A252]/18 border border-[#C8A252]/45 text-[#E2C686]">
                <Play className="w-5 h-5 fill-current ml-0.5" />
              </div>
              <div>
                <span className="font-tech text-[10px] uppercase tracking-[0.25em] text-[#C8A252]">
                  Nueva Plataforma · Clases por Módulos
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#F4EFE6] mt-1 mb-1">
                  Aprende costura y patronaje en nuestro reproductor online
                </h3>
                <p className="text-xs sm:text-sm text-[#A39A8B] m-0">
                  Módulos estructurados en vídeo paso a paso, desde el dominio de la máquina hasta acabados de alta costura.
                </p>
              </div>
            </div>
            <MagneticButton to="/clases" variant="brass" size="md" className="shrink-0">
              <span>Entrar a las Clases</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <Testimonials />

      {/* 7. Basauri Location Map */}
      <GoogleMap />

      {/* 8. Final Couture CTA */}
      <section className="relative py-24 sm:py-32 bg-[#0E0D0B] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/story/scene_06_masterpiece.jpg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover opacity-22"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0B] via-[#0E0D0B]/80 to-[#0E0D0B]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <span className="font-tech text-[11px] uppercase tracking-[0.28em] text-[#C8A252]">
            Tu próximo proyecto empieza aquí
          </span>
          <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#F4EFE6] mt-4 mb-6 leading-[1.06]">
            ¿Tienes una prenda o idea{' '}
            <span className="italic text-[#E2C686]">en mente?</span>
          </h2>
          <p className="text-sm sm:text-lg text-[#C9C1B4] max-w-2xl mx-auto mb-10 font-light">
            Contáctanos hoy mismo para solicitar un presupuesto sin compromiso o concertar
            una cita en nuestro taller. Estaremos encantados de hacer realidad tu visión.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <MagneticButton to="/contacto" variant="cream" size="lg">
              <span>Solicitar Presupuesto</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton to="/contacto#cita" variant="outline" size="lg">
              <span>Concertar Cita</span>
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
