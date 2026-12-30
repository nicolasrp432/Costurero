import React, { useState, useContext, useRef } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { Phone, ArrowUpRight, Copy } from 'lucide-react';
import { ATELIER_INFO as info } from '../data/atelierData';
import { Button, Arrows, Saved, Social } from './Common';
import { asset, wrap, services, garments, contact } from './catalog';
import { useApproach, variants } from './media';
const phone = info.phoneMobile.replaceAll(' ', '');
const smsSeparator = /iPhone|iPad|iPod/.test(navigator.userAgent) ? '&' : '?';
const address = encodeURIComponent(
  'Iparragirre Kalea 1, 48970 Basauri, Bizkaia, España',
);
const directions =
  'https://www.google.com/maps/dir/?api=1&destination=' + address;
const today = () => {
  const d = new Date();
  return new Date(+d - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
};
function Details() {
  return (
    <>
      <h3>El Costurero</h3>
      <p>
        Iparragirre Kalea, 1, 2.º izquierda
        <br />
        48970 Basauri, Bizkaia
      </p>
      <a className="under" href={'tel:' + phone}>
        <Phone size={16} /> {info.phoneMobile}
      </a>
      <Social />
      <p>
        Llámanos antes de venir para confirmar el horario y acordar tu prueba.
      </p>
    </>
  );
}
export function Visit({ home = false }) {
  const [map, load] = useState(false),
    panel = useRef(),
    ready = useApproach(panel);
  const Title = home ? 'h2' : 'h1';
  return (
    <section className={'scene visit ' + (home ? '' : 'inner')} id="visita">
      <div>
        <small>{home ? '08 / ' : ''}Ubicación · Bizkaia</small>
        <Title>
          Ven a <em>Basauri.</em>
        </Title>
        <Details />
        <div className="buttons">
          <a
            className="cta"
            target="_blank"
            rel="noopener noreferrer"
            href={directions}
          >
            Cómo llegar <ArrowUpRight size={16} />
          </a>
          <Link className="under" to={home ? '/ubicacion' : '/contacto'}>
            {home ? 'Ver ubicación' : 'Solicitar cita'}
          </Link>
        </div>
      </div>
      <div
        ref={panel}
        data-deferred={(home && !ready) || undefined}
        className="map"
      >
        {map ? (
          <iframe
            title="Mapa del taller en Basauri"
            src={
              'https://maps.google.com/maps?q=' + address + '&z=17&output=embed'
            }
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div className="map-overlay">
            <small>Iparragirre Kalea · 1</small>
            <h3>Basauri</h3>
            <button className="cta light" onClick={() => load(true)}>
              Cargar mapa de Google <ArrowUpRight size={16} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
export function Contact() {
  const [p] = useSearchParams(),
    { hash } = useLocation(),
    { saved } = useContext(Saved);
  const [service, set] = useState(
    services.find((s) => s.id === p.get('servicio'))?.id ||
      (hash === '#clases' ? 'clases' : 'arreglos'),
  );
  const [name, identify] = useState(''),
    [note, edit] = useState(
      [p.get('prenda'), p.get('zona')].filter(Boolean).join(' · ') ||
        (hash === '#tracking'
          ? 'Quisiera consultar el estado de mi encargo.'
          : ''),
    );
  const [date, when] = useState(p.get('fecha') || ''),
    [include, add] = useState(false),
    [ready, prepare] = useState(false),
    [copied, mark] = useState(false);
  const msg = [
    'Hola, El Costurero.' + (name.trim() ? ' Soy ' + name.trim() + '.' : ''),
    'Quisiera consultar sobre ' +
      services.find((s) => s.id === service).title.toLowerCase() +
      '.',
    note.trim(),
    date ? 'Fecha deseada: ' + date.split('-').reverse().join('/') + '.' : '',
    include ? saved.map((i) => garments[i].name).join(', ') : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <section className="scene inner inquiry">
      <small>Contacto y citas · Basauri</small>
      <h1>
        Cuéntanos <em>tu idea.</em>
      </h1>
      <div className="split">
        <form
          onChange={() => {
            prepare(false);
            mark(false);
          }}
          onSubmit={(e) => {
            e.preventDefault();
            prepare(true);
          }}
        >
          <label>
            Servicio
            <select value={service} onChange={(e) => set(e.target.value)}>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
          </label>
          <p className="hint" aria-live="polite">
            {services.find((s) => s.id === service).tip}
          </p>
          <div className="fields">
            <label>
              Nombre (opcional)
              <input
                value={name}
                onChange={(e) => identify(e.target.value)}
                autoComplete="given-name"
                maxLength={70}
              />
            </label>
            <label>
              Fecha deseada (opcional)
              <input
                type="date"
                min={today()}
                value={date}
                onChange={(e) => when(e.target.value)}
              />
            </label>
          </div>
          <label>
            ¿Qué necesitas?
            <textarea
              rows="4"
              value={note}
              onChange={(e) => edit(e.target.value)}
              required
              maxLength={600}
              placeholder="Cuéntanos qué tienes en mente…"
            />
          </label>
          {!!saved.length && (
            <label>
              <input
                type="checkbox"
                checked={include}
                onChange={(e) => add(e.target.checked)}
              />{' '}
              Incluir mis prendas guardadas ({saved.length})
            </label>
          )}
          {!ready ? (
            <button className="cta" disabled={note.length > 0 && !note.trim()}>
              Preparar consulta <ArrowUpRight size={16} />
            </button>
          ) : (
            <div className="draft" aria-live="polite">
              <p>{msg}</p>
              <div className="buttons">
                <a
                  className="cta"
                  href={
                    'sms:' +
                    phone +
                    smsSeparator +
                    'body=' +
                    encodeURIComponent(msg)
                  }
                >
                  Abrir SMS <ArrowUpRight size={16} />
                </a>
                <button
                  type="button"
                  className="under"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(msg);
                      mark(true);
                    } catch {
                      mark('manual');
                    }
                  }}
                >
                  <Copy size={16} />
                  {copied === 'manual'
                    ? 'Selecciona y copia el texto'
                    : copied
                      ? 'Copiado'
                      : 'Copiar texto'}
                </button>
              </div>
            </div>
          )}
          <p>
            Revisa y envía el mensaje desde tu móvil. La cita queda pendiente de
            confirmación por el taller.
          </p>
        </form>
        <aside className="address">
          <small>Contacto directo</small>
          <Details />
          <Button to="/ubicacion" light>
            Ubicación y mapa
          </Button>
          <p>
            <Link className="under" to="/calendario">
              Planificar visita
            </Link>
          </p>
        </aside>
      </div>
    </section>
  );
}
const views = [
  [3, 9],
  [10, 4],
  [8, 2],
  [7, 1],
  [11, 5],
  [6, 0],
  ['hogar'],
  ['aula', 'hilos'],
];
export function Services() {
  const { hash } = useLocation();
  const at = Math.max(
    0,
    services.findIndex((s) => hash === '#' + s.id),
  );
  const s = services[at];
  return (
    <section className="scene inner services">
      <small>Servicios · Taller y academia</small>
      <h1>
        ¿Qué <em>necesitas?</em>
      </h1>
      <div className="zones center">
        {services.map((v, i) => (
          <Link
            key={v.id}
            to={'/servicios#' + v.id}
            aria-current={at === i ? 'page' : undefined}
          >
            {v.label}
          </Link>
        ))}
      </div>
      <ServiceDetail key={s.id} s={s} at={at} />
    </section>
  );
}
function ServiceDetail({ s, at }) {
  const [view, set] = useState(0);
  const options = [...views[at], s.image];
  const value = options[view],
    model = typeof value === 'number' ? garments[value] : null;
  const academy = s.id === 'clases';
  return (
    <article className="service-detail">
      <div className="service-art">
        <img
          key={view}
          decoding="async"
          sizes="(max-width:760px) 80vw, 40vw"
          srcSet={
            model
              ? variants(model.image)
              : value === 'hogar'
                ? variants(asset('hogar'))
                : undefined
          }
          className={model ? 'full-length' : ''}
          src={model?.image || (value.startsWith('/') ? value : asset(value))}
          alt={model?.name || s.title}
        />
        <div className="row">
          <span aria-live="polite">{model?.name || s.label}</span>
          <Arrows
            label="Imagen"
            index={view}
            total={options.length}
            move={(d) => set(wrap(view + d, options.length))}
          />
        </div>
      </div>
      <div>
        <small>0{at + 1} / 08</small>
        <h2>{s.title}</h2>
        <p>{s.shortDesc}</p>
        <details>
          <summary>{academy ? 'Cómo son las clases' : 'Qué incluye'}</summary>
          <ul>
            {s.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </details>
        <p className="hint">
          <small>{academy ? 'Para empezar' : 'Antes de venir'}</small>
          {s.tip}
        </p>
        <div className="buttons">
          <Button
            to={
              academy
                ? '/clases'
                : contact(s.id, model ? { prenda: model.name } : {})
            }
          >
            {academy ? 'Entrar en la academia' : 'Consultar al taller'}
          </Button>
          <Link
            className="under"
            to={
              model
                ? '/galeria?prenda=' + model.id + '#prueba'
                : academy
                  ? contact(s.id)
                  : '/ubicacion'
            }
          >
            {model
              ? 'Ver el ajuste'
              : academy
                ? 'Hacer una pregunta'
                : 'Ver ubicación'}
          </Link>
        </div>
      </div>
    </article>
  );
}
export function Bridal() {
  const salon = useRef(),
    ready = useApproach(salon, 800);
  const [i, set] = useState(0),
    [look, switchLook] = useState(0),
    g = garments[[2, 0, 4][i] + 6 * look];
  return (
    <section
      className="scene dark salon"
      id="ceremonia"
      ref={salon}
      data-deferred={!ready || undefined}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          '--beam',
          e.clientX - r.left + 'px ' + (e.clientY - r.top) + 'px',
        );
      }}
    >
      <div>
        <small>07 / Ceremonia</small>
        <h2>
          El día
          <br />
          <em>de la prueba.</em>
        </h2>
      </div>
      {ready && (
        <img
          key={g.id}
          decoding="async"
          sizes="(max-width:760px) 78vw, 40vw"
          srcSet={variants(g.image)}
          src={g.image}
          alt={g.name}
        />
      )}
      <div className="lights">
        <Arrows
          label="Estilo"
          index={look}
          total={2}
          move={() => switchLook(1 - look)}
        />
        <h3>{g.name}</h3>
        <p>
          {
            [
              'Trae los zapatos y las prendas interiores que llevarás el día de la boda.',
              'Prueba el movimiento de la falda y comprueba el largo con tus tacones.',
              'Revisa con la camisa puesta cuánto puño asoma por la manga.',
            ][i]
          }
        </p>
        <div className="buttons">
          {['Novia', 'Invitada', 'Traje'].map((n, j) => (
            <button
              key={n}
              onClick={() => set(j)}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') set(j);
              }}
              aria-pressed={i === j}
            >
              {n}
            </button>
          ))}
        </div>
        <Button light to={contact(g.service, { prenda: g.name })}>
          Consultar una prueba
        </Button>
      </div>
    </section>
  );
}

