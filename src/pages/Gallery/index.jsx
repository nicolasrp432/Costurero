import React from 'react';
import { ArrowRight } from 'lucide-react';
import PageHero from '../../components/ui/PageHero';
import Gallery from '../../components/Gallery/Gallery';
import MagneticButton from '../../components/ui/MagneticButton';

const GalleryPage = () => {
  return (
    <div className="bg-[#FBF9F5] text-[#17211E]">
      <PageHero
        kicker="Archivo de Trabajos"
        title="Galería del"
        accent="Atelier"
        subtitle="Explora arreglos reales, transformaciones, vestidos de novia, abrigos restaurados y textil hogar realizados en nuestro taller."
        backgroundImage="/images/story/scene_03_draping.jpg"
      />

      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Gallery initialCategory="all" />
        </div>
      </section>

      <section className="py-20 bg-[#F3EFE6] border-t border-[#17211E]/10 text-center">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <h2 className="font-editorial text-4xl sm:text-5xl text-[#17211E] mb-4">
            ¿Quieres un acabado <span className="italic text-[#B85334]">así en tu prenda?</span>
          </h2>
          <p className="text-sm sm:text-base text-[#58635E] mb-8">
            Consúltanos sin compromiso o ven directamente al taller para valorarlo juntos.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5">
            <MagneticButton to="/contacto" variant="pine" size="lg">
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
