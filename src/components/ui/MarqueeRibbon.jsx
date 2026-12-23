import React from 'react';
import { MARQUEE_ITEMS } from '../../data/atelierData';

const MarqueeRibbon = ({ items = MARQUEE_ITEMS, dark = true }) => {
  const repeated = [...items, ...items];

  return (
    <div
      className={`relative overflow-hidden py-5 border-y ${
        dark
          ? 'bg-[#12100D] border-[#C8A252]/20 text-[#E2C686]'
          : 'bg-[#EBE3D5] border-[#171411]/12 text-[#171411]'
      }`}
    >
      <div className="animate-atelier-marquee items-center">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center shrink-0">
            <span className="font-editorial italic text-xl sm:text-2xl tracking-wide px-6 sm:px-9">
              {label}
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rotate-45 bg-[#C8A252]/80"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarqueeRibbon;
