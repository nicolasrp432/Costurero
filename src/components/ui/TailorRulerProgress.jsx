import React, { useEffect, useState } from 'react';

/**
 * Differentiation Anchor: A bespoke tailor's vertical measuring-tape
 * that tracks live page scroll progress in centimeters (00 — 150 cm).
 */
const TailorRulerProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = null;
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setProgress(pct);
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const centimeters = Math.round(progress * 150);

  return (
    <aside
      aria-hidden="true"
      className="pointer-events-none fixed right-4 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-end gap-3 select-none"
    >
      <span className="font-tech text-[10px] tracking-[0.2em] text-[#C8A252]/90 bg-[#0E0D0B]/70 px-2 py-0.5 rounded border border-[#C8A252]/25 backdrop-blur-sm">
        {String(centimeters).padStart(3, '0')} CM
      </span>

      <div className="relative h-48 w-6 flex flex-col justify-between items-end pr-1">
        {/* Track spine */}
        <div className="absolute right-0 top-0 bottom-0 w-px bg-[#C8A252]/20" />
        {/* Live brass thread */}
        <div
          className="absolute right-0 top-0 w-[2px] bg-gradient-to-b from-[#E2C686] to-[#C8A252] shadow-[0_0_8px_rgba(200,162,82,0.7)]"
          style={{ height: `${progress * 100}%` }}
        />

        {/* Ruler ticks */}
        {Array.from({ length: 16 }).map((_, idx) => {
          const isMajor = idx % 5 === 0;
          const tickPct = idx / 15;
          const active = progress >= tickPct;
          return (
            <div key={idx} className="flex items-center gap-1.5">
              {isMajor && (
                <span
                  className={`font-tech text-[9px] transition-colors duration-300 ${
                    active ? 'text-[#E2C686]' : 'text-[#A39A8B]/45'
                  }`}
                >
                  {String(idx * 10).padStart(2, '0')}
                </span>
              )}
              <span
                className={`block h-px transition-colors duration-300 ${
                  isMajor ? 'w-3' : 'w-1.5'
                } ${active ? 'bg-[#C8A252]' : 'bg-[#C8A252]/25'}`}
              />
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default TailorRulerProgress;
