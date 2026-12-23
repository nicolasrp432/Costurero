import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown, ArrowRight } from 'lucide-react';
import PageHero from '../../components/ui/PageHero';
import SpotlightCard from '../../components/ui/SpotlightCard';
import MagneticButton from '../../components/ui/MagneticButton';
import {
  PROCESS_STEPS,
  DELIVERY_TIERS,
  PROCESS_FAQS,
} from '../../data/atelierData';

gsap.registerPlugin(ScrollTrigger);

const Process = () => {
  const timelineRef = useRef(null);
  const threadLineRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (threadLineRef.current && timelineRef.current) {
        gsap.fromTo(
          threadLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 65%',
              end: 'bottom 75%',
              scrub: 0.4,
            },
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[#0E0D0B] text-[#F4EFE6]">
      <PageHero
        kicker="Metodología del Atelier"
        title="Nuestro Proceso"
        accent="Paso a Paso"
        subtitle="Descubre cómo trabajamos en El Costurero para garantizar resultados impecables en cada proyecto, desde la consulta inicial hasta la entrega final."
        backgroundImage="/images/story/scene_01_chalk.jpg"
      />

      {/* Stitched Timeline Section */}
      <section ref={timelineRef} className="relative py-24 sm:py-32 bg-[#0E0D0B]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#C8A252]">
              10 Fases de Precisión
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#F4EFE6] mt-3">
              De la primera idea al <span className="italic text-[#E2C686]">último remate</span>
            </h2>
          </div>

          <div className="relative">
            {/* Background Dashed Spine */}
            <div
              aria-hidden="true"
              className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 border-l border-dashed border-[#C8A252]/25"
            />
            {/* Animated Golden Thread Spine */}
            <div
              ref={threadLineRef}
              aria-hidden="true"
              className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 origin-top bg-gradient-to-b from-[#E2C686] via-[#C8A252] to-[#7A1E2C]"
            />

            <div className="space-y-10">
              {PROCESS_STEPS.map((step, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55 }}
                    className={`relative flex flex-col md:flex-row items-start md:items-center ${
                      isLeft ? 'md:justify-start' : 'md:justify-end'
                    }`}
                  >
                    {/* Center Stitch Node */}
                    <div className="absolute left-5 md:left-1/2 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#0E0D0B] border border-[#C8A252] text-[#E2C686] font-tech text-xs z-10 shadow-[0_0_20px_rgba(200,162,82,0.3)]">
                      {step.number}
                    </div>

                    <div
                      className={`w-full pl-14 md:pl-0 md:w-[45%] ${
                        isLeft ? 'md:pr-8' : 'md:pl-8'
                      }`}
                    >
                      <SpotlightCard className="p-6 sm:p-7">
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-tech text-[10px] uppercase tracking-[0.22em] text-[#C8A252]">
                            Fase {step.number}
                          </span>
                          <span className="font-tech text-[10px] px-2.5 py-0.5 rounded-full bg-[#C8A252]/12 border border-[#C8A252]/30 text-[#E2C686]">
                            {step.timeframe}
                          </span>
                        </div>
                        <h3 className="font-editorial text-2xl sm:text-3xl text-[#F4EFE6] mb-2">
                          {step.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#A39A8B] leading-relaxed m-0">
                          {step.description}
                        </p>
                      </SpotlightCard>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Tiers (Warm Linen Break) */}
      <section className="relative py-24 sm:py-28 bg-[#F4EFE6] text-[#171411]">
        <div className="stitch-divider-light absolute top-0 left-0 right-0" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#8C6A24]">
              Plazos Flexibles
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#171411] mt-3">
              Tiempos de <span className="italic text-[#7A1E2C]">Entrega</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DELIVERY_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-2xl p-8 border transition-all duration-300 flex flex-col justify-between ${
                  tier.featured
                    ? 'bg-[#0E0D0B] text-[#F4EFE6] border-[#C8A252] shadow-[0_24px_60px_rgba(14,13,11,0.2)]'
                    : 'bg-[#FAF6EF] text-[#171411] border-[#171411]/12'
                }`}
              >
                <div>
                  <span
                    className={`inline-block font-tech text-[10px] uppercase tracking-[0.22em] px-3 py-1 rounded-full mb-5 ${
                      tier.featured
                        ? 'bg-[#C8A252] text-[#0E0D0B] font-semibold'
                        : 'bg-[#171411]/8 text-[#8C6A24]'
                    }`}
                  >
                    {tier.badge}
                  </span>
                  <h3 className="font-editorial text-3xl mb-3">{tier.name}</h3>
                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      tier.featured ? 'text-[#C9C1B4]' : 'text-[#5C5549]'
                    }`}
                  >
                    {tier.description}
                  </p>
                </div>

                <ul className="space-y-3 pt-5 border-t border-current/12 list-none p-0 m-0">
                  {tier.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-sm">
                      <Check
                        className={`w-4 h-4 shrink-0 ${
                          tier.featured ? 'text-[#E2C686]' : 'text-[#7A1E2C]'
                        }`}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial FAQ Accordion */}
      <section className="py-24 bg-[#0E0D0B]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#C8A252]">
              Resolvemos tus dudas
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#F4EFE6] mt-3">
              Preguntas <span className="italic text-[#E2C686]">Frecuentes</span>
            </h2>
          </div>

          <div className="space-y-3">
            {PROCESS_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-[#C8A252]/20 bg-[#161411] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-editorial text-2xl text-[#F4EFE6]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C8A252] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-sm text-[#A39A8B] leading-relaxed m-0">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-14">
            <MagneticButton to="/contacto#cita" variant="brass" size="lg">
              <span>Comenzar mi Proyecto</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Process;
