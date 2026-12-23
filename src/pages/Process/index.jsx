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
    <div className="bg-[#FBF9F5] text-[#17211E]">
      <PageHero
        kicker="Cómo Trabajamos"
        title="Nuestro Proceso"
        accent="Paso a Paso"
        subtitle="Así cuidamos cada arreglo, transformación y confección a medida desde que entras al taller hasta la entrega final."
        backgroundImage="/images/story/scene_01_chalk.jpg"
      />

      <section ref={timelineRef} className="relative py-20 sm:py-28 bg-[#FBF9F5]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-tech text-[11px] uppercase tracking-[0.24em] text-[#B85334]">
              10 Fases de Precisión
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#17211E] mt-2">
              De la toma de medidas al{' '}
              <span className="italic text-[#B85334]">remate final</span>
            </h2>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 border-l border-dashed border-[#17211E]/20"
            />
            <div
              ref={threadLineRef}
              aria-hidden="true"
              className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 origin-top bg-[#B85334]"
            />

            <div className="space-y-8">
              {PROCESS_STEPS.map((step, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45 }}
                    className={`relative flex flex-col md:flex-row items-start md:items-center ${
                      isLeft ? 'md:justify-start' : 'md:justify-end'
                    }`}
                  >
                    <div className="absolute left-5 md:left-1/2 -translate-x-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white border-2 border-[#B85334] text-[#17211E] font-tech text-xs font-semibold z-10 shadow-sm">
                      {step.number}
                    </div>

                    <div
                      className={`w-full pl-14 md:pl-0 md:w-[45%] ${
                        isLeft ? 'md:pr-8' : 'md:pl-8'
                      }`}
                    >
                      <SpotlightCard className="p-6">
                        <div className="flex items-center justify-between mb-2.5">
                          <span className="font-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B85334]">
                            Fase {step.number}
                          </span>
                          <span className="font-tech text-[10px] px-2.5 py-0.5 rounded-full bg-[#F3EFE6] text-[#17211E]">
                            {step.timeframe}
                          </span>
                        </div>
                        <h3 className="font-editorial text-2xl sm:text-3xl text-[#17211E] mb-2">
                          {step.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#58635E] leading-relaxed m-0">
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

      {/* Delivery Tiers */}
      <section className="py-20 sm:py-24 bg-[#F3EFE6] border-y border-[#17211E]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-tech text-[11px] uppercase tracking-[0.24em] text-[#B85334]">
              Plazos Flexibles
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#17211E] mt-2">
              Tiempos de <span className="italic text-[#B85334]">Entrega</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DELIVERY_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-3xl p-8 border flex flex-col justify-between ${
                  tier.featured
                    ? 'bg-[#1E352F] text-[#FBF9F5] border-[#1E352F] shadow-[0_24px_54px_rgba(30,53,47,0.2)]'
                    : 'bg-white text-[#17211E] border-[#17211E]/10 shadow-sm'
                }`}
              >
                <div>
                  <span
                    className={`inline-block font-tech text-[10px] font-semibold uppercase tracking-[0.2em] px-3 py-1 rounded-full mb-5 ${
                      tier.featured
                        ? 'bg-[#B85334] text-white'
                        : 'bg-[#F7EAE4] text-[#963D22]'
                    }`}
                  >
                    {tier.badge}
                  </span>
                  <h3 className="font-editorial text-3xl mb-3">{tier.name}</h3>
                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      tier.featured ? 'text-[#C8D4D0]' : 'text-[#58635E]'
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
                          tier.featured ? 'text-[#E9C48B]' : 'text-[#B85334]'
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

      {/* FAQ Accordion */}
      <section className="py-20 sm:py-24 bg-[#FBF9F5]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="font-tech text-[11px] uppercase tracking-[0.24em] text-[#B85334]">
              Resolvemos tus dudas
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#17211E] mt-2">
              Preguntas <span className="italic text-[#B85334]">Frecuentes</span>
            </h2>
          </div>

          <div className="space-y-3">
            {PROCESS_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-[#17211E]/10 bg-white overflow-hidden shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-editorial text-2xl text-[#17211E]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#B85334] shrink-0 transition-transform duration-300 ${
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
                        <p className="px-6 pb-6 text-sm text-[#58635E] leading-relaxed m-0">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <MagneticButton to="/contacto#cita" variant="terracotta" size="lg">
              <span>Concertar Cita en Taller</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Process;
