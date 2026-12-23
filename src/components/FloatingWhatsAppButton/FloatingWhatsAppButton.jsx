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
      className="group fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 flex items-center gap-2.5 rounded-full bg-[#161411]/92 border border-[#C8A252]/40 px-4 py-3 text-[#F4EFE6] shadow-[0_14px_34px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-300 hover:border-[#E2C686] hover:-translate-y-0.5"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
      </span>
      <i className="fab fa-whatsapp text-xl text-[#E2C686] transition-transform duration-300 group-hover:scale-110" />
      <span className="hidden sm:inline font-tech text-[10px] uppercase tracking-[0.2em] text-[#F4EFE6]">
        WhatsApp
      </span>
    </button>
  );
};

export default FloatingWhatsAppButton;
