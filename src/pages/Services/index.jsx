import React, { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import ServiceSection from '../../components/ServiceSection/ServiceSection';
import Testimonials from '../../components/Testimonials/Testimonials';
import PageHero from '../../components/ui/PageHero';
import MagneticButton from '../../components/ui/MagneticButton';
import { SERVICES_DATA } from '../../data/atelierData';
import useServicesStore from '../../services/servicesStore';

const Services = () => {
  const services = useServicesStore((state) => state.services);
  const setServices = useServicesStore((state) => state.setServices);

  useEffect(() => {
    setServices(SERVICES_DATA);
  }, [setServices]);

  const list = services.length > 0 ? services : SERVICES_DATA;

  return (
    <div className="bg-[#FBF9F5] text-[#17211E]">
      <PageHero
        kicker="Catálogo de Taller"
        title="Nuestros"
        accent="Servicios"
        subtitle="Desde arreglos cotidianos de precisión y transformaciones completas hasta confección a medida, vestidos de novia y textil hogar."
        backgroundImage="/images/story/scene_02_shears.jpg"
      >
        <div className="flex flex-wrap gap-2">
          {list.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="rounded-xl border border-[#17211E]/14 bg-white px-3.5 py-2 font-tech text-[10px] font-medium uppercase tracking-[0.14em] text-[#17211E] hover:bg-[#1E352F] hover:text-[#FBF9F5] transition-colors"
            >
              {service.title}
            </a>
          ))}
        </div>
      </PageHero>

      {list.map((service, idx) => (
        <ServiceSection
          key={service.id}
          id={service.id}
          index={service.index || String(idx + 1).padStart(2, '0')}
          category={service.category}
          turnaround={service.turnaround}
          priceFrom={service.priceFrom}
          title={service.title}
          description={service.description}
          image={service.image}
          fallbackImage={service.fallbackImage}
          features={service.features}
          buttonText={service.buttonText}
          buttonLink={service.buttonLink}
          reverse={idx % 2 === 1}
          tinted={idx % 2 === 1}
        />
      ))}

      <Testimonials />

      <section className="py-20 bg-[#FBF9F5] text-center">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <h2 className="font-editorial text-4xl sm:text-5xl text-[#17211E] mb-4">
            ¿Tienes un arreglo o proyecto{' '}
            <span className="italic text-[#B85334]">en mente?</span>
          </h2>
          <p className="text-sm sm:text-base text-[#58635E] mb-8">
            Tráenos tu prenda o escríbenos para recibir una valoración sin compromiso.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5">
            <MagneticButton to="/contacto" variant="pine" size="lg">
              <span>Solicitar Información</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton to="/galeria" variant="outline" size="lg">
              <span>Ver Galería de Trabajos</span>
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
