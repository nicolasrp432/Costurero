import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import MagneticButton from '../ui/MagneticButton';

const ServiceSection = ({
  id,
  index,
  category,
  title,
  description,
  image,
  fallbackImage,
  features = [],
  buttonText = 'Solicitar Presupuesto',
  buttonLink = '/contacto',
  reverse = false,
  light = false,
}) => {
  return (
    <section
      id={id}
      className={`relative py-20 sm:py-28 scroll-mt-28 ${
        light ? 'bg-[#F4EFE6] text-[#171411]' : 'bg-[#0E0D0B] text-[#F4EFE6]'
      }`}
    >
      <div
        className={`absolute top-0 left-0 right-0 ${
          light ? 'stitch-divider-light' : 'stitch-divider-dark'
        }`}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
          >
            <div
              className={`relative rounded-2xl overflow-hidden p-2.5 border ${
                light
                  ? 'bg-[#FAF6EF] border-[#171411]/12 shadow-[0_24px_60px_rgba(23,20,17,0.1)]'
                  : 'bg-[#161411] border-[#C8A252]/25 shadow-[0_24px_60px_rgba(0,0,0,0.5)]'
              }`}
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  onError={(e) => {
                    if (fallbackImage) e.currentTarget.src = fallbackImage;
                  }}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              {index && (
                <span className="absolute top-6 left-6 font-tech text-xs px-3 py-1 rounded-full bg-[#0E0D0B]/80 text-[#E2C686] border border-[#C8A252]/35 backdrop-blur-md">
                  {index}
                </span>
              )}
            </div>
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className={`lg:col-span-6 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
          >
            {category && (
              <span
                className={`font-tech text-[11px] uppercase tracking-[0.26em] ${
                  light ? 'text-[#8C6A24]' : 'text-[#C8A252]'
                }`}
              >
                {category}
              </span>
            )}
            <h2
              className={`font-editorial text-4xl sm:text-5xl font-normal mt-2 mb-5 leading-[1.06] ${
                light ? 'text-[#171411]' : 'text-[#F4EFE6]'
              }`}
            >
              {title}
            </h2>
            <p
              className={`text-sm sm:text-base leading-relaxed mb-7 ${
                light ? 'text-[#5C5549]' : 'text-[#C9C1B4]'
              }`}
            >
              {description}
            </p>

            <ul className="space-y-3 mb-8 list-none p-0">
              {features.map((feat, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                      light
                        ? 'bg-[#8C6A24]/15 text-[#7A1E2C]'
                        : 'bg-[#C8A252]/18 text-[#E2C686]'
                    }`}
                  >
                    <Check className="w-3 h-3" />
                  </span>
                  <span className={light ? 'text-[#2C2721]' : 'text-[#E5DFD5]'}>
                    {feat}
                  </span>
                </li>
              ))}
            </ul>

            <MagneticButton
              to={buttonLink}
              variant={light ? 'obsidian' : 'brass'}
              size="md"
            >
              <span>{buttonText}</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
