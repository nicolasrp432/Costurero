import React, { useEffect, useState } from 'react';
import { Star, CheckCircle2, ArrowUpRight } from 'lucide-react';
import {
  fetchRealGoogleReviews,
  fetchPlaceDetails,
  formatGoogleReview,
} from '../../services/googleReviewsService';
import testimonialsMock from '../../mocks/testimonialsMock';
import useGoogleReviewsStore from '../../services/googleReviewsStore';

const USE_MOCK = process.env.NODE_ENV !== 'production';

/**
 * Light-mode Infinite Editorial Testimonials Marquee Wall:
 * Completely replaces the old single-card carousel.
 */
const Testimonials = () => {
  const googleReviews = useGoogleReviewsStore((state) => state.googleReviews);
  const placeDetails = useGoogleReviewsStore((state) => state.placeDetails);
  const setGoogleReviews = useGoogleReviewsStore((state) => state.setGoogleReviews);
  const setPlaceDetails = useGoogleReviewsStore((state) => state.setPlaceDetails);
  const [loading, setLoading] = useState(false);

  const testimonials =
    USE_MOCK || googleReviews.length === 0 ? testimonialsMock : googleReviews;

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

  const averageRating =
    placeDetails?.rating ||
    (testimonials.length > 0
      ? (
          testimonials.reduce((acc, r) => acc + (r.rating || 5), 0) /
          testimonials.length
        ).toFixed(1)
      : '5.0');

  const totalReviews = placeDetails?.totalReviews || testimonials.length;
  const marqueeList = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section className="py-20 sm:py-28 bg-[#F3EFE6] text-[#17211E] border-y border-[#17211E]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-tech text-[11px] uppercase tracking-[0.24em] text-[#B85334]">
              Reseñas Verificadas
            </span>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#17211E] mt-2 mb-0 leading-[1.03]">
              Confianza ganada <span className="italic text-[#B85334]">puntada a puntada</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 rounded-2xl bg-white border border-[#17211E]/10 px-5 py-3 shadow-sm">
              <span className="font-editorial text-3xl text-[#17211E] leading-none">
                {averageRating}
              </span>
              <div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#C79A3E] text-[#C79A3E]" />
                  ))}
                </div>
                <span className="text-[11px] text-[#58635E]">
                  {totalReviews} reseñas en Google
                </span>
              </div>
            </div>

            <a
              href={`https://www.google.com/maps/place/?q=place_id:${
                placeDetails?.placeId || 'ChIJN_HNGi9PTg0RnvDP7f4PZyE'
              }`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1E352F] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FBF9F5] hover:bg-[#B85334] transition-colors"
            >
              <i className="fab fa-google" />
              <span>Ver en Google</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="py-12 text-center text-sm text-[#58635E]">
          Cargando reseñas verificadas...
        </div>
      ) : (
        <div className="space-y-4">
          <div className="animate-marquee-left gap-4 px-4">
            {marqueeList.map((item, idx) => (
              <article
                key={`${item.id || idx}-row1-${idx}`}
                className="w-[330px] sm:w-[400px] shrink-0 rounded-2xl bg-white border border-[#17211E]/10 p-6 shadow-[0_8px_24px_rgba(23,33,30,0.04)] flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: item.rating || 5 }).map((_, s) => (
                        <Star
                          key={s}
                          className="w-3.5 h-3.5 fill-[#C79A3E] text-[#C79A3E]"
                        />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 font-tech text-[10px] text-[#1E352F] bg-[#F3EFE6] px-2.5 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      Verificado
                    </span>
                  </div>
                  <p className="text-sm text-[#394540] leading-relaxed m-0">
                    “{item.content}”
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-[#17211E]/8">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7EAE4] text-[#963D22] font-editorial text-lg font-semibold">
                    {(item.name || item.author || 'C').charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#17211E] m-0">
                      {item.name || item.author}
                    </p>
                    <p className="text-[11px] text-[#58635E] m-0">
                      {item.source || 'Google Reviews'}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Testimonials;
