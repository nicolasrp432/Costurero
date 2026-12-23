import React from 'react';
import { MARQUEE_ITEMS } from '../../data/atelierData';

const MarqueeRibbon = ({ items = MARQUEE_ITEMS }) => {
  const repeated = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-4 bg-[#1E352F] text-[#FBF9F5] border-y border-[#17211E]/12">
      <div className="animate-marquee-left items-center">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center shrink-0">
            <span className="font-editorial italic text-xl sm:text-2xl tracking-wide px-6 sm:px-8">
              {label}
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-[#E9C48B]"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarqueeRibbon;
