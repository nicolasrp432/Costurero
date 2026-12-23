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
    title: 'Oficio Artesanal',
    description:
      'Cuidamos cada puntada, hilo y remate interior para que cualquier arreglo o confección resulte limpio, resistente e imperceptible.',
    icon: Award,
  },
  {
    id: 2,
    title: 'Trato Cercano',
    description:
      'Te atendemos directamente en taller, te probamos la prenda con calma y buscamos siempre la mejor solución para tu cuerpo.',
    icon: Heart,
  },
  {
    id: 3,
    title: 'Moda Sostenible',
    description:
      'Dar nueva vida a prendas buenas, heredadas o favoritas es la forma más real de cuidar el planeta y tu armario.',
    icon: Leaf,
  },
  {
    id: 4,
    title: 'Tradición Actual',
    description:
      'Unimos la costura tradicional de siempre con patrones y transformaciones adaptadas a la forma de vestir de hoy.',
    icon: Gem,
  },
];

const RECOGNITIONS = [
  {
    year: '2022',
    title: 'Premio a la Excelencia Artesanal',
    description:
      'Reconocimiento al compromiso con la preservación del oficio tradicional de la costura y los arreglos de precisión.',
  },
  {
    year: '2019',
    title: 'Certificación de Sostenibilidad Textil',
    description:
      'Reconocimiento a nuestra labor en reutilización, reparación y transformación responsable de prendas.',
  },
  {
    year: '2015',
    title: 'Premio a la Innovación en Diseño',
    description:
      'Por nuestra capacidad de actualizar prendas clásicas y crear piezas a medida que perduran en el tiempo.',
  },
];

const About = () => {
  return (
    <div className="bg-[#FBF9F5] text-[#17211E]">
      <PageHero
        kicker="El Alma del Taller"
        title="Sobre"
        accent="Nosotros"
        subtitle="Conoce la historia de El Costurero y la dedicación artesanal de Lida Rodríguez detrás de cada arreglo y confección."
        backgroundImage="/images/story/scene_04_handstitch.jpg"
      />

      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl bg-white p-3 border border-[#17211E]/10 shadow-[0_20px_50px_rgba(23,33,30,0.08)]">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#F3EFE6]">
                  <img
                    src="/images/editorial/maestra-atelier.jpg"
                    alt={ATELIER_INFO.owner}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = '/images/story/scene_04_handstitch.jpg';
                    }}
                  />
                </div>
                <div className="px-3 pt-4 pb-2">
                  <h3 className="font-editorial text-2xl text-[#17211E] m-0">
                    {ATELIER_INFO.owner}
                  </h3>
                  <p className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#B85334] m-0 mt-0.5">
                    {ATELIER_INFO.ownerRole}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7"
            >
              <span className="font-tech text-[11px] uppercase tracking-[0.24em] text-[#B85334]">
                Nuestra Historia
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#17211E] mt-2 mb-6 leading-[1.06]">
                Una vida dedicada al <span className="italic text-[#B85334]">oficio de la aguja</span>
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#58635E] leading-relaxed">
                <p>
                  El Costurero nació de la pasión por la costura y el deseo de ofrecer un
                  taller cercano y exigente en arreglos y confección. Como propietaria,{' '}
                  <strong className="text-[#17211E] font-semibold">Lida Rodríguez</strong> ha
                  dedicado su vida a perfeccionar el oficio, tratando cada prenda —desde un
                  vaquero diario hasta un vestido de novia— con el mismo mimo.
                </p>
                <p>
                  Con más de 15 años de trayectoria en Basauri, nos hemos convertido en un
                  taller de confianza donde cada cliente recibe trato directo y soluciones
                  reales adaptadas a su silueta.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-[#17211E]/10">
                <div className="rounded-2xl bg-white border border-[#17211E]/8 p-4">
                  <div className="font-editorial text-4xl text-[#B85334]">15+</div>
                  <div className="font-tech text-[10px] uppercase tracking-[0.14em] text-[#58635E] mt-1">
                    Años de oficio
                  </div>
                </div>
                <div className="rounded-2xl bg-white border border-[#17211E]/8 p-4">
                  <div className="font-editorial text-4xl text-[#1E352F]">3.000+</div>
                  <div className="font-tech text-[10px] uppercase tracking-[0.14em] text-[#58635E] mt-1">
                    Clientes
                  </div>
                </div>
                <div className="rounded-2xl bg-white border border-[#17211E]/8 p-4">
                  <div className="font-editorial text-4xl text-[#1E352F]">100%</div>
                  <div className="font-tech text-[10px] uppercase tracking-[0.14em] text-[#58635E] mt-1">
                    Artesanal
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F3EFE6] border-y border-[#17211E]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-tech text-[11px] uppercase tracking-[0.24em] text-[#B85334]">
              Principios del Taller
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#17211E] mt-2">
              Nuestros <span className="italic text-[#B85334]">Valores</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((val) => (
              <SpotlightCard key={val.id} className="p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7EAE4] text-[#B85334] mb-5">
                  <val.icon className="w-5 h-5" />
                </div>
                <h3 className="font-editorial text-2xl text-[#17211E] mb-2">
                  {val.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#58635E] leading-relaxed m-0">
                  {val.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FBF9F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="font-tech text-[11px] uppercase tracking-[0.24em] text-[#B85334]">
                Trayectoria
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#17211E] mt-2 mb-8">
                Reconocimientos
              </h2>
              <div className="space-y-6">
                {RECOGNITIONS.map((rec) => (
                  <div key={rec.year} className="pl-5 border-l-2 border-[#B85334]/45">
                    <span className="font-tech text-xs font-semibold text-[#B85334]">
                      {rec.year}
                    </span>
                    <h3 className="font-editorial text-2xl text-[#17211E] mt-0.5 mb-1">
                      {rec.title}
                    </h3>
                    <p className="text-sm text-[#58635E] m-0">{rec.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="rounded-3xl overflow-hidden bg-white p-2 border border-[#17211E]/10 shadow-sm aspect-[4/5]">
                <img
                  src="/images/story/scene_02_shears.jpg"
                  alt="Corte artesanal"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
              <div className="rounded-3xl overflow-hidden bg-white p-2 border border-[#17211E]/10 shadow-sm aspect-[4/5] mt-8">
                <img
                  src="/images/story/scene_06_masterpiece.jpg"
                  alt="Taller El Costurero"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="py-20 bg-[#FBF9F5] text-center">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <h2 className="font-editorial text-4xl sm:text-5xl text-[#17211E] mb-4">
            ¿Quieres conocernos <span className="italic text-[#B85334]">en persona?</span>
          </h2>
          <p className="text-sm sm:text-base text-[#58635E] mb-8">
            Visítanos en Basauri y cuéntanos qué prenda te gustaría arreglar o crear.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5">
            <MagneticButton to="/contacto" variant="pine" size="lg">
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
