import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown } from 'lucide-react';
import ScrollFrameCanvas from '../ui/ScrollFrameCanvas';
import MagneticButton from '../ui/MagneticButton';
import { HERO_CHAPTERS, ATELIER_INFO } from '../../data/atelierData';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef(null);
  const progressRef = useRef(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=220%',
        pin: true,
        scrub: 0.55,
        anticipatePin: 1,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          const pct = Math.round(self.progress * 100);
          setScrollPct(pct);

          const nextChapter = Math.min(
            HERO_CHAPTERS.length - 1,
            Math.floor(self.progress * HERO_CHAPTERS.length)
          );
          setActiveChapter((prev) => (prev !== nextChapter ? nextChapter : prev));
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const chapter = HERO_CHAPTERS[activeChapter] || HERO_CHAPTERS[0];

  return (
    <section
      ref={sectionRef}
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-[#0E0D0B] text-[#F4EFE6]"
    >
      {/* Scroll-Scrubbed Canvas of Real Sewing Machine Needle Video (96 WebP Frames) */}
      <div className="absolute inset-0">
        <ScrollFrameCanvas
          framePathPrefix="/frames/hero"
          frameCount={96}
          progressRef={progressRef}
          fallbackSrc="/frames/hero/frame_0001.webp"
          className="scale-[1.03]"
        />

        {/* Editorial Contrast Vignettes (Left dark stage + warm golden rim glow) */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E0D0B]/95 via-[#0E0D0B]/68 to-[#0E0D0B]/22" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0D0B] via-transparent to-[#0E0D0B]/65" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_52%,rgba(200,162,82,0.16),transparent_52%)]" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-5 sm:px-8 flex flex-col justify-between pt-28 pb-8 sm:pt-32 sm:pb-10">
        {/* Top subtle telemetry badge */}
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-[#C8A252]" />
            <span className="font-tech text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#E2C686]">
              {chapter.kicker}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-2 rounded-full border border-[#C8A252]/25 bg-[#0E0D0B]/60 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8A252]" />
            <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#C9C1B4]">
              Escena {chapter.id} / 03 · {String(scrollPct).padStart(2, '0')}%
            </span>
          </div>
        </div>

        {/* Editorial Headline & CTAs */}
        <div className="max-w-2xl my-auto py-6">
          <h1
            key={chapter.id}
            className="font-editorial text-5xl sm:text-6xl lg:text-[5.15rem] font-normal leading-[1.01] text-[#F4EFE6] tracking-[-0.02em] transition-all duration-500"
          >
            {chapter.titleLine1}
            <span className="block italic text-[#E2C686] mt-1">
              {chapter.titleAccent}
            </span>
          </h1>

          <p className="mt-6 text-sm sm:text-lg text-[#D5CEC2] max-w-xl leading-relaxed font-light">
            {chapter.description}
          </p>

          <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3.5">
            <MagneticButton to="/servicios" variant="cream" size="lg">
              <span>Explorar Servicios</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton to="/contacto" variant="outline" size="lg">
              <span>Solicitar Presupuesto</span>
            </MagneticButton>
          </div>
        </div>

        {/* Bottom Scrollytelling Chapter Bar */}
        <div className="pt-5 border-t border-[#C8A252]/20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="grid grid-cols-3 gap-4 sm:gap-8 w-full sm:w-auto">
              {HERO_CHAPTERS.map((item, idx) => {
                const isActive = idx === activeChapter;
                const chapterFill =
                  idx < activeChapter
                    ? 100
                    : idx === activeChapter
                    ? Math.min(
                        100,
                        Math.max(
                          12,
                          ((scrollPct / 100) * HERO_CHAPTERS.length - idx) * 100
                        )
                      )
                    : 0;
                return (
                  <div key={item.id} className="min-w-0">
                    <div className="h-[2px] w-full bg-[#F4EFE6]/15 overflow-hidden rounded-full mb-2">
                      <div
                        className="h-full bg-gradient-to-r from-[#C8A252] to-[#E2C686] transition-all duration-150"
                        style={{ width: `${chapterFill}%` }}
                      />
                    </div>
                    <span
                      className={`block truncate font-tech text-[10px] sm:text-[11px] tracking-[0.12em] uppercase transition-colors ${
                        isActive ? 'text-[#E2C686]' : 'text-[#A39A8B]/70'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-4 text-[#A39A8B]">
              <span className="font-tech text-[10px] uppercase tracking-[0.22em]">
                Desliza para coser la historia
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C8A252]/35 text-[#E2C686] animate-bounce">
                <ChevronDown className="w-3.5 h-3.5" />
              </span>
              <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#C8A252]/80 pl-2 border-l border-[#C8A252]/25">
                {ATELIER_INFO.shortLocation}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
