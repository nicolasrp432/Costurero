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
      if (e.key === 'ArrowRight')
        setSelectedIndex((prev) => (prev + 1) % items.length);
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
      {/* Sliding Pill Category Filters */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={`relative px-4 py-2 rounded-full font-tech text-[11px] uppercase tracking-[0.16em] transition-colors ${
                isActive
                  ? 'text-[#0E0D0B] font-semibold'
                  : 'text-[#A39A8B] hover:text-[#F4EFE6] border border-[#C8A252]/20'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="gallery-filter-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-[#C8A252]"
                />
              )}
              <span className="relative z-10">{category.name}</span>
            </button>
          );
        })}
      </div>

      {loading && (
        <div className="py-16 text-center font-tech text-xs uppercase tracking-[0.2em] text-[#C8A252]">
          Cargando catálogo del atelier...
        </div>
      )}
      {error && (
        <div className="py-12 text-center text-red-400 text-sm">Error: {error}</div>
      )}

      {/* Editorial Grid */}
      {!loading && (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {items.map((item, idx) => (
            <motion.article
              layout
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setSelectedIndex(idx)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-[#161411] border border-[#C8A252]/18 hover:border-[#C8A252]/55 transition-all duration-500"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#0B0A08]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = '/images/story/scene_06_masterpiece.jpg';
                  }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0B]/85 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
                <span className="absolute top-3.5 left-3.5 font-tech text-[10px] uppercase tracking-[0.2em] text-[#E2C686] bg-[#0E0D0B]/75 border border-[#C8A252]/30 px-2.5 py-1 rounded-full backdrop-blur-sm">
                  {item.category}
                </span>
                <span className="absolute bottom-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#C8A252] text-[#0E0D0B] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-editorial text-2xl text-[#F4EFE6] mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[#A39A8B] line-clamp-2 m-0">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      )}

      {/* Cinema Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0E0D0B]/92 backdrop-blur-xl"
            onClick={() => setSelectedIndex(-1)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-[#161411] border border-[#C8A252]/35 shadow-2xl grid grid-cols-1 md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(-1)}
                aria-label="Cerrar"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#0E0D0B]/80 border border-[#C8A252]/35 text-[#F4EFE6] hover:text-[#E2C686]"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="md:col-span-7 bg-black flex items-center justify-center">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full max-h-[65vh] object-cover"
                />
              </div>

              <div className="md:col-span-5 p-7 flex flex-col justify-between">
                <div>
                  <span className="font-tech text-[10px] uppercase tracking-[0.24em] text-[#C8A252]">
                    {selectedItem.category}
                  </span>
                  <h2 className="font-editorial text-3xl text-[#F4EFE6] mt-2 mb-4">
                    {selectedItem.title}
                  </h2>
                  <p className="text-sm text-[#C9C1B4] leading-relaxed">
                    {selectedItem.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 mt-6 border-t border-[#C8A252]/15">
                  <span className="font-tech text-[11px] text-[#A39A8B]">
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
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C8A252]/30 text-[#F4EFE6] hover:border-[#E2C686]"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((selectedIndex + 1) % items.length)
                      }
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C8A252]/30 text-[#F4EFE6] hover:border-[#E2C686]"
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
