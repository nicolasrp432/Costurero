import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { ATELIER_INFO } from '../../data/atelierData';

const NAV_LINKS = [
  { to: '/', label: 'Inicio', index: '01' },
  { to: '/servicios', label: 'Servicios', index: '02' },
  { to: '/proceso', label: 'Proceso', index: '03' },
  { to: '/galeria', label: 'Galería', index: '04' },
  { to: '/precios', label: 'Precios', index: '05' },
  { to: '/nosotros', label: 'Nosotros', index: '06' },
  { to: '/clases', label: 'Clases', index: '07' },
];

const MOBILE_EXTRA_LINKS = [
  { to: '/calendario', label: 'Calendario', index: '08' },
  { to: '/contacto', label: 'Contacto', index: '09' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5 sm:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`relative flex items-center justify-between rounded-full px-4 sm:px-6 transition-all duration-500 ${
              scrolled
                ? 'py-2.5 bg-[#0E0D0B]/88 border border-[#C8A252]/28 shadow-[0_16px_44px_rgba(0,0,0,0.55)] backdrop-blur-xl'
                : 'py-3 bg-[#0E0D0B]/62 border border-[#C8A252]/18 backdrop-blur-md'
            }`}
          >
            {/* Brand Wordmark + Custom Needle Emblem */}
            <Link
              to="/"
              onClick={closeMenu}
              className="group flex items-center gap-3 text-[#F4EFE6] no-underline"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C8A252]/40 bg-[#C8A252]/10 text-[#E2C686] transition-transform duration-500 group-hover:rotate-12">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M19 5L5 19" strokeLinecap="round" />
                  <ellipse cx="17.5" cy="6.5" rx="1.2" ry="2.2" transform="rotate(45 17.5 6.5)" />
                  <path
                    d="M17 7C12 10 14 17 8 18C5 18.5 3.5 16.5 4 14"
                    strokeLinecap="round"
                    strokeDasharray="2 2.5"
                  />
                </svg>
              </span>
              <span className="font-editorial text-xl sm:text-2xl tracking-wide font-medium text-[#F4EFE6]">
                El Costurero
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-1">
              <ul className="flex items-center gap-1 list-none m-0 p-0">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `relative px-3.5 py-2 rounded-full text-xs uppercase tracking-[0.14em] transition-colors duration-300 ${
                          isActive
                            ? 'text-[#E2C686] font-medium'
                            : 'text-[#C9C1B4] hover:text-[#F4EFE6]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <motion.span
                              layoutId="atelier-nav-pill"
                              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                              className="absolute inset-0 rounded-full bg-[#C8A252]/14 border border-[#C8A252]/35"
                            />
                          )}
                          <span className="relative z-10">{item.label}</span>
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Desktop Right CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <NavLink
                to="/contacto"
                className="group inline-flex items-center gap-2 rounded-full bg-[#C8A252] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#0E0D0B] transition-all duration-300 hover:bg-[#E2C686] shadow-[0_6px_22px_rgba(200,162,82,0.28)]"
              >
                <span>Contacto</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </NavLink>
            </div>

            {/* Mobile Toggle Button */}
            <div className="flex lg:hidden items-center gap-2.5">
              <Link
                to="/clases"
                onClick={closeMenu}
                className="px-3 py-1.5 rounded-full border border-[#C8A252]/35 bg-[#C8A252]/10 font-tech text-[10px] uppercase tracking-[0.18em] text-[#E2C686]"
              >
                Clases
              </Link>
              <button
                type="button"
                aria-label="Toggle menu"
                aria-expanded={isOpen}
                onClick={toggleMenu}
                className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A252]/30 bg-[#161411]/90 text-[#F4EFE6] transition-colors hover:border-[#C8A252]"
              >
                <div className={`hamburger flex flex-col justify-center items-center gap-1.5 w-5 h-5 ${isOpen ? 'active' : ''}`}>
                  <span
                    className={`block h-[1.5px] w-5 bg-[#F4EFE6] transition-all duration-300 ${
                      isOpen ? 'translate-y-[3.75px] rotate-45 bg-[#E2C686]' : ''
                    }`}
                  />
                  <span
                    className={`block h-[1.5px] w-3.5 self-end bg-[#C8A252] transition-all duration-300 ${
                      isOpen ? 'w-5 -translate-y-[3.75px] -rotate-45 bg-[#E2C686]' : ''
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            aria-label="Menú móvil"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 lg:hidden bg-[#0E0D0B]/98 backdrop-blur-2xl flex flex-col justify-between pt-24 pb-8 px-6 overflow-y-auto"
          >
            {/* Subtle radial gold ambience */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(200,162,82,0.14),transparent_55%)]"
            />

            <div className="relative z-10 mt-2">
              <p className="font-tech text-[10px] uppercase tracking-[0.28em] text-[#C8A252]/80 mb-4">
                Navegación del Atelier
              </p>
              <ul className="list-none m-0 p-0 divide-y divide-[#C8A252]/15">
                {[...NAV_LINKS, ...MOBILE_EXTRA_LINKS].map((item, idx) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ delay: 0.04 * idx, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `flex items-baseline justify-between py-3.5 transition-colors ${
                          isActive ? 'text-[#E2C686]' : 'text-[#F4EFE6] hover:text-[#E2C686]'
                        }`
                      }
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-tech text-[11px] text-[#C8A252]/75">
                          {item.index}
                        </span>
                        <span className="font-editorial text-3xl sm:text-4xl font-normal tracking-wide">
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#C8A252]/60" />
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Mobile Thumb-Zone Quick Action Bar */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.35 }}
              className="relative z-10 mt-8 pt-6 border-t border-[#C8A252]/20"
            >
              <p className="text-xs text-[#A39A8B] mb-4">
                {ATELIER_INFO.address}
              </p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${ATELIER_INFO.phonePrimary.replace(/\s+/g, '')}`}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#C8A252]/40 bg-[#161411] py-3 text-xs uppercase tracking-[0.16em] text-[#F4EFE6]"
                >
                  <Phone className="w-4 h-4 text-[#C8A252]" />
                  <span>Llamar</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#C8A252] py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0E0D0B]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
