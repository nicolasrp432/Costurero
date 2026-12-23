import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Circle,
  Search,
  RotateCcw,
  RotateCw,
  Scissors,
} from 'lucide-react';
import { CLASES_MODULES } from '../../data/clasesModules';

const STORAGE_KEY = 'el_costurero_completed_lessons_v1';
const PLAYBACK_RATES = [0.75, 1, 1.25, 1.5, 2];

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Light-Mode Modular Video Player Studio for /clases:
 * Strictly ONLY the cinema video player + collapsible sewing modules sidebar.
 */
const ClasesPage = () => {
  const allLessons = useMemo(
    () =>
      CLASES_MODULES.flatMap((mod) =>
        mod.lessons.map((lesson) => ({
          ...lesson,
          moduleId: mod.id,
          moduleCode: mod.code,
          moduleTitle: mod.title,
        }))
      ),
    []
  );

  const [activeLessonId, setActiveLessonId] = useState(allLessons[0]?.id);
  const [expandedModules, setExpandedModules] = useState(() =>
    CLASES_MODULES.reduce((acc, m, idx) => {
      acc[m.id] = idx === 0;
      return acc;
    }, {})
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [completedIds, setCompletedIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const videoRef = useRef(null);
  const playerWrapperRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.9);
  const [isMuted, setIsMuted] = useState(false);
  const [rateIndex, setRateIndex] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeIndex = useMemo(
    () => Math.max(0, allLessons.findIndex((l) => l.id === activeLessonId)),
    [allLessons, activeLessonId]
  );
  const activeLesson = allLessons[activeIndex] || allLessons[0];
  const prevLesson = activeIndex > 0 ? allLessons[activeIndex - 1] : null;
  const nextLesson =
    activeIndex < allLessons.length - 1 ? allLessons[activeIndex + 1] : null;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage errors
    }
  }, [completedIds]);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.load();
      videoRef.current.playbackRate = PLAYBACK_RATES[rateIndex];
      videoRef.current.volume = isMuted ? 0 : volume;
    }
  }, [activeLesson?.id]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || !videoRef.current) return;
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'ArrowRight') {
        seekBy(5);
      } else if (e.code === 'ArrowLeft') {
        seekBy(-5);
      } else if (e.key.toLowerCase() === 'm') {
        toggleMute();
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const seekBy = (delta) => {
    const v = videoRef.current;
    if (!v) return;
    const next = Math.min(Math.max(0, v.currentTime + delta), v.duration || 0);
    v.currentTime = next;
    setCurrentTime(next);
  };

  const seekTo = (time) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = time;
    setCurrentTime(time);
    if (v.paused) v.play().then(() => setIsPlaying(true)).catch(() => {});
  };

  const handleScrub = (e) => {
    const val = Number(e.target.value);
    if (videoRef.current) videoRef.current.currentTime = val;
    setCurrentTime(val);
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) videoRef.current.muted = nextMuted;
  };

  const handleVolumeChange = (e) => {
    const val = Number(e.target.value);
    setVolume(val);
    setIsMuted(val === 0);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
    }
  };

  const cyclePlaybackRate = () => {
    const nextIdx = (rateIndex + 1) % PLAYBACK_RATES.length;
    setRateIndex(nextIdx);
    if (videoRef.current) videoRef.current.playbackRate = PLAYBACK_RATES[nextIdx];
  };

  const toggleFullscreen = () => {
    if (!playerWrapperRef.current) return;
    if (!document.fullscreenElement) {
      playerWrapperRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const selectLesson = (lessonId, moduleId) => {
    setActiveLessonId(lessonId);
    setExpandedModules((prev) => ({ ...prev, [moduleId]: true }));
  };

  const toggleModule = (moduleId) => {
    setExpandedModules((prev) => ({ ...prev, [moduleId]: !prev[moduleId] }));
  };

  const toggleCompleted = (lessonId) => {
    setCompletedIds((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    if (activeLesson && !completedIds.includes(activeLesson.id)) {
      setCompletedIds((prev) => [...prev, activeLesson.id]);
    }
  };

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CLASES_MODULES;
    return CLASES_MODULES.map((mod) => ({
      ...mod,
      lessons: mod.lessons.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.summary.toLowerCase().includes(q) ||
          mod.title.toLowerCase().includes(q)
      ),
    })).filter((mod) => mod.lessons.length > 0);
  }, [searchQuery]);

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;
  const completedCount = completedIds.length;
  const coursePct =
    allLessons.length > 0 ? Math.round((completedCount / allLessons.length) * 100) : 0;
  const isActiveCompleted = activeLesson ? completedIds.includes(activeLesson.id) : false;

  return (
    <div className="min-h-screen pattern-paper-bg text-[#17211E] pt-24 sm:pt-32 pb-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-start">
          {/* LEFT: Crisp Sunlit Video Player Frame & Lesson Details */}
          <div className="lg:col-span-8">
            <div
              ref={playerWrapperRef}
              className="rounded-3xl bg-white p-2.5 sm:p-3 border border-[#17211E]/12 shadow-[0_24px_60px_rgba(23,33,30,0.09)]"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#17211E]">
                {activeLesson?.youtubeId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${activeLesson.youtubeId}?rel=0`}
                    title={activeLesson.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <>
                    <video
                      ref={videoRef}
                      src={activeLesson?.videoUrl}
                      poster={activeLesson?.poster}
                      playsInline
                      onClick={togglePlay}
                      onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                      onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      onEnded={handleVideoEnded}
                      className="w-full h-full object-cover cursor-pointer"
                    />

                    <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="font-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-[#17211E] bg-[#FBF9F5]/92 px-3 py-1 rounded-full shadow-sm">
                        {activeLesson?.moduleCode} · Clase {activeLesson?.number}
                      </span>
                      <span className="font-tech text-[10px] uppercase tracking-[0.16em] text-white bg-[#1E352F]/85 px-2.5 py-1 rounded-full">
                        {activeLesson?.level}
                      </span>
                    </div>

                    <AnimatePresence>
                      {!isPlaying && (
                        <motion.button
                          type="button"
                          onClick={togglePlay}
                          aria-label="Reproducir clase"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          className="absolute inset-0 m-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#FBF9F5]/95 text-[#B85334] shadow-[0_12px_36px_rgba(0,0,0,0.3)] hover:scale-105 hover:bg-[#B85334] hover:text-white transition-all duration-300"
                        >
                          <Play className="w-8 h-8 fill-current ml-1" />
                        </motion.button>
                      )}
                    </AnimatePresence>

                    {/* Player Controls */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#17211E]/95 via-[#17211E]/65 to-transparent px-4 sm:px-5 pt-10 pb-3.5">
                      <div className="relative flex items-center mb-3">
                        <input
                          type="range"
                          min={0}
                          max={duration || 100}
                          step={0.1}
                          value={currentTime}
                          onChange={handleScrub}
                          aria-label="Progreso del vídeo"
                          className="atelier-range w-full h-1.5 rounded-full"
                          style={{
                            background: `linear-gradient(to right, #B85334 0%, #E9C48B ${progressPct}%, rgba(255,255,255,0.28) ${progressPct}%, rgba(255,255,255,0.28) 100%)`,
                          }}
                        />
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <button
                            type="button"
                            onClick={togglePlay}
                            aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
                            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B85334] text-white hover:bg-[#D16442] transition-colors"
                          >
                            {isPlaying ? (
                              <Pause className="w-4 h-4 fill-current" />
                            ) : (
                              <Play className="w-4 h-4 fill-current ml-0.5" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => seekBy(-5)}
                            aria-label="Retroceder 5 segundos"
                            className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full text-white/85 hover:text-[#E9C48B]"
                          >
                            <RotateCcw className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() => seekBy(5)}
                            aria-label="Avanzar 5 segundos"
                            className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full text-white/85 hover:text-[#E9C48B]"
                          >
                            <RotateCw className="w-4 h-4" />
                          </button>

                          <div className="flex items-center gap-2 ml-1">
                            <button
                              type="button"
                              onClick={toggleMute}
                              aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                              className="text-white/90 hover:text-[#E9C48B]"
                            >
                              {isMuted || volume === 0 ? (
                                <VolumeX className="w-4 h-4" />
                              ) : (
                                <Volume2 className="w-4 h-4" />
                              )}
                            </button>
                            <input
                              type="range"
                              min={0}
                              max={1}
                              step={0.05}
                              value={isMuted ? 0 : volume}
                              onChange={handleVolumeChange}
                              aria-label="Volumen"
                              className="hidden sm:block atelier-range w-16 h-1 rounded-full"
                              style={{
                                background: `linear-gradient(to right, #E9C48B ${
                                  (isMuted ? 0 : volume) * 100
                                }%, rgba(255,255,255,0.28) ${
                                  (isMuted ? 0 : volume) * 100
                                }%)`,
                              }}
                            />
                          </div>

                          <span className="font-tech text-[11px] text-white/90 ml-1">
                            {formatTime(currentTime)} / {formatTime(duration)}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={cyclePlaybackRate}
                            aria-label="Velocidad de reproducción"
                            className="font-tech text-[11px] px-2.5 py-1 rounded-lg bg-white/15 text-white hover:bg-white/25 transition-colors"
                          >
                            {PLAYBACK_RATES[rateIndex]}x
                          </button>
                          <button
                            type="button"
                            onClick={toggleFullscreen}
                            aria-label="Pantalla completa"
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-white/90 hover:text-[#E9C48B]"
                          >
                            {isFullscreen ? (
                              <Minimize className="w-4 h-4" />
                            ) : (
                              <Maximize className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Active Lesson Metadata */}
            {activeLesson && (
              <div className="mt-5 rounded-3xl bg-white border border-[#17211E]/10 p-6 sm:p-8 shadow-[0_12px_32px_rgba(23,33,30,0.04)]">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="font-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-[#963D22] bg-[#F7EAE4] border border-[#B85334]/20 px-3 py-1 rounded-full">
                    {activeLesson.moduleCode} · {activeLesson.moduleTitle}
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleCompleted(activeLesson.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      isActiveCompleted
                        ? 'bg-[#1E352F] text-[#FBF9F5]'
                        : 'bg-[#F3EFE6] text-[#17211E] hover:bg-[#E8E1D3]'
                    }`}
                  >
                    {isActiveCompleted ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E9C48B]" />
                    ) : (
                      <Circle className="w-3.5 h-3.5 text-[#58635E]" />
                    )}
                    <span>{isActiveCompleted ? 'Clase completada' : 'Marcar vista'}</span>
                  </button>
                </div>

                <h1 className="font-editorial text-3xl sm:text-4xl font-normal text-[#17211E] leading-tight mb-3">
                  {activeLesson.title}
                </h1>
                <p className="text-sm sm:text-base text-[#58635E] leading-relaxed mb-6">
                  {activeLesson.summary}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-5 border-t border-[#17211E]/10">
                  {activeLesson.chapters?.length > 0 && (
                    <div>
                      <p className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#B85334] mb-2.5">
                        Capítulos de la clase
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {activeLesson.chapters.map((ch) => (
                          <button
                            key={ch.label}
                            type="button"
                            onClick={() => seekTo(ch.time)}
                            className="inline-flex items-center gap-2 rounded-xl border border-[#17211E]/10 bg-[#FBF9F5] px-3 py-1.5 text-xs text-[#17211E] hover:border-[#B85334] hover:text-[#B85334] transition-colors"
                          >
                            <span className="font-tech text-[10px] font-semibold text-[#B85334]">
                              {formatTime(ch.time)}
                            </span>
                            <span>{ch.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeLesson.materials?.length > 0 && (
                    <div>
                      <p className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#B85334] mb-2.5">
                        Materiales recomendados
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {activeLesson.materials.map((mat) => (
                          <span
                            key={mat}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F3EFE6] px-3 py-1.5 text-xs text-[#394540]"
                          >
                            <Scissors className="w-3 h-3 text-[#B85334]" />
                            {mat}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-5 border-t border-[#17211E]/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={!prevLesson}
                    onClick={() =>
                      prevLesson && selectLesson(prevLesson.id, prevLesson.moduleId)
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-[#17211E]/18 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#17211E] hover:border-[#B85334] hover:text-[#B85334] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Clase Anterior</span>
                  </button>

                  <button
                    type="button"
                    disabled={!nextLesson}
                    onClick={() =>
                      nextLesson && selectLesson(nextLesson.id, nextLesson.moduleId)
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1E352F] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FBF9F5] hover:bg-[#B85334] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                  >
                    <span>Siguiente Clase</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Sunlit Modular Course Playlist */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-white border border-[#17211E]/12 shadow-[0_16px_44px_rgba(23,33,30,0.06)] overflow-hidden">
              <div className="p-5 sm:p-6 bg-[#F3EFE6]/70 border-b border-[#17211E]/10">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-[#17211E] m-0">
                    Módulos de Costura
                  </h2>
                  <span className="font-tech text-[11px] font-semibold text-[#1E352F] bg-white border border-[#17211E]/12 px-2.5 py-1 rounded-full">
                    {completedCount} / {allLessons.length}
                  </span>
                </div>

                <div className="mt-3 h-2 w-full rounded-full bg-[#17211E]/10 overflow-hidden">
                  <div
                    className="h-full bg-[#B85334] transition-all duration-500 rounded-full"
                    style={{ width: `${coursePct}%` }}
                  />
                </div>

                <div className="relative mt-4">
                  <Search className="w-4 h-4 text-[#58635E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar clase o módulo..."
                    className="w-full rounded-xl bg-white border border-[#17211E]/12 pl-10 pr-4 py-2.5 text-xs text-[#17211E] placeholder-[#85908B] focus:outline-none focus:border-[#B85334]"
                  />
                </div>
              </div>

              <div className="divide-y divide-[#17211E]/10 max-h-[66vh] overflow-y-auto">
                {filteredModules.map((mod) => {
                  const isExpanded =
                    Boolean(expandedModules[mod.id]) || Boolean(searchQuery.trim());
                  const modCompleted = mod.lessons.filter((l) =>
                    completedIds.includes(l.id)
                  ).length;

                  return (
                    <div key={mod.id}>
                      <button
                        type="button"
                        onClick={() => toggleModule(mod.id)}
                        className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left hover:bg-[#FBF9F5] transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B85334]">
                              {mod.code}
                            </span>
                            <span className="font-tech text-[10px] text-[#58635E]">
                              · {modCompleted}/{mod.lessons.length}
                            </span>
                          </div>
                          <h3 className="font-editorial text-xl text-[#17211E] mt-0.5 mb-0 truncate">
                            {mod.title}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[#1E352F] shrink-0 transition-transform duration-300 ${
                            isExpanded ? 'rotate-180 text-[#B85334]' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="px-3 pb-3 space-y-1.5">
                              {mod.lessons.map((lesson) => {
                                const isCurrent = lesson.id === activeLesson?.id;
                                const isDone = completedIds.includes(lesson.id);

                                return (
                                  <button
                                    key={lesson.id}
                                    type="button"
                                    onClick={() => selectLesson(lesson.id, mod.id)}
                                    className={`w-full flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all duration-200 ${
                                      isCurrent
                                        ? 'bg-[#F7EAE4] border-[#B85334]/50 shadow-sm'
                                        : 'bg-[#FBF9F5] border-transparent hover:border-[#17211E]/15 hover:bg-white'
                                    }`}
                                  >
                                    <div className="relative w-20 h-12 rounded-lg overflow-hidden shrink-0 bg-[#17211E]">
                                      <img
                                        src={lesson.poster}
                                        alt=""
                                        loading="lazy"
                                        className="w-full h-full object-cover opacity-90"
                                      />
                                      <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                                        <Play
                                          className={`w-3.5 h-3.5 ${
                                            isCurrent
                                              ? 'text-white fill-white'
                                              : 'text-white/90'
                                          }`}
                                        />
                                      </div>
                                    </div>

                                    <div className="flex-1 min-w-0">
                                      <p
                                        className={`text-xs sm:text-sm font-semibold leading-snug line-clamp-2 m-0 ${
                                          isCurrent ? 'text-[#963D22]' : 'text-[#17211E]'
                                        }`}
                                      >
                                        {lesson.number}. {lesson.title}
                                      </p>
                                      <span className="font-tech text-[10px] text-[#58635E] mt-1 block">
                                        {lesson.duration}
                                      </span>
                                    </div>

                                    <div className="shrink-0 pr-1">
                                      {isDone ? (
                                        <CheckCircle2 className="w-4 h-4 text-[#1E352F]" />
                                      ) : isCurrent ? (
                                        <span className="block h-2 w-2 rounded-full bg-[#B85334]" />
                                      ) : null}
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ClasesPage;
