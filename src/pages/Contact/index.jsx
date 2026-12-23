import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Calendar,
  Search,
  MessageSquare,
  GraduationCap,
} from 'lucide-react';
import PageHero from '../../components/ui/PageHero';
import SpotlightCard from '../../components/ui/SpotlightCard';
import ContactForm from '../../components/ContactForm/ContactForm';
import GoogleMap from '../../components/GoogleMap/GoogleMap';
import { ATELIER_INFO } from '../../data/atelierData';

const TABS = [
  { id: 'general', label: 'Contacto General', icon: MessageSquare },
  { id: 'appointment', label: 'Solicitar Cita', icon: Calendar },
  { id: 'tracking', label: 'Seguimiento', icon: Search },
  { id: 'clases', label: 'Clases', icon: GraduationCap },
];

const Contact = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('general');

  useEffect(() => {
    if (location.hash) {
      const hash = location.hash.substring(1);
      if (['cita', 'tracking', 'clases'].includes(hash)) {
        setActiveTab(hash === 'cita' ? 'appointment' : hash);
      }
      setTimeout(() => {
        document
          .getElementById('contact-tabs')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }
  }, [location.hash]);

  return (
    <div className="bg-[#FBF9F5] text-[#17211E]">
      <PageHero
        kicker="Hablemos de tu Prenda"
        title="Contacto &"
        accent="Citas"
        subtitle="Escríbenos para pedir presupuesto, reservar prueba en nuestro taller de Basauri o consultar el estado de tu arreglo."
        backgroundImage="/images/story/scene_06_masterpiece.jpg"
      />

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: MapPin,
              title: 'Dirección',
              line1: ATELIER_INFO.address,
              cta: 'Ver en Google Maps',
              href: ATELIER_INFO.googleMapsUrl,
              external: true,
            },
            {
              icon: Phone,
              title: 'Teléfono',
              line1: `${ATELIER_INFO.phonePrimary} · ${ATELIER_INFO.phoneMobile}`,
              cta: 'Llamar ahora',
              href: `tel:${ATELIER_INFO.phonePrimary.replace(/\s+/g, '')}`,
            },
            {
              icon: Mail,
              title: 'Email',
              line1: `${ATELIER_INFO.email} · ${ATELIER_INFO.appointmentsEmail}`,
              cta: 'Enviar email',
              href: `mailto:${ATELIER_INFO.email}`,
            },
            {
              icon: Clock,
              title: 'Horario',
              line1: `${ATELIER_INFO.scheduleWeek} · ${ATELIER_INFO.scheduleSat}`,
              cta: 'Reservar cita',
              onClick: () => {
                setActiveTab('appointment');
                document
                  .getElementById('contact-tabs')
                  ?.scrollIntoView({ behavior: 'smooth' });
              },
            },
          ].map((card) => (
            <SpotlightCard key={card.title} className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7EAE4] text-[#B85334] mb-4">
                  <card.icon className="w-4 h-4" />
                </div>
                <h3 className="font-editorial text-2xl text-[#17211E] mb-2">
                  {card.title}
                </h3>
                <p className="text-xs text-[#58635E] leading-relaxed mb-4">{card.line1}</p>
              </div>
              {card.onClick ? (
                <button
                  type="button"
                  onClick={card.onClick}
                  className="text-left font-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B85334] hover:underline"
                >
                  {card.cta} →
                </button>
              ) : (
                <a
                  href={card.href}
                  target={card.external ? '_blank' : undefined}
                  rel={card.external ? 'noopener noreferrer' : undefined}
                  className="font-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B85334] hover:underline"
                >
                  {card.cta} →
                </a>
              )}
            </SpotlightCard>
          ))}
        </div>
      </section>

      <section id="contact-tabs" className="py-12 sm:py-20 bg-[#F3EFE6] border-y border-[#17211E]/10 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="font-tech text-[11px] uppercase tracking-[0.24em] text-[#B85334]">
              Atención Directa
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#17211E] mt-2">
              Envíanos un <span className="italic text-[#B85334]">mensaje</span>
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-tech text-[11px] uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? 'text-[#FBF9F5] font-semibold'
                      : 'text-[#58635E] bg-white border border-[#17211E]/10 hover:border-[#B85334]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="contact-tab-pill"
                      className="absolute inset-0 rounded-xl bg-[#1E352F]"
                    />
                  )}
                  <tab.icon className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-3xl bg-white border border-[#17211E]/10 p-7 sm:p-10 shadow-sm">
            <ContactForm type={activeTab === 'clases' ? 'general' : activeTab} />
          </div>
        </div>
      </section>

      <GoogleMap />
    </div>
  );
};

export default Contact;
