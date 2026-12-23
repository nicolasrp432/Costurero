import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { fetchGalleryImages } from '../../services/galleryService';
import useGalleryStore from '../../services/galleryStore';

const CATEGORIES = [
  { id: 'all', name: 'Todos' },
  { id: 'arreglos', name: 'Arreglos' },
  { id: 'confeccion', name: 'Confección' },
  { id: 'novia', name: 'Novia' },
  { id: 'abrigos', name: 'Abrigos' },
  { id: 'uniformes', name: 'Uniformes' },
  { id: 'fiesta', name: 'Fiesta' },
  { id: 'hogar', name: 'Hogar' },
];

function Gallery({ initialCategory = 'all' }) {
  const items = useGalleryStore((state) => state.items);
  const setItems = useGalleryStore((state) => state.setItems);
  const activeCategory = useGalleryStore((state) => state.activeCategory);
  const setActiveCategory = useGalleryStore((state) => state.setActiveCategory);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory, setActiveCategory]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    fetchGalleryImages(activeCategory)
      .then((data) => {
        if (active) setItems(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [activeCategory, setItems]);

  const selectedItem = selectedIndex >= 0 ? items[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex < 0) return undefined;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedIndex(-1);
      if (e.key === 'ArrowRight') setSelectedIndex((prev) => (prev + 1) % items.length);
      if (e.key === 'ArrowLeft')
        setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedIndex, items.length]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={`relative px-4 py-2 rounded-xl font-tech text-[11px] uppercase tracking-[0.14em] transition-colors ${
                isActive
                  ? 'text-[#FBF9F5] font-semibold'
                  : 'text-[#58635E] bg-white border border-[#17211E]/10 hover:border-[#B85334] hover:text-[#17211E]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="gallery-filter-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-[#1E352F]"
                />
              )}
              <span className="relative z-10">{category.name}</span>
            </button>
          );
        })}
      </div>

      {loading && (
        <div className="py-16 text-center font-tech text-xs uppercase tracking-[0.2em] text-[#B85334]">
          Cargando trabajos del taller...
        </div>
      )}
      {error && <div className="py-12 text-center text-red-600 text-sm">Error: {error}</div>}

      {!loading && (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {items.map((item, idx) => (
            <motion.article
              layout
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setSelectedIndex(idx)}
              className="group cursor-pointer rounded-3xl overflow-hidden bg-white border border-[#17211E]/10 hover:border-[#B85334]/45 shadow-[0_8px_24px_rgba(23,33,30,0.04)] hover:shadow-[0_18px_40px_rgba(23,33,30,0.1)] transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F3EFE6]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = '/images/story/scene_06_masterpiece.jpg';
                  }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3.5 left-3.5 font-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[#17211E] bg-white/92 px-3 py-1 rounded-full shadow-sm">
                  {item.category}
                </span>
                <span className="absolute bottom-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#B85334] text-white opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-editorial text-2xl text-[#17211E] mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[#58635E] line-clamp-2 m-0">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      )}

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#17211E]/70 backdrop-blur-md"
            onClick={() => setSelectedIndex(-1)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-[#FBF9F5] border border-[#17211E]/15 shadow-2xl grid grid-cols-1 md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(-1)}
                aria-label="Cerrar"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#17211E]/15 text-[#17211E] hover:text-[#B85334]"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="md:col-span-7 bg-[#E8E1D3] flex items-center justify-center">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full max-h-[65vh] object-cover"
                />
              </div>

              <div className="md:col-span-5 p-7 flex flex-col justify-between">
                <div>
                  <span className="font-tech text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B85334]">
                    {selectedItem.category}
                  </span>
                  <h2 className="font-editorial text-3xl text-[#17211E] mt-2 mb-4">
                    {selectedItem.title}
                  </h2>
                  <p className="text-sm text-[#58635E] leading-relaxed">
                    {selectedItem.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 mt-6 border-t border-[#17211E]/10">
                  <span className="font-tech text-[11px] text-[#58635E]">
                    {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                    {String(items.length).padStart(2, '0')}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + items.length) % items.length
                        )
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#17211E]/15 bg-white text-[#17211E] hover:border-[#B85334]"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((selectedIndex + 1) % items.length)
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#17211E]/15 bg-white text-[#17211E] hover:border-[#B85334]"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Gallery;
