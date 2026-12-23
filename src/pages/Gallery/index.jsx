import React from 'react';
import { ArrowRight } from 'lucide-react';
import PageHero from '../../components/ui/PageHero';
import Gallery from '../../components/Gallery/Gallery';
import MagneticButton from '../../components/ui/MagneticButton';

const GalleryPage = () => {
  return (
    <div className="bg-[#0E0D0B] text-[#F4EFE6]">
      <PageHero
        kicker="Archivo del Atelier"
        title="Galería de"
        accent="Trabajos"
        subtitle="Descubre nuestra selección de piezas realizadas, desde transformaciones minuciosas y sastrería a medida hasta vestidos de novia y textil hogar."
        backgroundImage="/images/story/scene_03_draping.jpg"
      />

      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Gallery initialCategory="all" />
        </div>
      </section>

      <section className="py-24 bg-[#12100D] border-t border-[#C8A252]/15 text-center">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <h2 className="font-editorial text-4xl sm:text-5xl text-[#F4EFE6] mb-5">
            ¿Te gustaría crear una <span className="italic text-[#E2C686]">pieza similar?</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A39A8B] mb-9">
            En El Costurero materializamos tu visión con la máxima atención a los tejidos y a tu silueta.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <MagneticButton to="/contacto" variant="cream" size="lg">
              <span>Contactar Ahora</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton to="/servicios" variant="outline" size="lg">
              <span>Ver Servicios</span>
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GalleryPage;
