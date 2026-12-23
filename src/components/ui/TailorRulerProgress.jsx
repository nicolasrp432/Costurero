import React, { useEffect, useState } from 'react';

/**
 * Light-mode wooden/linen tailor's measuring-tape scroll indicator (000 — 150 CM).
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
      if (rafId === null) rafId = requestAnimationFrame(update);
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
      className="pointer-events-none fixed right-3.5 top-1/2 -translate-y-1/2 z-30 hidden 2xl:flex flex-col items-end gap-2.5 select-none"
    >
      <span className="font-tech text-[10px] font-medium tracking-[0.16em] text-[#B85334] bg-white/90 px-2 py-0.5 rounded-md border border-[#17211E]/12 shadow-sm backdrop-blur-sm">
        {String(centimeters).padStart(3, '0')} CM
      </span>

      <div className="relative h-44 w-6 flex flex-col justify-between items-end pr-1">
        <div className="absolute right-0 top-0 bottom-0 w-px bg-[#17211E]/15" />
        <div
          className="absolute right-0 top-0 w-[2px] bg-[#B85334]"
          style={{ height: `${progress * 100}%` }}
        />
        {Array.from({ length: 16 }).map((_, idx) => {
          const isMajor = idx % 5 === 0;
          const active = progress >= idx / 15;
          return (
            <div key={idx} className="flex items-center gap-1.5">
              {isMajor && (
                <span
                  className={`font-tech text-[9px] ${
                    active ? 'text-[#B85334] font-semibold' : 'text-[#85908B]'
                  }`}
                >
                  {String(idx * 10).padStart(2, '0')}
                </span>
              )}
              <span
                className={`block h-px ${isMajor ? 'w-3' : 'w-1.5'} ${
                  active ? 'bg-[#B85334]' : 'bg-[#17211E]/20'
                }`}
              />
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default TailorRulerProgress;
