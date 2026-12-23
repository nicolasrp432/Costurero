import React from 'react';
import { motion } from 'framer-motion';

/**
 * Sunlit Light Editorial Page Header with cotton pattern-paper dot backdrop
 * and an architectural framed editorial photo card on the right.
 */
const PageHero = ({
  kicker,
  title,
  accent,
  subtitle,
  backgroundImage = '/images/story/scene_06_masterpiece.jpg',
  children,
}) => {
  return (
    <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-20 pattern-paper-bg border-b border-[#17211E]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            {kicker && (
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#F7EAE4] border border-[#B85334]/20 px-3.5 py-1 mb-5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B85334]" />
                <span className="font-tech text-[10px] uppercase tracking-[0.22em] text-[#963D22]">
                  {kicker}
                </span>
              </div>
            )}

            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-normal leading-[1.02] text-[#17211E] mb-5">
              {title}{' '}
              {accent && <span className="italic text-[#B85334]">{accent}</span>}
            </h1>

            {subtitle && (
              <p className="text-base sm:text-lg text-[#58635E] max-w-2xl leading-relaxed m-0">
                {subtitle}
              </p>
            )}

            {children && <div className="mt-7">{children}</div>}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl bg-white p-2.5 border border-[#17211E]/10 shadow-[0_20px_50px_rgba(23,33,30,0.08)]">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#F3EFE6]">
                <img
                  src={backgroundImage}
                  alt={title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = '/images/story/scene_06_masterpiece.jpg';
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PageHero;
