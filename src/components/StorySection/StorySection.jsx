import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import ScrollFrameCanvas from '../ui/ScrollFrameCanvas';
import MagneticButton from '../ui/MagneticButton';
import { STORY_SCENES } from '../../data/atelierData';

gsap.registerPlugin(ScrollTrigger);

/**
 * Second GSAP ScrollTrigger Canvas Storyteller:
 * Scrubs through the 96 WebP frames decomposed from our generated atelier-story.mp4
 * while narrating the 6 stages of haute couture craftsmanship.
 */
const StorySection = () => {
  const wrapperRef = useRef(null);
  const progressRef = useRef(0);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [frameNum, setFrameNum] = useState(1);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !wrapperRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: 'top top',
        end: '+=340%',
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          const nextFrame = Math.min(96, Math.max(1, Math.round(self.progress * 95) + 1));
          setFrameNum(nextFrame);

          const nextScene = Math.min(
            STORY_SCENES.length - 1,
            Math.floor(self.progress * STORY_SCENES.length)
          );
          setSceneIdx((prev) => (prev !== nextScene ? nextScene : prev));
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const scene = STORY_SCENES[sceneIdx] || STORY_SCENES[0];

  return (
    <section
      ref={wrapperRef}
      className="relative min-h-screen w-full bg-[#0E0D0B] text-[#F4EFE6] flex items-center overflow-hidden py-16 sm:py-20"
    >
      {/* Subtle ambient warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_50%,rgba(200,162,82,0.11),transparent_58%)]"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8">
        {/* Eyebrow Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 sm:mb-12">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#C8A252]" />
            <span className="font-tech text-[11px] uppercase tracking-[0.28em] text-[#C8A252]">
              La Historia de Cada Puntada
            </span>
          </div>
          <span className="font-tech text-[11px] tracking-[0.22em] text-[#A39A8B]">
            FRAME {String(frameNum).padStart(3, '0')} / 096
          </span>
        </div>

        {/* Split Cinema Stage + Editorial Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Framed 16:9 Scroll-Scrubbed Canvas */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl p-2 sm:p-3 bg-[#161411] border border-[#C8A252]/30 shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
              {/* Viewfinder corner brass accents */}
              <span className="pointer-events-none absolute -top-px -left-px h-5 w-5 border-t-2 border-l-2 border-[#E2C686] rounded-tl-xl" />
              <span className="pointer-events-none absolute -bottom-px -right-px h-5 w-5 border-b-2 border-r-2 border-[#E2C686] rounded-br-xl" />

              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#0B0A08]">
                <ScrollFrameCanvas
                  framePathPrefix="/frames/story"
                  frameCount={96}
                  progressRef={progressRef}
                  fallbackSrc="/images/story/scene_01_chalk.jpg"
                />

                {/* Bottom subtle cinema tag overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0E0D0B]/90 via-[#0E0D0B]/25 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
                  <span className="font-tech text-[10px] uppercase tracking-[0.24em] text-[#E2C686] bg-[#0E0D0B]/70 px-2.5 py-1 rounded border border-[#C8A252]/25 backdrop-blur-sm">
                    {scene.tag}
                  </span>
                  <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#F4EFE6]/85">
                    {scene.metric}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Synchronized Narrative & Stitched Stepper */}
          <div className="lg:col-span-5 flex items-start gap-6">
            <div className="flex-1 min-w-0">
              <div className="font-tech text-xs tracking-[0.24em] text-[#C8A252] mb-3">
                {scene.number} <span className="text-[#A39A8B]/60">/ {scene.total}</span>
              </div>

              <h2
                key={scene.number}
                className="font-editorial text-4xl sm:text-5xl font-normal text-[#F4EFE6] leading-[1.06] mb-5"
              >
                {scene.title}
              </h2>

              <p className="text-sm sm:text-base text-[#C9C1B4] leading-relaxed font-light mb-8">
                {scene.text}
              </p>

              {/* Horizontal compact step indicators */}
              <div className="grid grid-cols-6 gap-2 mb-8">
                {STORY_SCENES.map((s, idx) => (
                  <div
                    key={s.number}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      idx <= sceneIdx ? 'bg-[#C8A252]' : 'bg-[#F4EFE6]/15'
                    }`}
                  />
                ))}
              </div>

              <MagneticButton to="/proceso" variant="outline" size="md">
                <span>Descubrir el Proceso Completo</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </div>

            {/* Vertical stitched timeline accent */}
            <div
              aria-hidden="true"
              className="hidden sm:flex flex-col items-center justify-between self-stretch py-2"
            >
              {STORY_SCENES.map((s, idx) => (
                <div key={s.number} className="flex flex-col items-center">
                  <span
                    className={`h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                      idx === sceneIdx
                        ? 'bg-[#E2C686] border-[#E2C686] scale-125 shadow-[0_0_12px_rgba(226,198,134,0.8)]'
                        : idx < sceneIdx
                        ? 'bg-[#C8A252]/70 border-[#C8A252]'
                        : 'bg-transparent border-[#C8A252]/35'
                    }`}
                  />
                  {idx < STORY_SCENES.length - 1 && (
                    <span className="h-8 w-px border-r border-dashed border-[#C8A252]/35 my-1" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 stitch-divider-dark" />
    </section>
  );
};

export default StorySection;
