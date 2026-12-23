import React from 'react';
import { motion } from 'framer-motion';

/**
 * Unified editorial dark hero header for inner pages (Servicios, Proceso, Galería, Precios, Nosotros, Contacto).
 */
const PageHero = ({
  kicker,
  title,
  accent,
  subtitle,
  backgroundImage = '/images/editorial/atelier-interior.jpg',
  children,
}) => {
  return (
    <section className="relative pt-36 pb-20 sm:pt-44 sm:pb-28 overflow-hidden bg-[#0E0D0B] text-[#F4EFE6]">
      <div className="absolute inset-0">
        <img
          src={backgroundImage}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-28 scale-105"
          onError={(e) => {
            e.currentTarget.src = '/images/story/scene_06_masterpiece.jpg';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E0D0B]/90 via-[#0E0D0B]/70 to-[#0E0D0B]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(200,162,82,0.14),transparent_55%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {kicker && (
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-[#C8A252]" />
              <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#C8A252]">
                {kicker}
              </span>
            </div>
          )}

          <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.04] text-[#F4EFE6] mb-6">
            {title}{' '}
            {accent && <span className="italic text-[#E2C686]">{accent}</span>}
          </h1>

          {subtitle && (
            <p className="text-base sm:text-lg text-[#C9C1B4] max-w-2xl leading-relaxed font-light">
              {subtitle}
            </p>
          )}

          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 stitch-divider-dark" />
    </section>
  );
};

export default PageHero;
