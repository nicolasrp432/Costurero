import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Scissors, Sparkles, Clock, MapPin } from 'lucide-react';
import ScrollFrameCanvas from '../ui/ScrollFrameCanvas';
import MagneticButton from '../ui/MagneticButton';
import { HERO_CHAPTERS, ATELIER_INFO } from '../../data/atelierData';

gsap.registerPlugin(ScrollTrigger);

/**
 * Sunlit Architectural Expanding Cinema Hero:
 * Starts as a crisp light cotton editorial composition with a framed viewport
 * of the sewing machine needle video; as the user scrolls, GSAP ScrollTrigger
 * pins the stage, expands the cinema frame, and scrubs all 96 WebP frames.
 */
const Hero = () => {
  const pinRef = useRef(null);
  const frameBoxRef = useRef(null);
  const progressRef = useRef(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !pinRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: 'top top',
          end: '+=190%',
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            setScrollPct(Math.round(self.progress * 100));
            const nextChapter = Math.min(
              HERO_CHAPTERS.length - 1,
              Math.floor(self.progress * HERO_CHAPTERS.length)
            );
            setActiveChapter((prev) => (prev !== nextChapter ? nextChapter : prev));
          },
        },
      });

      if (frameBoxRef.current) {
        tl.fromTo(
          frameBoxRef.current,
          { scale: 0.96, borderRadius: '28px' },
          { scale: 1, borderRadius: '18px', ease: 'none' },
          0
        );
      }
    }, pinRef);

    return () => ctx.revert();
  }, []);

  const chapter = HERO_CHAPTERS[activeChapter] || HERO_CHAPTERS[0];

  return (
    <section
      ref={pinRef}
      className="relative min-h-screen w-full pattern-paper-bg text-[#17211E] pt-24 sm:pt-32 pb-8 flex flex-col justify-between overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-between gap-6">
        {/* Top Sunlit Editorial Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8">
            <div className="inline-flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7EAE4] border border-[#B85334]/25 px-3 py-1 font-tech text-[10px] uppercase tracking-[0.2em] text-[#963D22]">
                <Scissors className="w-3 h-3" />
                {chapter.kicker}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white border border-[#17211E]/10 px-3 py-1 font-tech text-[10px] uppercase tracking-[0.16em] text-[#58635E]">
                <MapPin className="w-3 h-3 text-[#1E352F]" />
                {ATELIER_INFO.shortLocation}
              </span>
            </div>

            <h1
              key={chapter.id}
              className="font-editorial text-5xl sm:text-6xl lg:text-[4.85rem] font-normal leading-[0.98] text-[#17211E] m-0 transition-all duration-300"
            >
              {chapter.titleLine1}{' '}
              <span className="italic text-[#B85334]">{chapter.titleAccent}</span>
            </h1>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-4">
            <p className="text-sm sm:text-base text-[#58635E] lg:text-right leading-relaxed m-0 max-w-md">
              {chapter.description}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <MagneticButton to="/servicios" variant="pine" size="md">
                <span>Ver Servicios</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
              <a
                href="#estimador-rapido"
                className="inline-flex items-center gap-2 rounded-xl border border-[#17211E]/18 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#17211E] hover:border-[#B85334] hover:text-[#B85334] transition-colors"
              >
                <span>Calcular Arreglo</span>
              </a>
            </div>
          </div>
        </div>

        {/* Center Expanding Scroll-Scrubbed Cinema Frame (96 Real WebP Frames) */}
        <div
          ref={frameBoxRef}
          className="relative flex-1 min-h-[300px] sm:min-h-[380px] lg:min-h-[430px] w-full overflow-hidden rounded-[28px] bg-[#1E352F] border-2 border-white shadow-[0_26px_70px_rgba(23,33,30,0.16)]"
        >
          <ScrollFrameCanvas
            framePathPrefix="/frames/hero"
            frameCount={96}
            progressRef={progressRef}
            fallbackSrc="/frames/hero/frame_0001.webp"
          />

          {/* Clean subtle bottom gradient only for pill legibility */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#17211E]/80 via-[#17211E]/25 to-transparent" />

          {/* Floating Light Craft Badges inside top corners */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FBF9F5]/92 backdrop-blur-md px-3.5 py-1.5 border border-[#17211E]/10 shadow-sm">
              <Clock className="w-3.5 h-3.5 text-[#B85334]" />
              <span className="font-tech text-[10px] font-medium uppercase tracking-[0.14em] text-[#17211E]">
                Arreglos Express 24h
              </span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-[#FBF9F5]/92 backdrop-blur-md px-3.5 py-1.5 border border-[#17211E]/10 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#B85334]" />
              <span className="font-tech text-[10px] font-medium uppercase tracking-[0.14em] text-[#17211E]">
                Escena {chapter.id} / 03 · {String(scrollPct).padStart(2, '0')}%
              </span>
            </div>
          </div>

          {/* Bottom Interactive Story Chapters Bar */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="grid grid-cols-3 gap-3 sm:gap-5 w-full sm:max-w-xl">
              {HERO_CHAPTERS.map((item, idx) => {
                const isActive = idx === activeChapter;
                const fill =
                  idx < activeChapter
                    ? 100
                    : idx === activeChapter
                    ? Math.min(
                        100,
                        Math.max(15, ((scrollPct / 100) * HERO_CHAPTERS.length - idx) * 100)
                      )
                    : 0;
                return (
                  <div key={item.id} className="min-w-0">
                    <div className="h-[3px] w-full rounded-full bg-white/30 overflow-hidden mb-1.5">
                      <div
                        className="h-full bg-[#E9C48B] transition-all duration-150"
                        style={{ width: `${fill}%` }}
                      />
                    </div>
                    <span
                      className={`block truncate font-tech text-[10px] uppercase tracking-[0.12em] ${
                        isActive ? 'text-white font-semibold' : 'text-white/70'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <span className="hidden md:inline-flex items-center gap-2 font-tech text-[10px] uppercase tracking-[0.2em] text-white/90 bg-[#17211E]/55 px-3 py-1.5 rounded-full backdrop-blur-sm">
              Desliza para avanzar la costura ↓
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
