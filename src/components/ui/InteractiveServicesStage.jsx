import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Clock, Tag } from 'lucide-react';
import { SERVICES_DATA } from '../../data/atelierData';
import MagneticButton from './MagneticButton';

/**
 * 21st.dev-style Master-Detail Interactive Service Explorer:
 * Completely replaces the static 4-card grid with a live morphing atelier catalog.
 */
const InteractiveServicesStage = () => {
  const [selectedId, setSelectedId] = useState(SERVICES_DATA[0].id);
  const active = SERVICES_DATA.find((s) => s.id === selectedId) || SERVICES_DATA[0];

  return (
    <section className="py-20 sm:py-28 bg-[#F3EFE6] text-[#17211E] border-y border-[#17211E]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-tech text-[11px] uppercase tracking-[0.24em] text-[#B85334]">
              Catálogo Interactivo del Taller
            </span>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#17211E] mt-2 mb-0 leading-[1.02]">
              Qué cosemos y arreglamos <span className="italic text-[#B85334]">cada día</span>
            </h2>
          </div>

          <MagneticButton to="/servicios" variant="outline" size="md">
            <span>Ver Ficha de los 8 Servicios</span>
            <ArrowRight className="w-4 h-4" />
          </MagneticButton>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Interactive Selector List */}
          <div className="lg:col-span-5 flex flex-col gap-2">
            {SERVICES_DATA.map((service) => {
              const isSelected = service.id === active.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedId(service.id)}
                  onMouseEnter={() => setSelectedId(service.id)}
                  className={`relative w-full text-left px-5 py-3.5 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-[#1E352F] border-[#1E352F] text-[#FBF9F5] shadow-[0_12px_28px_rgba(30,53,47,0.18)]'
                      : 'bg-white/85 border-[#17211E]/10 text-[#17211E] hover:bg-white hover:border-[#B85334]/40'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`font-tech text-[11px] px-2 py-0.5 rounded-md ${
                        isSelected
                          ? 'bg-[#B85334] text-white'
                          : 'bg-[#F3EFE6] text-[#B85334]'
                      }`}
                    >
                      {service.index}
                    </span>
                    <div className="min-w-0">
                      <span className="font-semibold text-sm sm:text-base block truncate">
                        {service.title}
                      </span>
                      <span
                        className={`text-[11px] block truncate ${
                          isSelected ? 'text-[#C8D4D0]' : 'text-[#58635E]'
                        }`}
                      >
                        {service.category}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`font-tech text-[10px] shrink-0 hidden sm:inline ${
                      isSelected ? 'text-[#E9C48B]' : 'text-[#58635E]'
                    }`}
                  >
                    {service.priceFrom}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Live Morphing Preview Stage */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-3xl bg-white border border-[#17211E]/10 shadow-[0_20px_50px_rgba(23,33,30,0.07)] overflow-hidden flex flex-col">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="flex flex-col h-full"
                >
                  <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-[#E8E1D3]">
                    <img
                      src={active.image}
                      alt={active.title}
                      onError={(e) => {
                        if (active.fallbackImage) e.currentTarget.src = active.fallbackImage;
                      }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 font-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#17211E] shadow-sm">
                        <Clock className="w-3 h-3 text-[#B85334]" />
                        {active.turnaround}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E352F]/95 px-3 py-1 font-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FBF9F5] shadow-sm">
                        <Tag className="w-3 h-3 text-[#E9C48B]" />
                        {active.priceFrom}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-editorial text-3xl sm:text-4xl text-[#17211E] mb-3">
                        {active.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#58635E] leading-relaxed mb-6">
                        {active.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-7">
                        {active.features.slice(0, 4).map((feat, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#17211E] bg-[#FBF9F5] rounded-xl px-3.5 py-2.5 border border-[#17211E]/6"
                          >
                            <Check className="w-4 h-4 text-[#B85334] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#17211E]/10">
                      <span className="font-tech text-[11px] text-[#58635E]">
                        Valoración gratuita en taller · Basauri
                      </span>
                      <MagneticButton to={active.buttonLink} variant="terracotta" size="md">
                        <span>{active.buttonText}</span>
                        <ArrowRight className="w-4 h-4" />
                      </MagneticButton>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveServicesStage;
