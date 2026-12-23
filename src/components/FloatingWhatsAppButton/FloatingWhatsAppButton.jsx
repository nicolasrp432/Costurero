import React from 'react';
import { ATELIER_INFO } from '../../data/atelierData';

const FloatingWhatsAppButton = () => {
  const handleClick = () => {
    const url = `https://wa.me/${ATELIER_INFO.whatsappNumber}?text=${encodeURIComponent(
      ATELIER_INFO.whatsappMessage
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="WhatsApp"
      className="group fixed bottom-20 lg:bottom-7 right-4 sm:right-7 z-40 flex items-center gap-2.5 rounded-full bg-[#1E352F] text-[#FBF9F5] border border-[#17211E]/15 px-4 py-3 shadow-[0_12px_30px_rgba(23,33,30,0.22)] transition-all duration-300 hover:bg-[#B85334] hover:-translate-y-0.5"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
      </span>
      <i className="fab fa-whatsapp text-xl text-white transition-transform duration-300 group-hover:scale-110" />
      <span className="hidden sm:inline font-tech text-[10px] uppercase tracking-[0.18em]">
        WhatsApp
      </span>
    </button>
  );
};

export default FloatingWhatsAppButton;
