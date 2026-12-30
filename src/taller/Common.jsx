import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Heart,
  Instagram,
  Menu,
  X,
  MapPin,
  Phone,
} from 'lucide-react';
import { fabric } from './cloth';
import { garments, read, save, two } from './catalog';
import { ATELIER_INFO as info } from '../data/atelierData';
export const Saved = createContext(null);
export function Favourites({ children }) {
  const [saved, set] = useState(() => {
    const entries = read('guardadas', []);
    return Array.isArray(entries)
      ? entries.filter((i) => Number.isInteger(i) && garments[i])
      : [];
  });
  function toggle(i) {
    const value = saved.includes(i)
      ? saved.filter((v) => v !== i)
      : [...saved, i];
    set(value);
    save('guardadas', value);
  }
  return <Saved.Provider value={{ saved, toggle }}>{children}</Saved.Provider>;
}
export function Like({ i }) {
  const { saved, toggle } = useContext(Saved);
  return (
    <button
      className="round"
      aria-label={'Guardar ' + garments[i].name}
      aria-pressed={saved.includes(i)}
      onClick={() => toggle(i)}
    >
      <Heart size={18} fill={saved.includes(i) ? 'currentColor' : 'none'} />
    </button>
  );
}
export function Button({ to, children, light = false, ...props }) {
  return (
    <Link className={'cta' + (light ? ' light' : '')} to={to} {...props}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
export function Arrows({ move, index, total, label, playback }) {
  return (
    <div className="arrows">
      <button
        className="round"
        aria-label={label + ' anterior'}
        onClick={() => move(-1)}
      >
        <ArrowLeft size={17} />
      </button>
      <span aria-live={playback ? 'off' : 'polite'}>
        {two(index + 1)} / {two(total)}
      </span>
      {playback}
      <button
        className="round"
        aria-label={label + ' siguiente'}
        onClick={() => move(1)}
      >
        <ArrowRight size={17} />
      </button>
    </div>
  );
}
export function Modal({ close, children, label }) {
  const ref = useRef();
  useEffect(() => {
    const d = ref.current;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="modal-body">
        <button aria-label="Cerrar" className="round close" onClick={close}>
          <X size={20} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
export function useSwipe(move) {
  const start = useRef(null),
    ignore = useRef(false);
  return {
    onPointerDown(e) {
      if (!e.isPrimary || e.button !== 0) return;
      ignore.current = false;
      start.current = { x: e.clientX, y: e.clientY };
    },
    onPointerMove(e) {
      const p = start.current;
      if (!p) return;
      const dx = e.clientX - p.x,
        dy = e.clientY - p.y;
      if (!p.dragging && Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
        start.current = null;
        return;
      }
      if (Math.abs(dx) > 10) {
        p.dragging = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.style.translate =
          Math.max(-90, Math.min(90, dx * 0.42)) + 'px 0';
      }
    },
    onPointerUp(e) {
      const p = start.current;
      if (p && p.dragging) {
        ignore.current = true;
        const dx = e.clientX - p.x;
        if (Math.abs(dx) > 40) move(dx > 0 ? -1 : 1);
      }
      start.current = null;
      e.currentTarget.style.translate = '';
    },
    onPointerCancel(e) {
      start.current = null;
      e.currentTarget.style.translate = '';
    },
    onClickCapture(e) {
      if (ignore.current && e.detail) {
        e.stopPropagation();
        ignore.current = false;
      }
    },
    onDragStart(e) {
      e.preventDefault();
    },
  };
}
const nav = [
  ['/', 'Inicio'],
  ['/servicios', 'Servicios'],
  ['/galeria', 'Galería'],
  ['/clases', 'Academia'],
  ['/ubicacion', 'Ubicación'],
];
const more = [
  ['/nosotros', 'Nuestro taller'],
  ['/proceso', 'Cómo trabajamos'],
  ['/calendario', 'Planificar visita'],
  ['/#perchero', 'El perchero'],
  ['/#ceremonia', 'Ceremonia'],
];
export const logo = '/el-costurero-basauri.svg';
export function Social({ compact = false }) {
  return (
    <a
      className={compact ? 'social icon-only' : 'social under'}
      href="https://www.instagram.com/elcosturerobasauri/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Instagram de El Costurero Basauri"
    >
      <Instagram size={compact ? 20 : 17} strokeWidth={1.6} />
      {!compact && '@elcosturerobasauri'}
    </a>
  );
}
export function Brand({ stacked = false }) {
  return (
    <Link className="brand" to="/" aria-label="El Costurero Basauri · Inicio">
      {stacked ? (
        <svg viewBox="52 91 396 302" width="128" aria-hidden="true">
          <image href={logo} width="500" height="500" />
        </svg>
      ) : (
        <>
          <svg viewBox="96 96 308 199" width="68" aria-hidden="true">
            <image href={logo} width="500" height="500" />
          </svg>
          <svg viewBox="56 309 388 78" width="151" aria-hidden="true">
            <image href={logo} width="500" height="500" />
          </svg>
        </>
      )}
    </Link>
  );
}
export function Header() {
  const [open, setOpen] = useState(false),
    [drop, expand] = useState(false),
    [raised, setRaised] = useState(false);
  const { saved } = useContext(Saved),
    location = useLocation(),
    trigger = useRef(),
    box = useRef();
  useEffect(() => {
    setOpen(false);
    expand(false);
  }, [location]);
  useEffect(() => {
    const scroll = () => setRaised(window.scrollY > 35);
    const outside = (e) => {
      if (!box.current?.contains(e.target)) expand(false);
    };
    const key = (e) => {
      if (e.key === 'Escape' && drop) {
        expand(false);
        trigger.current?.focus();
      }
    };
    scroll();
    window.addEventListener('scroll', scroll);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('scroll', scroll);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', key);
    };
  }, [drop]);
  return (
    <>
      <a href="#main" className="skip">
        Saltar al contenido
      </a>
      <header className={'topbar ' + (raised ? 'lift' : '')}>
        <Brand />
        <nav aria-label="Principal">
          <div ref={box} className="nav-family">
            <button
              ref={trigger}
              aria-expanded={drop}
              onClick={() => expand(!drop)}
              className={
                more.some(([url]) => url === location.pathname) ? 'active' : ''
              }
            >
              El taller <ChevronDown size={14} />
            </button>
            {drop && (
              <div className="subnav">
                {more.map(([url, label]) => (
                  <Link key={url} to={url}>
                    {label}
                    <ArrowUpRight size={15} />
                  </Link>
                ))}
              </div>
            )}
          </div>
          {nav.slice(1).map(([url, label]) => (
            <NavLink
              key={url}
              to={url}
              className={({ isActive }) =>
                isActive ||
                (url === '/clases' && location.pathname === '/academia')
                  ? 'active'
                  : ''
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <Social compact />
        <Link
          to="/galeria?filtro=Guardadas"
          className="heart"
          aria-label={'Prendas guardadas, ' + saved.length}
        >
          <Heart size={20} strokeWidth={1.5} />
          {saved.length > 0 && <b key={saved.length}>{saved.length}</b>}
        </Link>
        <Button to="/contacto">Contacto</Button>
        <button
          aria-expanded={open}
          aria-label="Abrir menú"
          className="menu"
          onClick={() => setOpen(!open)}
        >
          <Menu />
        </button>
      </header>
      {open && (
        <Modal close={() => setOpen(false)} label="Menú">
          <div className="menu-panel">
            <Brand stacked />
            {[...nav, ['/contacto', 'Contacto'], ...more].map(
              ([url, label]) => (
                <Link key={url} to={url} onClick={() => setOpen(false)}>
                  {label}
                  <ArrowUpRight size={18} />
                </Link>
              ),
            )}
            <Social />
          </div>
        </Modal>
      )}
    </>
  );
}
export function Footer() {
  const ref = useRef();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const footer = ref.current;
    let free;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || free) return;
        const img = new Image();
        img.src = '/taller/seda.webp';
        free = fabric(
          footer.querySelector('canvas'),
          img,
          footer.querySelector('.signature'),
        );
      },
      { rootMargin: '160px' },
    );
    obs.observe(footer);
    return () => {
      obs.disconnect();
      free?.();
    };
  }, []);
  return (
    <footer
      className="end"
      ref={ref}
      data-filter="grayscale(.4) sepia(.24) brightness(.21)"
    >
      <canvas aria-hidden="true" />
      <Link to="/" className="signature">
        <span>El Costurero</span>
      </Link>
      <div className="foot-cols">
        <div>
          <small>El taller · Basauri</small>
          <Link to="/ubicacion">
            <MapPin size={16} /> Iparragirre Kalea, 1 · 2.º izq.
          </Link>
          <a href={'tel:' + info.phoneMobile.replaceAll(' ', '')}>
            <Phone size={16} /> {info.phoneMobile}
          </a>
          <Social />
        </div>
        <div>
          <small>Descubre</small>
          <Link to="/nosotros">Nuestro taller</Link>
          {nav.slice(1, 4).map(([url, l]) => (
            <Link key={url} to={url}>
              {l}
            </Link>
          ))}
        </div>
        <div>
          <small>Tu visita</small>
          <Link to="/calendario">Planificar visita</Link>
          <Link to="/contacto">Contacto</Link>
          <Link to="/ubicacion">Cómo llegar</Link>
        </div>
        <div>
          <small>Aprende a coser</small>
          <Button light to="/clases">
            Ir a mi clase
          </Button>
        </div>
      </div>
      <p>
        © El Costurero · Basauri, Bizkaia &nbsp; / &nbsp; Imágenes de campaña
        creadas con IA.
      </p>
    </footer>
  );
}
