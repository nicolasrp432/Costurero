import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, CreditCard, Banknote, Landmark, CheckCircle2, ArrowRight } from 'lucide-react';
import PageHero from '../../components/ui/PageHero';
import SpotlightCard from '../../components/ui/SpotlightCard';
import MagneticButton from '../../components/ui/MagneticButton';
import { PRICING_DATA } from '../../data/atelierData';

const SERVICE_CATEGORIES = [
  { id: 'arreglos', name: 'Arreglos y Transformaciones' },
  { id: 'confeccion', name: 'Confección a Medida' },
  { id: 'novia', name: 'Novia e Invitada' },
  { id: 'hogar', name: 'Textil Hogar' },
];

const BASE_PRICES = {
  arreglos: { pantalon: 12, falda: 15, vestido: 20, abrigo: 25, camisa: 15 },
  confeccion: { pantalon: 120, falda: 100, vestido: 200, abrigo: 350, camisa: 90 },
  novia: { vestido: 800, tocado: 150, velo: 200, accesorios: 100 },
  hogar: { cortinas: 25, cojines: 15, manteleria: 35, tapiceria: 60 },
};

const ITEM_OPTIONS = {
  arreglos: [
    { value: 'pantalon', label: 'Pantalón' },
    { value: 'falda', label: 'Falda' },
    { value: 'vestido', label: 'Vestido' },
    { value: 'abrigo', label: 'Abrigo / Chaqueta' },
    { value: 'camisa', label: 'Camisa / Blusa' },
  ],
  confeccion: [
    { value: 'pantalon', label: 'Pantalón' },
    { value: 'falda', label: 'Falda' },
    { value: 'vestido', label: 'Vestido' },
    { value: 'abrigo', label: 'Abrigo / Chaqueta' },
    { value: 'camisa', label: 'Camisa / Blusa' },
  ],
  novia: [
    { value: 'vestido', label: 'Vestido de Novia' },
    { value: 'tocado', label: 'Tocado' },
    { value: 'velo', label: 'Velo' },
    { value: 'accesorios', label: 'Accesorios' },
  ],
  hogar: [
    { value: 'cortinas', label: 'Cortinas' },
    { value: 'cojines', label: 'Cojines' },
    { value: 'manteleria', label: 'Mantelería' },
    { value: 'tapiceria', label: 'Tapicería' },
  ],
};

