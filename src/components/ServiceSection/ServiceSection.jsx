import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Clock, Tag } from 'lucide-react';
import MagneticButton from '../ui/MagneticButton';

const ServiceSection = ({
  id,
  index,
  category,
  turnaround,
  priceFrom,
  title,
  description,
  image,
  fallbackImage,
  features = [],
  buttonText = 'Solicitar Presupuesto',
  buttonLink = '/contacto',
  reverse = false,
  tinted = false,
}) => {
  return (
    <section
      id={id}
      className={`relative py-16 sm:py-24 scroll-mt-28 ${
        tinted ? 'bg-[#F3EFE6]' : 'bg-[#FBF9F5]'
      } text-[#17211E] border-b border-[#17211E]/8`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
          >
            <div className="relative rounded-3xl bg-white p-3 border border-[#17211E]/10 shadow-[0_18px_50px_rgba(23,33,30,0.08)]">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#E8E1D3]">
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
              <div className="absolute top-6 left-6 flex flex-wrap gap-2">
                {index && (
                  <span className="font-tech text-xs font-semibold px-3 py-1 rounded-full bg-[#1E352F] text-[#FBF9F5]">
                    {index}
                  </span>
                )}
                {turnaround && (
                  <span className="inline-flex items-center gap-1 font-tech text-[10px] font-semibold px-3 py-1 rounded-full bg-white/95 text-[#17211E] shadow-sm">
                    <Clock className="w-3 h-3 text-[#B85334]" />
                    {turnaround}
                  </span>
                )}
                {priceFrom && (
                  <span className="inline-flex items-center gap-1 font-tech text-[10px] font-semibold px-3 py-1 rounded-full bg-[#F7EAE4] text-[#963D22]">
                    <Tag className="w-3 h-3" />
                    {priceFrom}
                  </span>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className={`lg:col-span-6 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
          >
            {category && (
              <span className="font-tech text-[11px] uppercase tracking-[0.22em] text-[#B85334]">
                {category}
              </span>
            )}
            <h2 className="font-editorial text-4xl sm:text-5xl font-normal text-[#17211E] mt-2 mb-4 leading-[1.04]">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-[#58635E] leading-relaxed mb-6">
              {description}
            </p>

            <ul className="space-y-2.5 mb-8 list-none p-0">
              {features.map((feat, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm text-[#17211E] bg-white/80 rounded-xl px-4 py-2.5 border border-[#17211E]/8"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F7EAE4] text-[#B85334]">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <MagneticButton to={buttonLink} variant="pine" size="md">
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
