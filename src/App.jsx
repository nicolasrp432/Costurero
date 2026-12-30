import React, { useLayoutEffect, useRef } from 'react';
import {
  Routes,
  Navigate,
  Route,
  useLocation,
  Link,
  useSearchParams,
} from 'react-router-dom';
import { Favourites, Header, Footer, Button } from './taller/Common';
import { Hero, Curtains, Fitting } from './taller/Front';
import { Tape, Rack, Gallery } from './taller/Collection';
import { Academy, Films } from './taller/Academia';
import { Services, Bridal, Visit, Contact, Calendar } from './taller/Visit';
import { garments } from './taller/catalog';
import './taller/taller.css';
import './taller/pages.css';
import './taller/atelier.css';

function Home() {
  return (
    <>
      <Hero />
      <Curtains />
      <Fitting />
      <Tape />
      <Gallery />
      <Rack />
      <Films />
      <Bridal />
      <Visit home />
    </>
  );
}
function Collection() {
  const [p] = useSearchParams();
  const g = garments.find((item) => item.id === p.get('prenda'));
  return (
    <div className="collection">
      <h1 className="sr-only">Galería de prendas</h1>
      <Gallery
        standalone
        key={p.toString()}
        initial={p.get('filtro') === 'Guardadas' ? 'Guardadas' : 'Todas'}
      />
      <Rack />
      <Fitting key={g?.i} initial={g?.i} />
    </div>
  );
}
function About() {
  return (
    <>
      <section className="scene inner about">
        <img
          src="/taller/oficio.webp"
          alt="Manos de una modista trabajando en la prueba de un vestido"
        />
        <div>
          <small>Costura artesanal en Basauri</small>
          <h1>
            Nuestro <em>taller.</em>
          </h1>
          <p>
            Hay ropa que te sabes de memoria. El abrigo de cada invierno, los
            vaqueros que ya no encuentras en las tiendas. En Basauri los
            ajustamos para que sigan contigo.
          </p>
          <p>
            Si vienes con una idea, empezamos por el patrón. Si quieres aprender
            a coser, en la academia puedes practicar puntada a puntada.
          </p>
          <div className="buttons">
            <Button to="/servicios">Servicios</Button>
            <Link to="/ubicacion" className="under">
              Visítanos
            </Link>
          </div>
        </div>
      </section>
      <Tape />
    </>
  );
}
const pages = {
  '/': 'Costura a medida',
  '/servicios': 'Servicios',
  '/galeria': 'Galería',
  '/proceso': 'Proceso',
  '/nosotros': 'El taller',
  '/clases': 'Academia de costura',
  '/academia': 'Academia de costura',
  '/contacto': 'Contacto',
  '/ubicacion': 'Ubicación',
  '/calendario': 'Visitas',
};
export default function App() {
  const { pathname, hash, search, key } = useLocation();
  const lastPath = useRef(null);
  useLayoutEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    document.title =
      (pages[pathname] || 'Página no encontrada') + ' · El Costurero Basauri';
    if (hash && document.getElementById(hash.slice(1)))
      document.getElementById(hash.slice(1)).scrollIntoView({
        behavior:
          !samePage || matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'instant'
            : 'smooth',
      });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [key]);
  return (
    <Favourites>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/servicios" element={<Services />} />
          <Route path="/galeria" element={<Collection />} />
          <Route
            path="/proceso"
            element={
              <div className="process-page">
                <h1 className="sr-only">Proceso de costura</h1>
                <Tape />
              </div>
            }
          />
          <Route path="/nosotros" element={<About />} />
          <Route
            path="/precios"
            element={<Navigate replace to="/contacto" />}
          />
          <Route path="/academia" element={<Academy />} />
          <Route path="/clases" element={<Academy />} />
          <Route path="/contacto" element={<Contact key={search + hash} />} />
          <Route path="/ubicacion" element={<Visit />} />
          <Route path="/calendario" element={<Calendar />} />
          <Route
            path="*"
            element={
              <section className="scene inner lost">
                <small>Error 404 · Página no encontrada</small>
                <h1>
                  Hemos perdido <em>el hilo.</em>
                </h1>
                <Button to="/">Volver al inicio</Button>
              </section>
            }
          />
        </Routes>
      </main>
      <Footer />
    </Favourites>
  );
}
