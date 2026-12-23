import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

/**
 * Interactive Before/After Garment Craft Comparison Slider:
 * Drag horizontally to compare pattern chalk & pinning stage vs. finished sewn piece.
 */
const BeforeAfterAlteration = () => {
  const [sliderPos, setSliderPos] = useState(52);

  return (
    <div className="relative w-full rounded-3xl bg-white p-3 border border-[#17211E]/12 shadow-[0_20px_55px_rgba(23,33,30,0.08)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl select-none bg-[#E8E1D3]">
        {/* Right / Finished Image */}
        <img
          src="/images/story/scene_06_masterpiece.jpg"
          alt="Prenda terminada y ajustada a medida"
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        {/* Left / Pattern & Chalk Marking Image clipped by sliderPos */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <img
            src="/images/story/scene_01_chalk.jpg"
            alt="Trazado inicial con tiza y regla en taller"
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-[#17211E]/80 backdrop-blur-md px-3 py-1 font-tech text-[10px] uppercase tracking-[0.18em] text-[#FBF9F5]">
          Antes · Tiza y Patronaje
        </span>
        <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-white/92 backdrop-blur-md px-3 py-1 font-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-[#17211E]">
          Después · Acabado Final
        </span>

        {/* Divider Line & Draggable Stitch Knob */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.4)]"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-[#B85334] text-white border-2 border-white shadow-lg">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>

        {/* Accessible Full-Area Range Input Overlay */}
        <input
          type="range"
          min={8}
          max={92}
          value={sliderPos}
          onChange={(e) => setSliderPos(Number(e.target.value))}
          aria-label="Comparar antes y después del trabajo en taller"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
        />
      </div>

      <div className="flex items-center justify-between px-2 pt-3 pb-1 text-xs text-[#58635E]">
        <span>Desliza el control para ver la transformación del tejido</span>
        <span className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#B85334]">
          Oficio 100% artesanal
        </span>
      </div>
    </div>
  );
};

export default BeforeAfterAlteration;
