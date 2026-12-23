import React from 'react';
import { ArrowLeft } from 'lucide-react';
import MagneticButton from '../../components/ui/MagneticButton';

const NotFound = () => {
  return (
    <section className="min-h-[82vh] bg-[#0E0D0B] text-[#F4EFE6] flex items-center justify-center px-5 pt-28 pb-20">
      <div className="text-center max-w-xl">
        <span className="font-tech text-xs uppercase tracking-[0.3em] text-[#C8A252]">
          Error 404 · Patrón no encontrado
        </span>
        <h1 className="font-editorial text-6xl sm:text-8xl text-[#E2C686] mt-4 mb-5 leading-none">
          404
        </h1>
        <p className="text-sm sm:text-base text-[#A39A8B] mb-9">
          La página que buscas no existe o se ha movido dentro de nuestro taller.
        </p>
        <MagneticButton to="/" variant="cream" size="lg">
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al Inicio</span>
        </MagneticButton>
      </div>
    </section>
  );
};

export default NotFound;