const Pricing = () => {
  const [activeTab, setActiveTab] = useState('arreglos');
  const [calc, setCalc] = useState({
    serviceType: 'arreglos',
    itemType: 'pantalon',
    complexity: 'medium',
    quantity: 1,
    express: false,
  });

  const handleServiceChange = (e) => {
    const nextService = e.target.value;
    const firstItem = ITEM_OPTIONS[nextService]?.[0]?.value || '';
    setCalc((prev) => ({ ...prev, serviceType: nextService, itemType: firstItem }));
  };

  const complexityMult = { simple: 0.8, medium: 1, complex: 1.5 };
  const rawPrice = BASE_PRICES[calc.serviceType]?.[calc.itemType]
    ? BASE_PRICES[calc.serviceType][calc.itemType] *
      complexityMult[calc.complexity] *
      Math.max(1, Number(calc.quantity) || 1) *
      (calc.express ? 1.3 : 1)
    : null;
  const estimatedPrice = rawPrice !== null ? Math.round(rawPrice * 100) / 100 : null;

  return (
    <div className="bg-[#FBF9F5] text-[#17211E]">
      <PageHero
        kicker="Tarifas Claras"
        title="Precios &"
        accent="Calculadora"
        subtitle="Consulta nuestras tarifas orientativas de arreglos y confección o calcula en segundos una estimación para tus prendas."
        backgroundImage="/images/story/scene_02_shears.jpg"
      />

      {/* Interactive Estimator */}
      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <SpotlightCard className="lg:col-span-7 p-7 sm:p-9">
              <div className="flex items-center gap-3 mb-6">
                <Calculator className="w-5 h-5 text-[#B85334]" />
                <h2 className="font-editorial text-3xl text-[#17211E] m-0">
                  Calculadora de Presupuesto
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="serviceType"
                    className="block font-tech text-[10px] uppercase tracking-[0.18em] text-[#B85334] mb-2"
                  >
                    Tipo de Servicio
                  </label>
                  <select
                    id="serviceType"
                    value={calc.serviceType}
                    onChange={handleServiceChange}
                    className="w-full rounded-xl bg-[#FBF9F5] border border-[#17211E]/15 px-4 py-3 text-sm text-[#17211E] focus:border-[#B85334] focus:outline-none"
                  >
                    {SERVICE_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="itemType"
                    className="block font-tech text-[10px] uppercase tracking-[0.18em] text-[#B85334] mb-2"
                  >
                    Tipo de Prenda
                  </label>
                  <select
                    id="itemType"
                    value={calc.itemType}
                    onChange={(e) => setCalc((p) => ({ ...p, itemType: e.target.value }))}
                    className="w-full rounded-xl bg-[#FBF9F5] border border-[#17211E]/15 px-4 py-3 text-sm text-[#17211E] focus:border-[#B85334] focus:outline-none"
                  >
                    {(ITEM_OPTIONS[calc.serviceType] || []).map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="complexity"
                    className="block font-tech text-[10px] uppercase tracking-[0.18em] text-[#B85334] mb-2"
                  >
                    Complejidad
                  </label>
                  <select
                    id="complexity"
                    value={calc.complexity}
                    onChange={(e) => setCalc((p) => ({ ...p, complexity: e.target.value }))}
                    className="w-full rounded-xl bg-[#FBF9F5] border border-[#17211E]/15 px-4 py-3 text-sm text-[#17211E] focus:border-[#B85334] focus:outline-none"
                  >
                    <option value="simple">Simple</option>
                    <option value="medium">Media</option>
                    <option value="complex">Compleja</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quantity"
                    className="block font-tech text-[10px] uppercase tracking-[0.18em] text-[#B85334] mb-2"
                  >
                    Cantidad
                  </label>
                  <input
                    id="quantity"
                    type="number"
                    min="1"
                    max="100"
                    value={calc.quantity}
                    onChange={(e) => setCalc((p) => ({ ...p, quantity: e.target.value }))}
                    className="w-full rounded-xl bg-[#FBF9F5] border border-[#17211E]/15 px-4 py-3 text-sm text-[#17211E] focus:border-[#B85334] focus:outline-none"
                  />
                </div>
              </div>

              <label className="mt-6 flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={calc.express}
                  onChange={(e) => setCalc((p) => ({ ...p, express: e.target.checked }))}
                  className="h-4 w-4 accent-[#B85334]"
                />
                <span className="text-sm text-[#394540]">
                  Servicio Express prioritario <span className="text-[#B85334] font-semibold">(+30%)</span>
                </span>
              </label>
            </SpotlightCard>

            <div className="lg:col-span-5 rounded-3xl bg-[#1E352F] text-[#FBF9F5] p-7 sm:p-9 flex flex-col justify-between shadow-[0_20px_50px_rgba(30,53,47,0.18)]">
              <div>
                <span className="font-tech text-[10px] uppercase tracking-[0.24em] text-[#E9C48B]">
                  Estimación en Vivo
                </span>
                <div className="font-editorial text-6xl sm:text-7xl text-[#E9C48B] mt-3 mb-3">
                  {estimatedPrice !== null ? `${estimatedPrice} €` : '—'}
                </div>
                <p className="text-xs sm:text-sm text-[#C8D4D0] leading-relaxed">
                  Precio orientativo según tu selección. Para un presupuesto exacto, trae la prenda al taller o escríbenos.
                </p>
              </div>

              <MagneticButton to="/contacto" variant="terracotta" size="lg" className="w-full mt-8">
                <span>Solicitar Presupuesto Exacto</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Price Lists */}
      <section className="py-20 bg-[#F3EFE6] border-y border-[#17211E]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="font-tech text-[11px] uppercase tracking-[0.24em] text-[#B85334]">
              Listado Orientativo
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#17211E] mt-2">
              Lista de <span className="italic text-[#B85334]">Precios</span>
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {SERVICE_CATEGORIES.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  className={`relative px-5 py-2.5 rounded-xl font-tech text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'text-[#FBF9F5]'
                      : 'text-[#58635E] bg-white border border-[#17211E]/10 hover:border-[#B85334]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="pricing-tab-pill"
                      className="absolute inset-0 rounded-xl bg-[#1E352F]"
                    />
                  )}
                  <span className="relative z-10">{cat.name}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-3xl bg-white border border-[#17211E]/10 overflow-hidden shadow-sm">
            <div className="divide-y divide-[#17211E]/8">
              {(PRICING_DATA[activeTab] || []).map((row, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-4 px-6 sm:px-8 py-4 hover:bg-[#FBF9F5] transition-colors"
                >
                  <span className="text-sm sm:text-base text-[#17211E]">{row.service}</span>
                  <span className="font-tech text-xs sm:text-sm font-semibold text-[#B85334] shrink-0">
                    {row.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Special Offers + Payment Methods */}
      <section className="py-20 bg-[#FBF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="font-tech text-[11px] uppercase tracking-[0.24em] text-[#B85334]">
              Promociones del Taller
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#17211E] mt-2">
              Ofertas <span className="italic text-[#B85334]">Especiales</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              {
                badge: '10% Descuento',
                title: 'Pack Familiar',
                desc: 'Trae 3 o más prendas de diferentes miembros de la familia para arreglos y recibe un 10% de descuento en el total.',
                link: '/contacto',
                cta: 'Solicitar',
              },
              {
                badge: '15% Descuento',
                title: 'Novias Especial',
                desc: 'Reserva la confección de tu vestido de novia con 6 meses de antelación y obtén un 15% de descuento en complementos.',
                link: '/contacto#cita',
                cta: 'Reservar Ahora',
                featured: true,
              },
              {
                badge: '2x1 Matrícula',
                title: 'Clases de Patronaje',
                desc: 'Al inscribirte en nuestras clases presenciales de patronaje, trae a un amigo/a y paga solo una matrícula.',
                link: '/clases',
                cta: 'Ver Clases',
              },
            ].map((offer) => (
              <SpotlightCard
                key={offer.title}
                variant={offer.featured ? 'pine' : 'light'}
                className="p-8 flex flex-col justify-between"
              >
                <div>
                  <span
                    className={`inline-block font-tech text-[10px] font-semibold uppercase tracking-[0.18em] px-3 py-1 rounded-full mb-5 ${
                      offer.featured
                        ? 'bg-[#B85334] text-white'
                        : 'bg-[#F7EAE4] text-[#963D22]'
                    }`}
                  >
                    {offer.badge}
                  </span>
                  <h3 className="font-editorial text-3xl mb-3">{offer.title}</h3>
                  <p
                    className={`text-sm leading-relaxed mb-8 ${
                      offer.featured ? 'text-[#C8D4D0]' : 'text-[#58635E]'
                    }`}
                  >
                    {offer.desc}
                  </p>
                </div>
                <MagneticButton
                  to={offer.link}
                  variant={offer.featured ? 'cream' : 'outline'}
                  size="sm"
                >
                  {offer.cta}
                </MagneticButton>
              </SpotlightCard>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-12 border-t border-[#17211E]/10">
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: CreditCard, title: 'Tarjeta', desc: 'Visa, Mastercard y Amex' },
                { icon: Banknote, title: 'Efectivo', desc: 'Pago directo en taller' },
                { icon: Landmark, title: 'Transferencia', desc: 'También disponible PayPal' },
              ].map((m) => (
                <div
                  key={m.title}
                  className="rounded-2xl bg-white border border-[#17211E]/10 p-5"
                >
                  <m.icon className="w-5 h-5 text-[#B85334] mb-3" />
                  <h4 className="font-editorial text-2xl text-[#17211E] mb-1">
                    {m.title}
                  </h4>
                  <p className="text-xs text-[#58635E] m-0">{m.desc}</p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-[#F3EFE6] border border-[#17211E]/10 p-6 sm:p-7">
              <h3 className="font-editorial text-2xl text-[#17211E] mb-4">
                Política de Pagos
              </h3>
              <ul className="space-y-2.5 text-sm text-[#394540] list-none p-0 m-0">
                {[
                  'Confecciones a medida: 50% de señal al inicio y 50% a la entrega.',
                  'Arreglos: pago completo a la recogida.',
                  'Vestidos de novia: 30% al inicio, 40% en primera prueba, 30% a la entrega.',
                  'Posibilidad de fraccionar pagos en proyectos de gran envergadura.',
                ].map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B85334] shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
