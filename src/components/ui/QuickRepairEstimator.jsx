import React, { useState } from 'react';
import { Zap, MessageCircle, Scissors, CheckCircle2 } from 'lucide-react';
import { ATELIER_INFO } from '../../data/atelierData';

const GARMENTS = [
  { id: 'pantalon', label: 'Pantalón / Vaquero' },
  { id: 'vestido', label: 'Vestido / Fiesta' },
  { id: 'chaqueta', label: 'Chaqueta / Abrigo' },
  { id: 'falda', label: 'Falda / Camisa' },
  { id: 'cortinas', label: 'Cortinas / Hogar' },
];

const ALTERATIONS = {
  pantalon: [
    { label: 'Dobladillo simple', min: 10, max: 15, days: '2–3 días' },
    { label: 'Bajo original vaquero', min: 15, max: 20, days: '2–3 días' },
    { label: 'Ajuste de cintura', min: 15, max: 25, days: '3–4 días' },
    { label: 'Cambio de cremallera', min: 15, max: 25, days: '3–4 días' },
  ],
  vestido: [
    { label: 'Ajuste de largo / bajo', min: 18, max: 35, days: '3–5 días' },
    { label: 'Entallado de costados y pinzas', min: 20, max: 40, days: '4–5 días' },
    { label: 'Cambio cremallera invisible', min: 25, max: 40, days: '3–5 días' },
    { label: 'Ajuste de vestido de novia', min: 150, max: 400, days: 'Con cita' },
  ],
  chaqueta: [
    { label: 'Acortar mangas', min: 25, max: 40, days: '4–5 días' },
    { label: 'Entallar espalda / costados', min: 28, max: 45, days: '5 días' },
    { label: 'Cambio de forro completo', min: 45, max: 75, days: '7 días' },
    { label: 'Restauración abrigo de piel', min: 60, max: 140, days: '1–2 sem.' },
  ],
  falda: [
    { label: 'Dobladillo falda simple', min: 12, max: 18, days: '2–3 días' },
    { label: 'Ajuste cintura falda', min: 15, max: 20, days: '3 días' },
    { label: 'Ajustar costados en camisa', min: 18, max: 25, days: '3 días' },
    { label: 'Acortar mangas camisa', min: 14, max: 22, days: '2–3 días' },
  ],
  cortinas: [
    { label: 'Cortinas a medida (por metro)', min: 25, max: 50, days: '5–7 días' },
    { label: 'Bajo de cortina ya confeccionada', min: 15, max: 28, days: '3–4 días' },
    { label: 'Cojín con cremallera oculta', min: 15, max: 30, days: '4 días' },
    { label: 'Estores a medida', min: 60, max: 120, days: '1–2 sem.' },
  ],
};

/**
 * Interactive Instant Alteration Estimator Strip tailored for a real sewing & repairs atelier.
 */
const QuickRepairEstimator = () => {
  const [garment, setGarment] = useState('pantalon');
  const [altIndex, setAltIndex] = useState(0);
  const [express, setExpress] = useState(false);

  const options = ALTERATIONS[garment] || ALTERATIONS.pantalon;
  const selected = options[altIndex] || options[0];

  const mult = express ? 1.3 : 1;
  const priceMin = Math.round(selected.min * mult);
  const priceMax = Math.round(selected.max * mult);

  const garmentName = GARMENTS.find((g) => g.id === garment)?.label;
  const waText = `¡Hola! Quiero consultar por un arreglo de ${garmentName}: ${selected.label}${
    express ? ' (Servicio Express 24h)' : ''
  }.`;
  const waUrl = `https://wa.me/${ATELIER_INFO.whatsappNumber}?text=${encodeURIComponent(waText)}`;

  return (
    <section id="estimador-rapido" className="py-20 sm:py-24 bg-[#FBF9F5] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-[#17211E]/12 shadow-[0_24px_64px_rgba(23,33,30,0.07)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Interactive Left Picker */}
            <div className="lg:col-span-8 p-6 sm:p-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F7EAE4] px-3 py-1 font-tech text-[10px] uppercase tracking-[0.2em] text-[#963D22] mb-4">
                <Scissors className="w-3 h-3" />
                <span>Calculador Rápido de Arreglos</span>
              </div>

              <h2 className="font-editorial text-3xl sm:text-5xl text-[#17211E] mb-6 leading-tight">
                ¿Qué prenda necesitas <span className="italic text-[#B85334]">arreglar hoy?</span>
              </h2>

              {/* Step 1: Garment pills */}
              <div className="mb-6">
                <p className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#58635E] mb-2.5">
                  1. Elige el tipo de prenda
                </p>
                <div className="flex flex-wrap gap-2">
                  {GARMENTS.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => {
                        setGarment(g.id);
                        setAltIndex(0);
                      }}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                        garment === g.id
                          ? 'bg-[#1E352F] text-[#FBF9F5] shadow-sm'
                          : 'bg-[#F3EFE6] text-[#17211E] hover:bg-[#E8E1D3]'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Specific Alteration */}
              <div className="mb-6">
                <p className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#58635E] mb-2.5">
                  2. Selecciona el arreglo
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {options.map((opt, idx) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setAltIndex(idx)}
                      className={`flex items-center justify-between gap-2 px-4 py-3 rounded-xl border text-left text-xs sm:text-sm transition-all ${
                        altIndex === idx
                          ? 'bg-[#F7EAE4] border-[#B85334] text-[#17211E] font-semibold'
                          : 'bg-[#FBF9F5] border-[#17211E]/10 text-[#394540] hover:border-[#B85334]/40'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className="font-tech text-[11px] text-[#B85334] shrink-0">
                        {opt.min}–{opt.max}€
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Express Switch */}
              <button
                type="button"
                onClick={() => setExpress((prev) => !prev)}
                className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-all ${
                  express
                    ? 'bg-[#1E352F] border-[#1E352F] text-[#FBF9F5]'
                    : 'bg-[#FBF9F5] border-[#17211E]/15 text-[#17211E] hover:border-[#B85334]'
                }`}
              >
                <Zap className={`w-4 h-4 ${express ? 'text-[#E9C48B]' : 'text-[#B85334]'}`} />
                <span>Lo necesito urgente · Servicio Express 24h (+30%)</span>
              </button>
            </div>

            {/* Right Estimate Ticket */}
            <div className="lg:col-span-4 bg-[#1E352F] text-[#FBF9F5] p-6 sm:p-9 flex flex-col justify-between">
              <div>
                <span className="font-tech text-[10px] uppercase tracking-[0.24em] text-[#E9C48B]">
                  Ticket Orientativo
                </span>
                <p className="text-sm text-[#C8D4D0] mt-2 mb-1">{garmentName}</p>
                <h3 className="font-editorial text-2xl sm:text-3xl text-white mb-6">
                  {selected.label}
                </h3>

                <div className="rounded-2xl bg-white/8 border border-white/15 p-5 mb-6">
                  <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#C8D4D0] block">
                    Precio Estimado
                  </span>
                  <div className="font-editorial text-5xl text-[#E9C48B] mt-1">
                    {priceMin}–{priceMax} €
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#C8D4D0]">
                    <span>Entrega estimada:</span>
                    <span className="font-semibold text-white">
                      {express ? '24 horas' : selected.days}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 text-xs text-[#C8D4D0] list-none p-0 m-0 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#E9C48B]" />
                    <span>Hilo al tono exacto incluido</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#E9C48B]" />
                    <span>15 días de garantía de reajuste</span>
                  </li>
                </ul>
              </div>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#B85334] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#D16442] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Consultar por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickRepairEstimator;
