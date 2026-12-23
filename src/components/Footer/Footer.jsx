import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowUpRight, Scissors } from 'lucide-react';
import { ATELIER_INFO, SERVICES_DATA } from '../../data/atelierData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#F3EFE6] text-[#17211E] pb-24 lg:pb-10">
      <div className="stitch-line" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-20 pb-8">
        {/* Top Light Editorial Masthead */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#17211E]/12">
          <div>
            <div className="inline-flex items-center gap-2.5 text-[#B85334] font-tech text-[11px] uppercase tracking-[0.24em] mb-3">
              <Scissors className="w-3.5 h-3.5" />
              <span>Taller Artesanal · {ATELIER_INFO.shortLocation}</span>
            </div>
            <h2 className="font-editorial text-5xl sm:text-7xl font-normal text-[#17211E] leading-none m-0">
              El Costurero
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contacto#cita"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1E352F] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FBF9F5] hover:bg-[#17211E] transition-colors"
            >
              <span>Concertar Cita</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/clases"
              className="inline-flex items-center gap-2 rounded-xl border border-[#17211E]/18 bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#17211E] hover:border-[#B85334] hover:text-[#B85334] transition-colors"
            >
              <span>Clases en Vídeo</span>
            </Link>
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 py-12">
          <div className="lg:col-span-4 space-y-5">
            <p className="text-sm text-[#58635E] leading-relaxed max-w-sm">
              Taller de costura, arreglos de precisión y confección a medida dirigido por{' '}
              <strong className="text-[#17211E] font-semibold">{ATELIER_INFO.owner}</strong>.
              Más de 15 años dando nueva vida a cada prenda en Basauri.
            </p>
            <div className="flex items-center gap-2.5">
              {[
                { label: 'Instagram', icon: 'fa-instagram', href: ATELIER_INFO.socials.instagram },
                { label: 'Facebook', icon: 'fa-facebook-f', href: ATELIER_INFO.socials.facebook },
                { label: 'Pinterest', icon: 'fa-pinterest-p', href: ATELIER_INFO.socials.pinterest },
                { label: 'YouTube', icon: 'fa-youtube', href: ATELIER_INFO.socials.youtube },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#17211E]/12 bg-white text-[#17211E] hover:border-[#B85334] hover:text-[#B85334] transition-colors"
                >
                  <i className={`fab ${social.icon} text-sm`} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#B85334] mb-4">
              Navegación
            </h3>
            <ul className="space-y-2.5 text-sm text-[#58635E] list-none p-0 m-0">
              {[
                { to: '/', label: 'Inicio' },
                { to: '/servicios', label: 'Servicios' },
                { to: '/proceso', label: 'Proceso' },
                { to: '/galeria', label: 'Galería' },
                { to: '/precios', label: 'Precios' },
                { to: '/nosotros', label: 'Nosotros' },
                { to: '/clases', label: 'Clases' },
                { to: '/calendario', label: 'Calendario' },
                { to: '/contacto', label: 'Contacto' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-[#B85334] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#B85334] mb-4">
              Especialidades
            </h3>
            <ul className="space-y-2.5 text-sm text-[#58635E] list-none p-0 m-0">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/servicios#${service.id}`}
                    className="hover:text-[#B85334] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#B85334] mb-4">
              Contacto Directo
            </h3>
            <ul className="space-y-3.5 text-sm text-[#58635E] list-none p-0 m-0">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B85334] shrink-0 mt-1" />
                <span>{ATELIER_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#B85334] shrink-0" />
                <a
                  href={`tel:${ATELIER_INFO.phonePrimary.replace(/\s+/g, '')}`}
                  className="hover:text-[#17211E] font-medium"
                >
                  {ATELIER_INFO.phonePrimary}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#B85334] shrink-0" />
                <a href={`mailto:${ATELIER_INFO.email}`} className="hover:text-[#17211E]">
                  {ATELIER_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#B85334] shrink-0 mt-1" />
                <span>
                  {ATELIER_INFO.scheduleWeek}
                  <br />
                  {ATELIER_INFO.scheduleSat}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[#17211E]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6F7B76]">
          <p className="m-0">
            &copy; {currentYear} {ATELIER_INFO.brand}. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/contacto" className="hover:text-[#B85334]">
              Política de Privacidad
            </Link>
            <Link to="/contacto" className="hover:text-[#B85334]">
              Términos y Condiciones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
