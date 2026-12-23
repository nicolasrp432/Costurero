import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import ScrollFrameCanvas from '../ui/ScrollFrameCanvas';
import MagneticButton from '../ui/MagneticButton';
import { STORY_SCENES } from '../../data/atelierData';

gsap.registerPlugin(ScrollTrigger);

/**
 * Sunlit Light-Theme Second Scroll-Scrubbed Canvas Storyteller:
 * Runs the rebuilt 96 WebP frames (authentic 6-stage tailoring & repairs — ZERO iron/plancha).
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
        end: '+=300%',
        pin: true,
        scrub: 0.55,
        anticipatePin: 1,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          setFrameNum(Math.min(96, Math.max(1, Math.round(self.progress * 95) + 1)));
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
      className="relative min-h-screen w-full bg-[#FBF9F5] text-[#17211E] flex items-center overflow-hidden py-16 sm:py-20"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#B85334]" />
            <span className="font-tech text-[11px] uppercase tracking-[0.24em] text-[#B85334]">
              El Viaje de tu Prenda en Taller
            </span>
          </div>
          <span className="font-tech text-[11px] tracking-[0.18em] text-[#58635E] bg-[#F3EFE6] px-3 py-1 rounded-full border border-[#17211E]/10">
            ESCENA {scene.number} / {scene.total} · FRAME {String(frameNum).padStart(3, '0')}
          </span>
        </div>

        {/* Light Sunlit Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Crisp Paper-Framed Canvas */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white p-3 border border-[#17211E]/12 shadow-[0_24px_64px_rgba(23,33,30,0.1)]">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#E8E1D3]">
                <ScrollFrameCanvas
                  framePathPrefix="/frames/story"
                  frameCount={96}
                  progressRef={progressRef}
                  fallbackSrc="/images/story/scene_01_chalk.jpg"
                />

                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  <span className="font-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-[#17211E] bg-[#FBF9F5]/92 px-3 py-1 rounded-full shadow-sm">
                    {scene.tag}
                  </span>
                  <span className="font-tech text-[10px] uppercase tracking-[0.16em] text-white bg-[#1E352F]/90 px-3 py-1 rounded-full">
                    {scene.metric}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Steps Panel */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#F3EFE6] border border-[#17211E]/10 p-7 sm:p-9">
              <span className="font-tech text-xs font-semibold text-[#B85334]">
                {scene.number} / {scene.total}
              </span>
              <h2
                key={scene.number}
                className="font-editorial text-4xl sm:text-5xl font-normal text-[#17211E] leading-[1.04] mt-2 mb-4"
              >
                {scene.title}
              </h2>
              <p className="text-sm sm:text-base text-[#58635E] leading-relaxed mb-7">
                {scene.text}
              </p>

              {/* Step progress chips */}
              <div className="grid grid-cols-6 gap-1.5 mb-7">
                {STORY_SCENES.map((s, idx) => (
                  <div
                    key={s.number}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx <= sceneIdx ? 'bg-[#B85334]' : 'bg-[#17211E]/15'
                    }`}
                  />
                ))}
              </div>

              <MagneticButton to="/proceso" variant="pine" size="md">
                <span>Ver las 10 Fases del Taller</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
