import React from 'react';
import { motion } from 'framer-motion';
import { Award, Heart, Leaf, Gem, ArrowRight } from 'lucide-react';
import PageHero from '../../components/ui/PageHero';
import SpotlightCard from '../../components/ui/SpotlightCard';
import Testimonials from '../../components/Testimonials/Testimonials';
import MagneticButton from '../../components/ui/MagneticButton';
import { ATELIER_INFO } from '../../data/atelierData';

const VALUES = [
  {
    id: 1,
    title: 'Excelencia Artesanal',
    description:
      'Buscamos la perfección en cada detalle, desde la selección de materiales hasta los acabados finales, garantizando resultados excepcionales en cada proyecto.',
    icon: Award,
  },
  {
    id: 2,
    title: 'Atención Personalizada',
    description:
      'Cada cliente es único, por eso dedicamos el tiempo necesario para entender tus necesidades y crear soluciones que reflejen tu estilo personal.',
    icon: Heart,
  },
  {
    id: 3,
    title: 'Compromiso Sostenible',
    description:
      'Fomentamos la reutilización y transformación de prendas, alargando la vida de los tejidos nobles para contribuir a una moda más consciente.',
    icon: Leaf,
  },
  {
    id: 4,
    title: 'Tradición e Innovación',
    description:
      'Combinamos la sabiduría de las técnicas tradicionales de alta costura con enfoques modernos para crear piezas que perduran en el tiempo.',
    icon: Gem,
  },
];

const RECOGNITIONS = [
  {
    year: '2022',
    title: 'Premio a la Excelencia Artesanal',
    description:
      'Reconocimiento al compromiso con la preservación de técnicas tradicionales de alta costura y patronaje a medida.',
  },
  {
    year: '2019',
    title: 'Certificación de Sostenibilidad Textil',
    description:
      'Reconocimiento a nuestras prácticas sostenibles y fomento de la transformación responsable de prendas.',
  },
  {
    year: '2015',
    title: 'Premio a la Innovación en Diseño',
    description:
      'Por nuestra capacidad de combinar técnicas tradicionales con propuestas contemporáneas en piezas irrepetibles.',
  },
];

const About = () => {
  return (
    <div className="bg-[#0E0D0B] text-[#F4EFE6]">
      <PageHero
        kicker="El Alma del Taller"
        title="Sobre"
        accent="Nosotros"
        subtitle="Descubre la historia detrás de El Costurero, donde la pasión por la costura artesanal se une a más de 15 años de experiencia."
        backgroundImage="/images/story/scene_04_handstitch.jpg"
      />

      {/* Story + Owner Split */}
      <section className="py-24 sm:py-28 bg-[#0E0D0B]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-2xl p-3 bg-[#161411] border border-[#C8A252]/30">
                <div className="aspect-[4/5] rounded-xl overflow-hidden bg-black">
                  <img
                    src="/images/editorial/maestra-atelier.jpg"
                    alt={ATELIER_INFO.owner}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = '/images/story/scene_04_handstitch.jpg';
                    }}
                  />
                </div>
                <div className="mt-4 px-2 pb-1 flex items-center justify-between">
                  <div>
                    <h3 className="font-editorial text-2xl text-[#F4EFE6] m-0">
                      {ATELIER_INFO.owner}
                    </h3>
                    <p className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#C8A252] m-0 mt-0.5">
                      {ATELIER_INFO.ownerRole}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-7"
            >
              <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#C8A252]">
                Nuestra Historia
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#F4EFE6] mt-3 mb-6 leading-[1.08]">
                Una vida dedicada al <span className="italic text-[#E2C686]">oficio de la aguja</span>
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#C9C1B4] leading-relaxed font-light">
                <p>
                  El Costurero nació de la pasión por la costura y el deseo de brindar
                  servicios de alta calidad en confección y arreglos. Como propietaria,{' '}
                  <strong className="text-[#F4EFE6] font-medium">Lida Rodríguez</strong> ha
                  dedicado su vida a perfeccionar el arte de la costura, convirtiendo cada
                  proyecto en una obra única que refleja la personalidad y necesidades de
                  cada cliente.
                </p>
                <p>
                  Con más de 15 años de trayectoria en el sector, El Costurero se ha
                  consolidado como un referente en servicios de costura personalizados,
                  donde cada prenda recibe atención individual y soluciones hechas a medida.
                </p>
                <p>
                  Hoy es un espacio donde la tradición, la calma y la excelencia conviven en
                  cada prueba, directamente de las manos expertas de su maestra costurera.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-5 mt-10 pt-8 border-t border-[#C8A252]/18">
                <div>
                  <div className="font-editorial text-4xl sm:text-5xl text-[#E2C686]">15+</div>
                  <div className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#A39A8B] mt-1">
                    Años de experiencia
                  </div>
                </div>
                <div>
                  <div className="font-editorial text-4xl sm:text-5xl text-[#E2C686]">3.000+</div>
                  <div className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#A39A8B] mt-1">
                    Clientes satisfechos
                  </div>
                </div>
                <div>
                  <div className="font-editorial text-4xl sm:text-5xl text-[#E2C686]">100%</div>
                  <div className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#A39A8B] mt-1">
                    Atención personalizada
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section (Warm Linen) */}
      <section className="relative py-24 bg-[#F4EFE6] text-[#171411]">
        <div className="stitch-divider-light absolute top-0 left-0 right-0" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#8C6A24]">
              Principios del Taller
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#171411] mt-2">
              Nuestros <span className="italic text-[#7A1E2C]">Valores</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((val) => (
              <SpotlightCard key={val.id} variant="light" className="p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#171411] text-[#E2C686] mb-5">
                  <val.icon className="w-5 h-5" />
                </div>
                <h3 className="font-editorial text-2xl text-[#171411] mb-2">
                  {val.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5C5549] leading-relaxed m-0">
                  {val.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Recognitions */}
      <section className="py-24 bg-[#0E0D0B]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#C8A252]">
                Trayectoria
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#F4EFE6] mt-2 mb-8">
                Reconocimientos
              </h2>
              <div className="space-y-6">
                {RECOGNITIONS.map((rec) => (
                  <div
                    key={rec.year}
                    className="pl-6 border-l border-[#C8A252]/40"
                  >
                    <span className="font-tech text-xs text-[#C8A252]">
                      {rec.year}
                    </span>
                    <h3 className="font-editorial text-2xl text-[#F4EFE6] mt-1 mb-1">
                      {rec.title}
                    </h3>
                    <p className="text-sm text-[#A39A8B] m-0">{rec.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden border border-[#C8A252]/25 aspect-[4/5]">
                <img
                  src="/images/story/scene_02_shears.jpg"
                  alt="Artesanía textil"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#C8A252]/25 aspect-[4/5] mt-8">
                <img
                  src="/images/story/scene_06_masterpiece.jpg"
                  alt="Atelier El Costurero"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="py-24 bg-[#0E0D0B] text-center border-t border-[#C8A252]/15">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <h2 className="font-editorial text-4xl sm:text-5xl text-[#F4EFE6] mb-5">
            ¿Quieres conocernos <span className="italic text-[#E2C686]">en persona?</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A39A8B] mb-9">
            Visítanos en nuestro taller en Basauri y conversa directamente con nosotros sobre tu próximo proyecto.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <MagneticButton to="/contacto" variant="cream" size="lg">
              <span>Contactar Ahora</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton to="/galeria" variant="outline" size="lg">
              <span>Ver Nuestros Trabajos</span>
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
