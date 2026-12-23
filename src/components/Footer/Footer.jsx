import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';
import { ATELIER_INFO, SERVICES_DATA } from '../../data/atelierData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0B0A08] text-[#F4EFE6] overflow-hidden">
      <div className="stitch-divider-dark" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-12">
        {/* Top Editorial Masthead */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 border-b border-[#C8A252]/15">
          <div>
            <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#C8A252]">
              Atelier de Costura Artesanal · {ATELIER_INFO.shortLocation}
            </span>
            <h2 className="font-editorial text-5xl sm:text-7xl font-normal text-[#F4EFE6] mt-3 leading-none">
              El Costurero
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contacto#cita"
              className="inline-flex items-center gap-2 rounded-full bg-[#C8A252] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0E0D0B] hover:bg-[#E2C686] transition-colors"
            >
              <span>Concertar Cita</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/clases"
              className="inline-flex items-center gap-2 rounded-full border border-[#C8A252]/35 px-6 py-3 text-xs uppercase tracking-[0.16em] text-[#F4EFE6] hover:border-[#E2C686] hover:text-[#E2C686] transition-colors"
            >
              <span>Academia en Vídeo</span>
            </Link>
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 py-14">
          {/* About */}
          <div className="lg:col-span-4 space-y-5">
            <p className="text-sm text-[#A39A8B] leading-relaxed max-w-sm">
              Taller de costura y confección profesional dirigido por{' '}
              <span className="text-[#F4EFE6]">{ATELIER_INFO.owner}</span>. Más de 15 años
              transformando tejidos nobles en piezas únicas hechas a tu medida exacta.
            </p>
            <div className="flex items-center gap-3">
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
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A252]/25 bg-[#161411] text-[#C9C1B4] hover:border-[#C8A252] hover:text-[#E2C686] transition-colors"
                >
                  <i className={`fab ${social.icon} text-sm`} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-tech text-[11px] uppercase tracking-[0.22em] text-[#C8A252] mb-5">
              Atelier
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A39A8B] list-none p-0 m-0">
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
                    className="hover:text-[#E2C686] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-tech text-[11px] uppercase tracking-[0.22em] text-[#C8A252] mb-5">
              Especialidades
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A39A8B] list-none p-0 m-0">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/servicios#${service.id}`}
                    className="hover:text-[#E2C686] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-tech text-[11px] uppercase tracking-[0.22em] text-[#C8A252] mb-5">
              Visítanos
            </h3>
            <ul className="space-y-4 text-sm text-[#A39A8B] list-none p-0 m-0">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C8A252] shrink-0 mt-1" />
                <span>{ATELIER_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C8A252] shrink-0" />
                <a
                  href={`tel:${ATELIER_INFO.phonePrimary.replace(/\s+/g, '')}`}
                  className="hover:text-[#E2C686] transition-colors"
                >
                  {ATELIER_INFO.phonePrimary}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C8A252] shrink-0" />
                <a
                  href={`mailto:${ATELIER_INFO.email}`}
                  className="hover:text-[#E2C686] transition-colors"
                >
                  {ATELIER_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C8A252] shrink-0 mt-1" />
                <span>
                  {ATELIER_INFO.scheduleWeek}
                  <br />
                  {ATELIER_INFO.scheduleSat}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#C8A252]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7D7568]">
          <p className="m-0">
            &copy; {currentYear} {ATELIER_INFO.brand}. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/contacto" className="hover:text-[#C8A252] transition-colors">
              Política de Privacidad
            </Link>
            <Link to="/contacto" className="hover:text-[#C8A252] transition-colors">
              Términos y Condiciones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
