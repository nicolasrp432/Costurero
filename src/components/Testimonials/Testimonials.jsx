import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, CheckCircle2, ArrowUpRight, Quote } from 'lucide-react';
import {
  fetchRealGoogleReviews,
  fetchPlaceDetails,
  formatGoogleReview,
} from '../../services/googleReviewsService';
import testimonialsMock from '../../mocks/testimonialsMock';
import useGoogleReviewsStore from '../../services/googleReviewsStore';
import SpotlightCard from '../ui/SpotlightCard';

const USE_MOCK = process.env.NODE_ENV !== 'production';

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const googleReviews = useGoogleReviewsStore((state) => state.googleReviews);
  const placeDetails = useGoogleReviewsStore((state) => state.placeDetails);
  const setGoogleReviews = useGoogleReviewsStore((state) => state.setGoogleReviews);
  const setPlaceDetails = useGoogleReviewsStore((state) => state.setPlaceDetails);
  const [loading, setLoading] = useState(false);

  const testimonials =
    USE_MOCK || googleReviews.length === 0 ? testimonialsMock : googleReviews;
  const length = testimonials.length;

  useEffect(() => {
    if (!USE_MOCK && googleReviews.length === 0) {
      const loadGoogleReviews = async () => {
        try {
          setLoading(true);
          const [reviews, details] = await Promise.all([
            fetchRealGoogleReviews(),
            fetchPlaceDetails(),
          ]);
          const formatted = reviews.map((r) =>
            r.author_name ? formatGoogleReview(r) : r
          );
          setGoogleReviews(formatted);
          setPlaceDetails(details);
        } catch (err) {
          console.warn('Error al cargar reseñas:', err);
        } finally {
          setLoading(false);
        }
      };
      loadGoogleReviews();
    }
  }, [googleReviews.length, setGoogleReviews, setPlaceDetails]);

  useEffect(() => {
    if (!autoplay || length <= 1) return undefined;
    const id = setInterval(() => {
      setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(id);
  }, [autoplay, length]);

  const pauseAutoplay = () => {
    setAutoplay(false);
    setTimeout(() => setAutoplay(true), 12000);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
    pauseAutoplay();
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? length - 1 : prev - 1));
    pauseAutoplay();
  };

  const averageRating =
    placeDetails?.rating ||
    (testimonials.length > 0
      ? (
          testimonials.reduce((acc, r) => acc + (r.rating || 5), 0) /
          testimonials.length
        ).toFixed(1)
      : '5.0');

  const totalReviews = placeDetails?.totalReviews || testimonials.length;
  const active = testimonials[current] || testimonials[0];

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
    });
  };

  return (
    <section className="relative py-24 sm:py-32 bg-[#12100D] text-[#F4EFE6] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(200,162,82,0.10),transparent_50%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header + Rating Pill */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#C8A252]" />
              <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#C8A252]">
                Voces del Atelier
              </span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#F4EFE6] leading-[1.06]">
              Lo que dicen{' '}
              <span className="italic text-[#E2C686]">nuestros clientes</span>
            </h2>
          </div>

          <div className="flex items-center gap-5 rounded-2xl border border-[#C8A252]/25 bg-[#181512] px-6 py-4 self-start lg:self-auto">
            <div>
              <div className="font-editorial text-4xl text-[#E2C686] leading-none">
                {averageRating}
              </div>
              <div className="flex items-center gap-0.5 mt-1.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-3.5 h-3.5 fill-[#C8A252] text-[#C8A252]"
                  />
                ))}
              </div>
            </div>
            <div className="h-10 w-px bg-[#C8A252]/20" />
            <div>
              <p className="text-xs font-medium text-[#F4EFE6] m-0">
                Google Reviews
              </p>
              <p className="text-xs text-[#A39A8B] m-0 mt-0.5">
                {totalReviews} reseñas verificadas
              </p>
            </div>
          </div>
        </div>

        {/* Main Editorial Spotlight Quote Card */}
        {loading ? (
          <div className="py-16 text-center text-[#A39A8B]">
            Cargando reseñas verificadas...
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8">
              <SpotlightCard className="p-8 sm:p-12 h-full flex flex-col justify-between min-h-[320px]">
                <Quote className="w-10 h-10 text-[#C8A252]/35 mb-6" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id || current}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.35 }}
                  >
                    <p className="font-editorial text-2xl sm:text-3xl leading-[1.38] text-[#F4EFE6] mb-8">
                      “{active.content}”
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#C8A252]/15">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C8A252]/18 border border-[#C8A252]/40 font-editorial text-xl text-[#E2C686]">
                          {(active.name || active.author || 'C').charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-sans text-sm font-semibold text-[#F4EFE6] m-0">
                            {active.name || active.author}
                          </h4>
                          <div className="flex items-center gap-2 text-xs text-[#A39A8B] mt-0.5">
                            <span>{active.source || 'Google Reviews'}</span>
                            {active.date && (
                              <>
                                <span>·</span>
                                <span>{formatDate(active.date)}</span>
                              </>
                            )}
                            {active.verified && (
                              <span className="inline-flex items-center gap-1 text-[#C8A252]">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Verificado
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={prevSlide}
                          aria-label="Testimonio anterior"
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A252]/30 bg-[#0E0D0B] text-[#F4EFE6] hover:border-[#E2C686] hover:text-[#E2C686] transition-colors"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={nextSlide}
                          aria-label="Siguiente testimonio"
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A252]/30 bg-[#0E0D0B] text-[#F4EFE6] hover:border-[#E2C686] hover:text-[#E2C686] transition-colors"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </SpotlightCard>
            </div>

            {/* Right Sidebar: Quick Testimonial Selectors + Google Maps CTA */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-3">
              <div className="space-y-2.5">
                {testimonials.map((t, idx) => {
                  const isSelected = idx === current;
                  return (
                    <button
                      key={t.id || idx}
                      type="button"
                      onClick={() => {
                        setCurrent(idx);
                        pauseAutoplay();
                      }}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                        isSelected
                          ? 'bg-[#1D1914] border-[#C8A252]/55 text-[#F4EFE6]'
                          : 'bg-[#161411]/60 border-[#C8A252]/12 text-[#A39A8B] hover:border-[#C8A252]/35 hover:text-[#F4EFE6]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium">
                          {t.name || t.author}
                        </span>
                        <span className="font-tech text-[10px] text-[#C8A252]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <p className="text-xs text-[#A39A8B] line-clamp-1 m-0">
                        {t.content}
                      </p>
                    </button>
                  );
                })}
              </div>

              <a
                href={`https://www.google.com/maps/place/?q=place_id:${
                  placeDetails?.placeId || 'ChIJN_HNGi9PTg0RnvDP7f4PZyE'
                }`}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2 flex items-center justify-between rounded-xl border border-[#C8A252]/30 bg-[#181512] px-5 py-4 text-xs uppercase tracking-[0.16em] text-[#E2C686] hover:bg-[#C8A252] hover:text-[#0E0D0B] transition-all duration-300"
              >
                <span className="inline-flex items-center gap-2.5 font-medium">
                  <i className="fab fa-google" />
                  Ver todas en Google Maps
                </span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
