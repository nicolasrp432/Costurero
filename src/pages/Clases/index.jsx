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

const ClasesPage = () => {
  // Flatten lessons for Previous / Next navigation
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

  // Video player state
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

  // Persist completed lessons
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage errors
    }
  }, [completedIds]);

  // Reset playback state when switching lesson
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

  // Listen to fullscreen changes
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Keyboard shortcuts when not typing in search
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      if (!videoRef.current) return;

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
    if (v.paused) {
      v.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleScrub = (e) => {
    const val = Number(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = val;
    }
    setCurrentTime(val);
  };

  const toggleMute = () => {
    const v = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (v) v.muted = nextMuted;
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
    if (videoRef.current) {
      videoRef.current.playbackRate = PLAYBACK_RATES[nextIdx];
    }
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
      prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId]
    );
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    if (activeLesson && !completedIds.includes(activeLesson.id)) {
      setCompletedIds((prev) => [...prev, activeLesson.id]);
    }
  };

  // Filtered modules by search query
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
    allLessons.length > 0
      ? Math.round((completedCount / allLessons.length) * 100)
      : 0;
  const isActiveCompleted = activeLesson
    ? completedIds.includes(activeLesson.id)
    : false;

  return (
    <div className="min-h-screen bg-[#0E0D0B] text-[#F4EFE6] pt-24 sm:pt-28 pb-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Cinema Studio Workspace — Pure Video Player + Modular Curriculum */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-start">
          {/* LEFT: Cinema Video Player & Active Lesson Metadata */}
          <div className="lg:col-span-8">
            <div
              ref={playerWrapperRef}
              className="relative rounded-2xl overflow-hidden bg-[#0A0907] border border-[#C8A252]/30 shadow-[0_30px_80px_rgba(0,0,0,0.65)] group"
            >
              {/* 16:9 Video Stage */}
              <div className="relative aspect-video w-full bg-black">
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

                    {/* Top Subtle Badge inside Video */}
                    <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="font-tech text-[10px] uppercase tracking-[0.22em] text-[#E2C686] bg-[#0E0D0B]/75 border border-[#C8A252]/30 px-3 py-1 rounded-full backdrop-blur-md">
                        {activeLesson?.moduleCode} · Clase {activeLesson?.number}
                      </span>
                      <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#F4EFE6]/85 bg-[#0E0D0B]/70 px-2.5 py-1 rounded-full backdrop-blur-md">
                        {activeLesson?.level}
                      </span>
                    </div>

                    {/* Center Play Overlay when Paused */}
                    <AnimatePresence>
                      {!isPlaying && (
                        <motion.button
                          type="button"
                          onClick={togglePlay}
                          aria-label="Reproducir clase"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          className="absolute inset-0 m-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#0E0D0B]/75 border border-[#E2C686]/65 text-[#E2C686] backdrop-blur-md shadow-[0_0_40px_rgba(200,162,82,0.35)] hover:scale-105 hover:bg-[#C8A252] hover:text-[#0E0D0B] transition-all duration-300"
                        >
                          <Play className="w-8 h-8 fill-current ml-1" />
                        </motion.button>
                      )}
                    </AnimatePresence>

                    {/* Custom Cinema Control Bar */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E0D0B]/95 via-[#0E0D0B]/70 to-transparent px-4 sm:px-5 pt-10 pb-3.5">
                      {/* Scrub Bar */}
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
                            background: `linear-gradient(to right, #C8A252 0%, #E2C686 ${progressPct}%, rgba(244,239,230,0.22) ${progressPct}%, rgba(244,239,230,0.22) 100%)`,
                          }}
                        />
                      </div>

                      {/* Controls Row */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <button
                            type="button"
                            onClick={togglePlay}
                            aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
                            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C8A252] text-[#0E0D0B] hover:bg-[#E2C686] transition-colors"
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
                            className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full text-[#C9C1B4] hover:text-[#E2C686] transition-colors"
                          >
                            <RotateCcw className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() => seekBy(5)}
                            aria-label="Avanzar 5 segundos"
                            className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full text-[#C9C1B4] hover:text-[#E2C686] transition-colors"
                          >
                            <RotateCw className="w-4 h-4" />
                          </button>

                          <div className="flex items-center gap-2 ml-1">
                            <button
                              type="button"
                              onClick={toggleMute}
                              aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                              className="text-[#C9C1B4] hover:text-[#E2C686] transition-colors"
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
                                background: `linear-gradient(to right, #C8A252 ${
                                  (isMuted ? 0 : volume) * 100
                                }%, rgba(244,239,230,0.22) ${
                                  (isMuted ? 0 : volume) * 100
                                }%)`,
                              }}
                            />
                          </div>

                          <span className="font-tech text-[11px] text-[#E2C686]/90 ml-1">
                            {formatTime(currentTime)} / {formatTime(duration)}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={cyclePlaybackRate}
                            aria-label="Velocidad de reproducción"
                            className="font-tech text-[11px] px-2.5 py-1 rounded-md border border-[#C8A252]/30 bg-[#161411]/85 text-[#F4EFE6] hover:border-[#E2C686] hover:text-[#E2C686] transition-colors"
                          >
                            {PLAYBACK_RATES[rateIndex]}x
                          </button>
                          <button
                            type="button"
                            onClick={toggleFullscreen}
                            aria-label="Pantalla completa"
                            className="flex h-8 w-8 items-center justify-center rounded-md text-[#C9C1B4] hover:text-[#E2C686] transition-colors"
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

            {/* Active Lesson Details & Navigation Bar */}
            {activeLesson && (
              <div className="mt-6 rounded-2xl bg-[#161411] border border-[#C8A252]/18 p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="font-tech text-[10px] uppercase tracking-[0.24em] text-[#C8A252] border border-[#C8A252]/30 bg-[#C8A252]/10 px-3 py-1 rounded-full">
                      {activeLesson.moduleCode} · {activeLesson.moduleTitle}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleCompleted(activeLesson.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                      isActiveCompleted
                        ? 'bg-[#C8A252]/20 border border-[#C8A252]/55 text-[#E2C686]'
                        : 'bg-[#0E0D0B] border border-[#C8A252]/20 text-[#A39A8B] hover:border-[#C8A252]/45 hover:text-[#F4EFE6]'
                    }`}
                  >
                    {isActiveCompleted ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A252]" />
                    ) : (
                      <Circle className="w-3.5 h-3.5" />
                    )}
                    <span>{isActiveCompleted ? 'Clase completada' : 'Marcar vista'}</span>
                  </button>
                </div>

                <h1 className="font-editorial text-3xl sm:text-4xl font-normal text-[#F4EFE6] leading-tight mb-3">
                  {activeLesson.title}
                </h1>
                <p className="text-sm sm:text-base text-[#A39A8B] leading-relaxed mb-6">
                  {activeLesson.summary}
                </p>

                {/* Chapters & Materials */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-5 border-t border-[#C8A252]/15">
                  {activeLesson.chapters?.length > 0 && (
                    <div>
                      <p className="font-tech text-[10px] uppercase tracking-[0.22em] text-[#C8A252] mb-2.5">
                        Capítulos de la clase
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {activeLesson.chapters.map((ch) => (
                          <button
                            key={ch.label}
                            type="button"
                            onClick={() => seekTo(ch.time)}
                            className="inline-flex items-center gap-2 rounded-lg border border-[#C8A252]/20 bg-[#0E0D0B] px-3 py-1.5 text-xs text-[#D5CEC2] hover:border-[#C8A252]/55 hover:text-[#E2C686] transition-colors"
                          >
                            <span className="font-tech text-[10px] text-[#C8A252]">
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
                      <p className="font-tech text-[10px] uppercase tracking-[0.22em] text-[#C8A252] mb-2.5">
                        Materiales recomendados
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {activeLesson.materials.map((mat) => (
                          <span
                            key={mat}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E0D0B] border border-[#F4EFE6]/10 px-3 py-1.5 text-xs text-[#A39A8B]"
                          >
                            <Scissors className="w-3 h-3 text-[#C8A252]/75" />
                            {mat}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Previous / Next Lesson Controls */}
                <div className="mt-6 pt-5 border-t border-[#C8A252]/15 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={!prevLesson}
                    onClick={() =>
                      prevLesson && selectLesson(prevLesson.id, prevLesson.moduleId)
                    }
                    className="inline-flex items-center gap-2 rounded-full border border-[#C8A252]/30 px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-[#F4EFE6] hover:border-[#E2C686] hover:text-[#E2C686] disabled:opacity-35 disabled:pointer-events-none transition-colors"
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
                    className="inline-flex items-center gap-2 rounded-full bg-[#C8A252] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0E0D0B] hover:bg-[#E2C686] disabled:opacity-35 disabled:pointer-events-none transition-colors"
                  >
                    <span>Siguiente Clase</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Modular Course Playlist Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-2xl bg-[#161411] border border-[#C8A252]/22 overflow-hidden">
              {/* Sidebar Header + Course Progress */}
              <div className="p-5 sm:p-6 border-b border-[#C8A252]/15">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-[#F4EFE6] m-0">
                    Plan de Módulos
                  </h2>
                  <span className="font-tech text-[11px] text-[#E2C686] bg-[#C8A252]/15 border border-[#C8A252]/30 px-2.5 py-1 rounded-full">
                    {completedCount} / {allLessons.length}
                  </span>
                </div>

                {/* Progress Track */}
                <div className="mt-3 h-1.5 w-full rounded-full bg-[#0E0D0B] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#C8A252] to-[#E2C686] transition-all duration-500"
                    style={{ width: `${coursePct}%` }}
                  />
                </div>

                {/* Search Input */}
                <div className="relative mt-4">
                  <Search className="w-4 h-4 text-[#A39A8B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar clase o módulo..."
                    className="w-full rounded-xl bg-[#0E0D0B] border border-[#C8A252]/20 pl-10 pr-4 py-2.5 text-xs text-[#F4EFE6] placeholder-[#7D7568] focus:outline-none focus:border-[#C8A252]"
                  />
                </div>
              </div>

              {/* Collapsible Modules List */}
              <div className="divide-y divide-[#C8A252]/12 max-h-[68vh] overflow-y-auto">
                {filteredModules.map((mod) => {
                  const isExpanded = Boolean(expandedModules[mod.id]) || Boolean(searchQuery.trim());
                  const modCompleted = mod.lessons.filter((l) =>
                    completedIds.includes(l.id)
                  ).length;

                  return (
                    <div key={mod.id}>
                      <button
                        type="button"
                        onClick={() => toggleModule(mod.id)}
                        className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left hover:bg-[#1D1914]/70 transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-tech text-[10px] uppercase tracking-[0.22em] text-[#C8A252]">
                              {mod.code}
                            </span>
                            <span className="font-tech text-[10px] text-[#7D7568]">
                              · {modCompleted}/{mod.lessons.length}
                            </span>
                          </div>
                          <h3 className="font-editorial text-xl text-[#F4EFE6] mt-0.5 mb-0 truncate">
                            {mod.title}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[#C8A252] shrink-0 transition-transform duration-300 ${
                            isExpanded ? 'rotate-180' : ''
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
                                        ? 'bg-[#211C15] border-[#C8A252]/60 shadow-[0_8px_20px_rgba(0,0,0,0.3)]'
                                        : 'bg-[#0E0D0B]/60 border-transparent hover:border-[#C8A252]/25 hover:bg-[#1B1712]'
                                    }`}
                                  >
                                    {/* Mini Thumbnail */}
                                    <div className="relative w-20 h-12 rounded-lg overflow-hidden shrink-0 bg-black border border-[#C8A252]/15">
                                      <img
                                        src={lesson.poster}
                                        alt=""
                                        loading="lazy"
                                        className="w-full h-full object-cover opacity-85"
                                      />
                                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                                        <Play
                                          className={`w-3.5 h-3.5 ${
                                            isCurrent
                                              ? 'text-[#E2C686] fill-[#E2C686]'
                                              : 'text-[#F4EFE6]/80'
                                          }`}
                                        />
                                      </div>
                                    </div>

                                    {/* Lesson Info */}
                                    <div className="flex-1 min-w-0">
                                      <p
                                        className={`text-xs sm:text-sm font-medium leading-snug line-clamp-2 m-0 ${
                                          isCurrent ? 'text-[#E2C686]' : 'text-[#F4EFE6]'
                                        }`}
                                      >
                                        {lesson.number}. {lesson.title}
                                      </p>
                                      <span className="font-tech text-[10px] text-[#A39A8B] mt-1 block">
                                        {lesson.duration}
                                      </span>
                                    </div>

                                    {/* Status Indicator */}
                                    <div className="shrink-0 pr-1">
                                      {isDone ? (
                                        <CheckCircle2 className="w-4 h-4 text-[#C8A252]" />
                                      ) : isCurrent ? (
                                        <span className="block h-2 w-2 rounded-full bg-[#E2C686] shadow-[0_0_8px_#E2C686]" />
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
