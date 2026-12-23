import React from 'react';
import { ArrowLeft } from 'lucide-react';
import MagneticButton from '../../components/ui/MagneticButton';

const NotFound = () => {
  return (
    <section className="min-h-[80vh] pattern-paper-bg text-[#17211E] flex items-center justify-center px-5 pt-28 pb-20">
      <div className="text-center max-w-xl">
        <span className="font-tech text-xs uppercase tracking-[0.28em] text-[#B85334]">
          Error 404 · Patrón no encontrado
        </span>
        <h1 className="font-editorial text-7xl sm:text-8xl text-[#1E352F] mt-3 mb-4 leading-none">
          404
        </h1>
        <p className="text-sm sm:text-base text-[#58635E] mb-8">
          La página que buscas no existe o se ha movido dentro de nuestro taller.
        </p>
        <MagneticButton to="/" variant="pine" size="lg">
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al Inicio</span>
        </MagneticButton>
      </div>
    </section>
  );
};

export default NotFound;
