import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  MessageCircle,
  ChevronDown,
  Play,
  Home,
  Scissors,
  Tag,
  Calendar,
  ArrowUpRight,
  Clock,
  MapPin,
  X,
} from 'lucide-react';
import { ATELIER_INFO, SERVICES_DATA } from '../../data/atelierData';

const PRIMARY_LINKS = [
  { to: '/', label: 'Inicio' },
  { to: '/servicios', label: 'Servicios', hasMegaMenu: true },
  { to: '/proceso', label: 'Proceso' },
  { to: '/galeria', label: 'Galería' },
  { to: '/precios', label: 'Precios' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/clases', label: 'Clases' },
];

const MOBILE_DOCK = [
  { to: '/', label: 'Inicio', icon: Home },
  { to: '/servicios', label: 'Servicios', icon: Scissors },
  { to: '/clases', label: 'Clases', icon: Play },
  { to: '/precios', label: 'Precios', icon: Tag },
  { to: '/contacto', label: 'Cita', icon: Calendar },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setMegaOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  const whatsappHref = `https://wa.me/${ATELIER_INFO.whatsappNumber}?text=${encodeURIComponent(
    ATELIER_INFO.whatsappMessage
  )}`;

  return (
    <>
      <header
        onMouseLeave={() => setMegaOpen(false)}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FBF9F5]/94 backdrop-blur-xl border-b border-[#17211E]/10 shadow-[0_8px_30px_rgba(23,33,30,0.06)]'
            : 'bg-[#FBF9F5]/90 backdrop-blur-md border-b border-[#17211E]/8'
        }`}
      >
        {/* Top Utility Strip (Desktop only, collapses smoothly on scroll) */}
        <div
          className={`hidden lg:block overflow-hidden transition-all duration-300 border-b border-[#17211E]/8 bg-[#F3EFE6] ${
            scrolled ? 'max-h-0 opacity-0 border-b-0' : 'max-h-10 opacity-100'
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 h-9 flex items-center justify-between text-[11px] text-[#58635E]">
            <div className="flex items-center gap-5">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                <span className="font-medium text-[#17211E]">Taller Abierto</span>
                <span>· {ATELIER_INFO.scheduleWeek}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#B85334]" />
                <span>{ATELIER_INFO.shortLocation}</span>
              </span>
            </div>

            <div className="flex items-center gap-5">
              <Link
                to="/calendario"
                className="hover:text-[#B85334] transition-colors inline-flex items-center gap-1.5"
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Festivos</span>
              </Link>
              <a
                href={`tel:${ATELIER_INFO.phonePrimary.replace(/\s+/g, '')}`}
                className="font-tech font-medium text-[#17211E] hover:text-[#B85334] transition-colors"
              >
                {ATELIER_INFO.phonePrimary}
              </a>
            </div>
          </div>
        </div>

        {/* Main Architectural Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 sm:h-[74px] flex items-center justify-between gap-4">
            {/* Brand Identity */}
            <Link
              to="/"
              onClick={closeMenu}
              className="group flex items-center gap-3 no-underline text-[#17211E]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E352F] text-[#FBF9F5] shadow-sm transition-transform duration-300 group-hover:-rotate-6">
                <Scissors className="w-4 h-4 text-[#E9C48B]" />
              </div>
              <div className="flex flex-col">
                <span className="font-editorial text-2xl sm:text-[26px] leading-none text-[#17211E]">
                  El Costurero
                </span>
                <span className="font-tech text-[9px] uppercase tracking-[0.22em] text-[#B85334] mt-0.5">
                  Arreglos &amp; Confección
                </span>
              </div>
            </Link>

            {/* Desktop Navigation with Stitch Underline & Services Mega-Menu */}
            <nav aria-label="Navegación principal" className="hidden lg:flex items-center">
              <ul className="flex items-center gap-1 list-none m-0 p-0">
                {PRIMARY_LINKS.map((item) => (
                  <li
                    key={item.to}
                    onMouseEnter={() => setMegaOpen(Boolean(item.hasMegaMenu))}
                    className="relative"
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `relative inline-flex items-center gap-1 px-3.5 py-2.5 text-[13px] font-medium transition-colors ${
                          isActive
                            ? 'text-[#B85334]'
                            : 'text-[#394540] hover:text-[#17211E]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{item.label}</span>
                          {item.hasMegaMenu && (
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                megaOpen ? 'rotate-180 text-[#B85334]' : ''
                              }`}
                            />
                          )}
                          {isActive && (
                            <motion.span
                              layoutId="stitch-underline"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-[#B85334]"
                            />
                          )}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Desktop Right Utility CTAs */}
            <div className="hidden lg:flex items-center gap-2.5">
              <Link
                to="/clases"
                className="inline-flex items-center gap-2 rounded-xl border border-[#B85334]/25 bg-[#F7EAE4] px-3.5 py-2 text-xs font-semibold text-[#963D22] hover:bg-[#B85334] hover:text-white transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Vídeos</span>
              </Link>
              <NavLink
                to="/contacto"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#1E352F] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FBF9F5] hover:bg-[#17211E] transition-all shadow-sm"
              >
                <span>Contacto</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </NavLink>
            </div>

            {/* Mobile Right Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href={`tel:${ATELIER_INFO.phonePrimary.replace(/\s+/g, '')}`}
                aria-label="Llamar al taller"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#17211E]/12 bg-white text-[#1E352F]"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                type="button"
                aria-label="Toggle menu"
                aria-expanded={isOpen}
                onClick={toggleMenu}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E352F] text-[#FBF9F5]"
              >
                <div
                  className={`hamburger flex flex-col justify-center items-center gap-1.5 w-5 h-5 ${
                    isOpen ? 'active' : ''
                  }`}
                >
                  <span
                    className={`block h-[1.5px] w-4 bg-white transition-all duration-300 ${
                      isOpen ? 'translate-y-[3.75px] rotate-45' : ''
                    }`}
                  />
                  <span
                    className={`block h-[1.5px] w-4 bg-[#E9C48B] transition-all duration-300 ${
                      isOpen ? '-translate-y-[3.75px] -rotate-45 bg-white' : ''
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Interactive Services Mega-Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="hidden lg:block absolute left-0 right-0 top-full bg-[#FBF9F5] border-b border-[#17211E]/12 shadow-[0_24px_60px_rgba(23,33,30,0.10)]"
            >
              <div className="max-w-7xl mx-auto px-8 py-7">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-tech text-[10px] uppercase tracking-[0.24em] text-[#B85334]">
                    Especialidades de Arreglos y Confección
                  </span>
                  <Link
                    to="/servicios"
                    onClick={() => setMegaOpen(false)}
                    className="text-xs font-semibold text-[#1E352F] hover:text-[#B85334] inline-flex items-center gap-1"
                  >
                    Ver catálogo completo <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-4 gap-3">
                  {SERVICES_DATA.map((service) => (
                    <Link
                      key={service.id}
                      to={`/servicios#${service.id}`}
                      onClick={() => setMegaOpen(false)}
                      className="group flex items-start gap-3 p-3 rounded-xl bg-white border border-[#17211E]/8 hover:border-[#B85334]/45 hover:shadow-sm transition-all"
                    >
                      <span className="font-tech text-[10px] text-[#B85334] bg-[#F7EAE4] px-2 py-1 rounded-md shrink-0">
                        {service.index}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#17211E] group-hover:text-[#B85334] transition-colors m-0 truncate">
                          {service.title}
                        </p>
                        <p className="text-[11px] text-[#58635E] m-0 mt-0.5">
                          {service.turnaround} · {service.priceFrom}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Sunlit Slide-Over Mobile Sheet Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 z-50 lg:hidden bg-[#17211E]/35 backdrop-blur-sm"
            />
            <motion.aside
              aria-label="Menú móvil"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 34 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[86%] max-w-sm lg:hidden bg-[#FBF9F5] border-l border-[#17211E]/10 shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#17211E]/10">
                  <div>
                    <span className="font-editorial text-2xl text-[#17211E] block leading-none">
                      El Costurero
                    </span>
                    <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#B85334]">
                      {ATELIER_INFO.shortLocation}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={closeMenu}
                    aria-label="Cerrar menú"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#17211E]/12 bg-white text-[#17211E]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <ul className="mt-5 space-y-1.5 list-none p-0 m-0">
                  {[
                    ...PRIMARY_LINKS,
                    { to: '/calendario', label: 'Calendario' },
                    { to: '/contacto', label: 'Contacto' },
                  ].map((item, idx) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        onClick={closeMenu}
                        className={({ isActive }) =>
                          `flex items-center justify-between px-4 py-3 rounded-xl transition-colors ${
                            isActive
                              ? 'bg-[#1E352F] text-[#FBF9F5]'
                              : 'text-[#17211E] hover:bg-[#F3EFE6]'
                          }`
                        }
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-tech text-[10px] opacity-65">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="font-medium text-base">{item.label}</span>
                        </span>
                        <ArrowUpRight className="w-4 h-4 opacity-60" />
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-[#17211E]/10 space-y-3">
                <p className="text-xs text-[#58635E] m-0">
                  {ATELIER_INFO.address}
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${ATELIER_INFO.phonePrimary.replace(/\s+/g, '')}`}
                    className="flex items-center justify-center gap-2 rounded-xl border border-[#17211E]/15 bg-white py-3 text-xs font-semibold text-[#17211E]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#B85334]" />
                    Llamar
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#B85334] py-3 text-xs font-semibold text-white"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Native-Style Bottom Quick Dock */}
      <nav
        aria-label="Accesos rápidos móvil"
        className="fixed bottom-3 left-3 right-3 z-40 lg:hidden rounded-2xl bg-[#FBF9F5]/95 backdrop-blur-xl border border-[#17211E]/12 shadow-[0_12px_32px_rgba(23,33,30,0.14)] px-2 py-1.5"
      >
        <div className="grid grid-cols-5 gap-1">
          {MOBILE_DOCK.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-medium transition-colors ${
                  isActive
                    ? 'bg-[#1E352F] text-[#FBF9F5]'
                    : 'text-[#58635E] hover:text-[#17211E]'
                }`
              }
            >
              <tab.icon className="w-4 h-4 mb-0.5" />
              <span>{tab.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
