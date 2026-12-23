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
    if (services.length === 0) {
      setServices(SERVICES_DATA);
    }
  }, [services.length, setServices]);

  const list = services.length > 0 ? services : SERVICES_DATA;

  return (
    <div className="bg-[#0E0D0B] text-[#F4EFE6]">
      <PageHero
        kicker="Especialidades del Taller"
        title="Nuestros"
        accent="Servicios"
        subtitle="Descubre toda la gama de servicios artesanales que ofrecemos en El Costurero, donde la precisión, la calidad del tejido y la atención personalizada son nuestra firma."
        backgroundImage="/images/story/scene_02_shears.jpg"
      >
        <div className="flex flex-wrap gap-2.5">
          {list.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="rounded-full border border-[#C8A252]/30 bg-[#161411]/80 px-4 py-2 font-tech text-[10px] uppercase tracking-[0.16em] text-[#E2C686] hover:bg-[#C8A252] hover:text-[#0E0D0B] transition-colors"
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
          title={service.title}
          description={service.description}
          image={service.image}
          fallbackImage={service.fallbackImage}
          features={service.features}
          buttonText={service.buttonText}
          buttonLink={service.buttonLink}
          reverse={idx % 2 === 1}
          light={idx % 2 === 1}
        />
      ))}

      <Testimonials />

      <section className="py-24 bg-[#0E0D0B] text-center border-t border-[#C8A252]/15">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#C8A252]">
            Presupuesto a medida
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl text-[#F4EFE6] mt-3 mb-5">
            ¿Tienes un proyecto <span className="italic text-[#E2C686]">específico en mente?</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A39A8B] mb-9">
            Contáctanos para conversar sobre tus necesidades y encontrar juntos la solución perfecta.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <MagneticButton to="/contacto" variant="cream" size="lg">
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
