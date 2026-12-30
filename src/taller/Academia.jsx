import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Play, Pause, CheckCircle, Search, ArrowRight } from 'lucide-react';
import { lessons, CLASES_MODULES as modules } from '../data/clasesModules';
import { wrap, two, position, read, save } from './catalog';
import { Button, Arrows, Modal, useSwipe } from './Common';
import { conserveData } from './media';
const exercises = [
  'Repite el recorrido del hilo desde el carrete sin consultar el dibujo. Comprueba el resultado en dos capas de algodón.',
  'Cose tres líneas paralelas y rotula la tensión utilizada en cada una. Compara los dos lados de la muestra.',
  'Compara dos agujas en un retal. Anota si han quedado agujeros, frunces o puntadas saltadas.',
  'Marca un doblez de 3 cm en una muestra. Cose 10 cm a mano y comprueba a contraluz cuántas puntadas se ven por el derecho.',
  'Monta una cremallera en dos retales con una raya horizontal. Al cerrarla, comprueba que las dos marcas coinciden.',
  'Dibuja dos pinzas que resten en total 4 cm. Dóblalas, sujétalas con hilván y mide el resultado.',
  'Toma dos veces la medida de cadera. Si no coincide, revisa la altura y la tensión de la cinta.',
  'Traza la base a escala sobre papel cuadriculado. Comprueba con la regla que la flecha del hilo es paralela al orillo.',
  'Prepara una muestra de costura francesa. Ábrela y comprueba que los bordes cortados quedan ocultos.',
  'Revisa el interior de una chaqueta forrada. Localiza el pliegue de holgura y observa cómo se abre al mover los brazos.',
];
function completedLessons() {
  let legacy = [];
  try {
    legacy = JSON.parse(
      localStorage.getItem('el_costurero_completed_lessons_v1') || '[]',
    );
  } catch {}
  const ids = read('terminadas', legacy);
  return lessons
    .filter((l) => Array.isArray(ids) && ids.includes(l.id))
    .map((l) => l.id);
}
const films = [
  {
    title: 'La máquina',
    poster: lessons[0].poster,
    videoUrl: '/taller/hero-video.mp4',
    id: 'm1-c1',
  },
  ...[1, 4, 7, 9].map((n) => ({
    ...lessons[n - 1],
    poster:
      n === 1 ? '/taller/aula.webp' : lessons[{ 4: 3, 7: 6, 9: 7 }[n]].poster,
    title: modules[lessons[n - 1].module].title,
  })),
  {
    title: 'Dentro del taller',
    poster: lessons[9].poster,
    videoUrl: '/taller/atelier-story.mp4',
    id: 'm4-c2',
  },
];
function Cinema({ index, move, close }) {
  const ref = useRef(),
    press = useRef(null),
    film = films[index];
  useEffect(() => () => clearTimeout(press.current?.timer), []);
  return (
    <Modal label={film.title} close={close}>
      <div className="cinema">
        <video
          key={index}
          ref={ref}
          controls
          playsInline
          autoPlay
          muted
          src={film.videoUrl}
          poster={film.poster}
        >
          {film.number && (
            <track
              kind="captions"
              srcLang="es"
              src={'/aula/' + film.number + '.vtt'}
              label="Español"
            />
          )}
        </video>
        <div
          className="gestures"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            const p = (press.current = {
              x: e.clientX,
              y: e.clientY,
              hold: false,
            });
            p.timer = setTimeout(() => {
              p.hold = true;
              ref.current?.pause();
            }, 240);
          }}
          onPointerCancel={() => clearTimeout(press.current?.timer)}
          onPointerUp={(e) => {
            const p = press.current;
            if (!p) return;
            clearTimeout(p.timer);
            if (e.clientY - p.y > 75) return close();
            if (p.hold) ref.current.play().catch(() => {});
            else
              move(
                e.clientX <
                  e.currentTarget.getBoundingClientRect().left +
                    e.currentTarget.clientWidth / 2
                  ? -1
                  : 1,
              );
          }}
        />
        <div className="row">
          <Arrows
            index={index}
            total={films.length}
            move={move}
            label="Vídeo"
          />
          <Button light to={'/clases?leccion=' + film.id}>
            Ir a clase
          </Button>
        </div>
      </div>
    </Modal>
  );
}
export function Films() {
  const [at, set] = useState(1),
    [paused, pause] = useState(
      () =>
        conserveData() ||
        matchMedia('(prefers-reduced-motion: reduce)').matches,
    ),
    [open, show] = useState(false),
    [active, activate] = useState(false),
    root = useRef();
  const move = (d) => set((i) => wrap(i + d, films.length)),
    swipe = useSwipe((d) => {
      pause(true);
      move(d);
    });
  useEffect(() => {
    let visible = false;
    const sync = () => activate(visible && !document.hidden);
    const obs = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    obs.observe(root.current.querySelector('.carousel'));
    document.addEventListener('visibilitychange', sync);
    return () => {
      obs.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  useEffect(() => {
    if (!active || paused || open) return;
    const t = setInterval(() => move(1), 5300);
    return () => clearInterval(t);
  }, [paused, active, open]);
  return (
    <section className="scene dark films" ref={root} id="academia">
      <small>06 &nbsp; / &nbsp; Academia de costura</small>
      <h2>
        De cerca, <em>puntada a puntada.</em>
      </h2>
      <div className="carousel" {...swipe}>
        {films.map((film, i) => {
          const d = position(i, at, films.length);
          return (
            <button
              key={i}
              aria-hidden={Math.abs(d) > 2}
              aria-label={(d ? 'Ver ' : 'Reproducir ') + film.title}
              style={{
                '--d': d,
                '--a': Math.abs(d),
                pointerEvents: Math.abs(d) > 2 ? 'none' : 'auto',
                opacity: Math.abs(d) > 2 ? 0 : 1,
                zIndex: 4 - Math.abs(d),
              }}
              tabIndex={Math.abs(d) > 2 ? -1 : 0}
              onClick={() => {
                pause(true);
                d ? move(d) : show(true);
              }}
            >
              <img src={film.poster} loading="lazy" alt="" />
              {!d && active && !paused && !open && !conserveData() && (
                <video
                  poster={film.poster}
                  muted
                  playsInline
                  autoPlay
                  loop
                  src={
                    i === 0
                      ? '/taller/hero-video-preview.mp4'
                      : '/taller/atelier-story-preview.mp4#t=' +
                        [0, 4, 9, 1, 6, 0][i]
                  }
                />
              )}
              {!d && <Play size={48} fill="white" aria-hidden="true" />}
              <span>{film.title}</span>
            </button>
          );
        })}
      </div>
      <div className="row">
        <div className="buttons">
          <button
            className="round"
            aria-label={paused ? 'Reanudar carrusel' : 'Pausar carrusel'}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          <Arrows
            label="Vídeo"
            index={at}
            total={films.length}
            move={(d) => {
              pause(true);
              move(d);
            }}
          />
        </div>
        <Button to="/clases" light>
          Entrar en la academia
        </Button>
      </div>
      {open && <Cinema index={at} move={move} close={() => show(false)} />}
    </section>
  );
}
export function Academy() {
  const [params, change] = useSearchParams(),
    id = params.get('leccion') || read('ultima', 'm1-c1');
  const current = lessons.find((l) => l.id === id) || lessons[0],
    index = current.number - 1;
  const [search, filter] = useState(''),
    [completed, set] = useState(completedLessons),
    ref = useRef(),
    [speed, rate] = useState(1);
  const [playing, setPlaying] = useState(0),
    [expanded, expand] = useState(current.module);
  useEffect(() => {
    expand(current.module);
    save('ultima', current.id);
    setPlaying(0);
  }, [current]);
  const done = completed.includes(current.id);
  function mark() {
    const list = done
      ? completed.filter((x) => x !== current.id)
      : [...completed, current.id];
    save('terminadas', list);
    set(list);
  }
  function jump(t) {
    ref.current.currentTime = t;
    ref.current.play().catch(() => {});
  }
  const clean = (s) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  const q = clean(search);
  const matches = lessons.filter((l) =>
    clean(
      [
        l.title,
        modules[l.module].title,
        ...l.chapters.flatMap((c) => [c.label, c.body]),
      ].join(' '),
    ).includes(q),
  );
  function select(l) {
    change({ leccion: l.id });
  }
  const key = 'tiempo:' + current.id;
  return (
    <section className="scene inner classroom">
      <div className="class-cover">
        <small>Academia · Costura y patronaje</small>
        <h1>
          Aprende <em>a coser.</em>
        </h1>
        <p>
          Diez clases breves para practicar con las manos. Empieza por el hilo o
          ve directo a la técnica que necesitas.
        </p>
      </div>
      <a className="under mobile-syllabus" href="#temario">
        Ir al temario ↓
      </a>
      <div className="split">
        <div>
          <video
            ref={ref}
            key={current.id + params.toString()}
            src={current.videoUrl}
            preload="metadata"
            playsInline
            controls
            onLoadedMetadata={(e) => {
              const v = e.currentTarget;
              v.playbackRate = speed;
              v.currentTime =
                current.chapters[Number(params.get('capitulo')) - 1]?.time ??
                read(key, 0);
            }}
            onTimeUpdate={(e) => {
              const v = e.currentTarget;
              setPlaying(Math.floor(v.currentTime / 12));
              save(key, v.currentTime >= 35.9 ? 0 : v.currentTime);
            }}
            onEnded={() => {
              save(key, 0);
              setPlaying(2);
              if (!done) mark();
            }}
          >
            <track
              kind="captions"
              srcLang="es"
              src={'/aula/' + current.number + '.vtt'}
              label="Español"
            />
          </video>
          <div className="row tools">
            <small>Guía ilustrada · Sin audio · 00:36</small>
            <select
              aria-label="Velocidad"
              value={speed}
              onChange={(e) => {
                ref.current.playbackRate = Number(e.target.value);
                rate(Number(e.target.value));
              }}
            >
              {[0.5, 0.75, 1, 1.25, 1.5, 2].map((n) => (
                <option key={n} value={n}>
                  {n} ×
                </option>
              ))}
            </select>
          </div>
          <h3>
            {two(current.number)} · {current.title}
          </h3>
          <p>
            {current.level} · {current.materials.join(' · ')}
          </p>
          <div className="chapters">
            {current.chapters.map((c, i) => (
              <button
                key={i}
                aria-pressed={playing === i}
                onClick={() => jump(c.time)}
              >
                <b>
                  00:{two(c.time)} &nbsp; {c.label}
                </b>
                {c.body}
              </button>
            ))}
          </div>
          <p>
            <b>Para practicar</b>
            <br />
            {exercises[index]}
          </p>
          <div className="row">
            <button className="under" onClick={mark}>
              {done ? 'Marcar como pendiente' : 'Marcar como terminada'}
            </button>
            {index < 9 && (
              <button
                className="cta"
                onClick={() => select(lessons[index + 1])}
              >
                Siguiente <ArrowRight size={17} />
              </button>
            )}
          </div>
        </div>
        <aside id="temario">
          <small>Tu progreso · {completed.length} de 10</small>
          <progress max="10" value={completed.length} />
          <label className="search">
            <Search size={17} />
            <input
              aria-label="Buscar lección"
              type="search"
              value={search}
              onChange={(e) => filter(e.target.value)}
              placeholder="Buscar técnica"
            />
          </label>
          {!matches.length && <p>No hay clases con ese término.</p>}
          {modules.map((m, i) => {
            const list = matches.filter((l) => l.module === i),
              visible = !!q || expanded === i;
            return list.length ? (
              <div key={m.id} className="module">
                <button
                  aria-expanded={visible}
                  onClick={() => {
                    filter('');
                    expand(expanded === i ? -1 : i);
                  }}
                >
                  {m.title}
                  <span>{visible ? '−' : '+'}</span>
                </button>
                {visible &&
                  list.map((l) => (
                    <button
                      key={l.id}
                      className="lesson"
                      aria-pressed={current === l}
                      onClick={() => select(l)}
                    >
                      {two(l.number)} · {l.title}
                      {completed.includes(l.id) && <CheckCircle size={16} />}
                    </button>
                  ))}
              </div>
            ) : null;
          })}
          <p>Tu progreso se guarda en este navegador.</p>
          <Link className="under" to="/contacto?servicio=clases">
            Consultar sobre las clases
          </Link>
        </aside>
      </div>
    </section>
  );
}