export function Calendar() {
  const [date, set] = useState(today());
  return (
    <section className="scene inner visit schedule">
      <div>
        <small>Calendario de visitas · Basauri</small>
        <h1>
          Tu próxima <em>prueba.</em>
        </h1>
        <div className="week">
          {Array.from({ length: 7 }, (_, i) => {
            const d = new Date(today() + 'T12:00:00');
            d.setDate(d.getDate() + i);
            const iso = [
              d.getFullYear(),
              String(d.getMonth() + 1).padStart(2, '0'),
              String(d.getDate()).padStart(2, '0'),
            ].join('-');
            return (
              <button
                key={iso}
                aria-label={d.toLocaleDateString('es-ES', {
                  dateStyle: 'full',
                })}
                aria-pressed={iso === date}
                onClick={() => set(iso)}
              >
                <small>
                  {d.toLocaleDateString('es-ES', { weekday: 'short' })}
                </small>
                {d.getDate()}
              </button>
            );
          })}
        </div>
        <form onSubmit={(e) => e.preventDefault()}>
          <label>
            ¿Cuándo te gustaría venir?
            <input
              type="date"
              min={today()}
              value={date}
              onChange={(e) => set(e.target.value)}
            />
          </label>
          <p>
            Indica una fecha para consultar disponibilidad. Confirma la hora con
            el taller antes de venir.
          </p>
          {date >= today() && (
            <Button to={contact('arreglos', { fecha: date })}>
              Solicitar cita
            </Button>
          )}
        </form>
      </div>
      <aside className="address">
        <Details />
        <Button light to="/ubicacion">
          Cómo llegar
        </Button>
      </aside>
    </section>
  );
}
