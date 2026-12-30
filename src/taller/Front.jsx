import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useCallback,
} from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import {
  garments,
  runway,
  headlines,
  adjustments,
  services,
  asset,
  contact,
  wrap,
  position,
  techniques,
} from './catalog';
import { Button, Like, Arrows, useSwipe, logo } from './Common';
import { fabric } from './cloth';
import { lessons } from '../data/clasesModules';

import {
  useApproach,
  heroSizes,
  variants,
  prepareModel,
  conserveData,
} from './media';

function Stage({ item, preview = false, intro = false }) {
  const ref = useRef();
  const [lead, accent] = headlines[item.id];
  const opening = useRef(intro);
  // Ajustar cada palabra a la anchura disponible con la fuente real del dispositivo.
  useLayoutEffect(() => {
    for (const word of ref.current.querySelector('h1').children) {
      if (word.offsetWidth)
        word.style.setProperty(
          '--fit',
          parseFloat(getComputedStyle(word).fontSize) / word.offsetWidth,
        );
    }
  }, []);
  const near = useApproach(ref, 100);
  useEffect(() => {
    if (
      !near ||
      preview ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const node = ref.current,
      source = new Image();
    let free,
      cancelled = false;
    source.src = asset('seda');
    // La foto y el HTML se pintan antes de preparar las texturas.
    const init = () => {
      if (cancelled) return;
      free = fabric(
        node.querySelector('canvas'),
        source,
        node.querySelector('h1'),
      );
    };
    // Capturar las letras en su posición final, sin congelar la animación de entrada.
    const entrances =
      node.querySelector('h1').getAnimations?.({ subtree: true }) ?? [];
    Promise.all([
      source.decode(),
      ...entrances.map((animation) => animation.finished.catch(() => {})),
    ])
      .then(() => {
        if (cancelled) return;
        if (window.requestIdleCallback)
          window.requestIdleCallback(init, { timeout: 450 });
        else requestAnimationFrame(init);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      free?.();
    };
  }, [near, preview]);
  return (
    <div
      ref={ref}
      className="stage"
      data-look={item.id}
      data-opening={opening.current || undefined}
      aria-hidden={preview || undefined}
      data-filter={item.filter}
    >
      <div className="fabric" style={{ filter: item.filter }} />
      <canvas aria-hidden="true" />
      <h1>
        <span>{lead}</span> <em>{accent}</em>
      </h1>
      <img
        className="model"
        fetchpriority={preview ? 'auto' : 'high'}
        sizes={heroSizes}
        srcSet={variants(item.image)}
        decoding="async"
        width={item.id === 'traje' ? 887 : 1024}
        height={item.id === 'traje' ? 1774 : 1536}
        src={item.image}
        alt={item.name}
        draggable={false}
      />
    </div>
  );
}
function seenIntro() {
  try {
    return sessionStorage.getItem('costurero:intro') === '1';
  } catch {
    return false;
  }
}
export function Hero() {
  const [at, set] = useState(0),
    [next, show] = useState(null),
    root = useRef(),
    drag = useRef(null),
    pending = useRef(0),
    motion = useRef(null);
  const [playing, play] = useState(
    () =>
      !conserveData() &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [intro, dismiss] = useState(
    () =>
      !location.hash &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches &&
      !window.costureroSeen &&
      !seenIntro(),
  );
  useEffect(() => {
    window.costureroSeen = true;
    if (intro)
      try {
        sessionStorage.setItem('costurero:intro', '1');
      } catch {}
    const t = setTimeout(() => dismiss(false), 900);
    return () => {
      pending.current++;
      clearTimeout(t);
      cancelAnimationFrame(motion.current);
      motion.current = null;
    };
  }, []);
  useEffect(() => {
    if (conserveData() || location.hash) return;
    const timer = setTimeout(() => {
      if (root.current?.getBoundingClientRect().bottom > 0)
        prepareModel(runway[wrap(at + 1, runway.length)].image);
    }, 1000);
    return () => clearTimeout(timer);
  }, [at]);
  function paint(x, dir) {
    const n = root.current;
    n.dataset.fold = dir > 0 ? x : 1 - x;
    n.style.setProperty('--cut', 100 - 100 * x + '%');
    n.dataset.dir = dir;
  }
  const finish = useCallback(
    async (i, from = 0, dir = 1, commit = true) => {
      if (motion.current || at === i) return;
      const request = ++pending.current;
      if (commit && !from) {
        await prepareModel(runway[i].image, 'high');
        if (request !== pending.current || !root.current) return;
      }
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        if (commit) set(i);
        show(null);
        return;
      }
      show(i);
      paint(from, dir);
      let start;
      function tick(now) {
        start ??= now;
        const t = Math.min(1, (now - start) / (commit ? 520 : 230));
        const e = 0.5 - 0.5 * Math.cos(t * Math.PI);
        paint(from + ((commit ? 1 : 0) - from) * e, dir);
        if (t < 1) motion.current = requestAnimationFrame(tick);
        else {
          if (commit) set(i);
          show(null);
          root.current.dataset.fold = -1;
          motion.current = null;
        }
      }
      motion.current = requestAnimationFrame(tick);
    },
    [at],
  );
  useEffect(() => {
    if (!playing) return;
    let visible = false,
      timer;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    function sync() {
      clearTimeout(timer);
      pending.current++;
      if (reduce.matches) {
        play(false);
        return;
      }
      if (visible && !document.hidden)
        timer = setTimeout(() => {
          if (
            drag.current ||
            root.current?.querySelector('.choices a:hover, .choices a:focus')
          ) {
            sync();
            return;
          }
          finish(wrap(at + 1, runway.length), 0, -1);
        }, 7500);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.55;
        sync();
      },
      { threshold: 0.55 },
    );
    observer.observe(root.current);
    document.addEventListener('visibilitychange', sync);
    reduce.addEventListener('change', sync);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reduce.removeEventListener('change', sync);
    };
  }, [playing, at, finish]);
  function choose(i, dir = 1) {
    pending.current++;
    play(false);
    finish(i, 0, dir);
  }
  function down(e) {
    if (!motion.current) {
      pending.current++;
      drag.current = { x: e.clientX, y: e.clientY };
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  }
  function move(e) {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x,
      dy = e.clientY - d.y;
    if (!d.dir) {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
        drag.current = null;
        return;
      }
      if (Math.abs(dx) < 9) return;
      play(false);
      d.dir = Math.sign(dx);
      d.i = wrap(at - d.dir, runway.length);
      prepareModel(runway[d.i].image, 'high').then(() => {
        if (drag.current !== d) return;
        d.ready = true;
        show(d.i);
        paint(d.xp, d.dir);
      });
    }
    d.xp = Math.min(1, Math.max(0, (dx * d.dir) / root.current.offsetWidth));
    if (d.ready) paint(d.xp, d.dir);
  }
  function up() {
    const d = drag.current;
    if (d?.dir && (d.ready || d.xp > 0.16))
      finish(d.i, d.ready ? d.xp : 0, d.dir, d.xp > 0.16);
    drag.current = null;
  }
  const item = runway[next ?? at];
  return (
    <>
      {intro && (
        <button
          className="intro"
          onAnimationEnd={(e) => {
            if (e.target === e.currentTarget) dismiss(false);
          }}
          aria-label="Saltar presentación"
          onClick={() => dismiss(false)}
        >
          <img className="intro-logo" src={logo} alt="El Costurero Basauri" />
          <span className="intro-thread" />
        </button>
      )}
      <section id="inicio" ref={root}>
        <div
          className="stages"
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
        >
          <Stage key={at} item={runway[at]} intro={intro} />
          {next !== null && <Stage key={next} item={runway[next]} preview />}
        </div>
        <div className="pitch">
          <small>Costura artesanal en Basauri</small>
          <p>
            Arreglamos tus prendas favoritas.
            <br />
            Creamos las que aún imaginas.
          </p>
          <Link className="cta" to="/#servicios">
            Explorar el taller <ArrowDown size={17} />
          </Link>
        </div>
        <div
          className="choices"
          onFocus={(event) => {
            if (
              !event.target.closest('.playback') &&
              event.target.matches(':focus-visible')
            )
              play(false);
          }}
          onKeyDown={(e) => {
            if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
              const d = e.key === 'ArrowRight' ? 1 : -1;
              e.preventDefault();
              choose(wrap(at + d, runway.length), -d);
            }
          }}
        >
          <div className="samples">
            {runway.map((g, i) => (
              <button
                key={g.id}
                style={{ backgroundColor: g.tint }}
                onFocus={() => prepareModel(g.image)}
                onPointerEnter={() => {
                  if (!conserveData()) prepareModel(g.image);
                }}
                title={g.name}
                aria-label={g.name}
                aria-pressed={g.i === item.i}
                onClick={() => choose(i)}
              />
            ))}
          </div>
          <Arrows
            label="Silueta"
            index={next ?? at}
            total={runway.length}
            move={(d) => choose(wrap(at + d, runway.length), -d)}
            playback={
              <button
                type="button"
                className="playback"
                aria-label={
                  playing
                    ? 'Pausar presentación de prendas'
                    : 'Reanudar presentación de prendas'
                }
                onClick={() => {
                  pending.current++;
                  play(!playing);
                }}
              >
                {playing ? (
                  <Pause size={14} fill="currentColor" />
                ) : (
                  <Play size={14} fill="currentColor" />
                )}
              </button>
            }
          />
          <Link
            aria-live={playing ? 'off' : 'polite'}
            to={contact(item.service, { prenda: item.name })}
          >
            {item.name}
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </section>
      <Ribbon />
    </>
  );
}
function Ribbon() {
  const ref = useRef();
  useEffect(() => {
    const el = ref.current,
      p = el.querySelector('path'),
      txt = el.querySelector('textPath');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let id,
      active = false,
      t = 0;
    const x = Array(49).fill(0),
      v = x.slice();
    function draw() {
      if (!active) return;
      const d = x
        .map((y, i) => {
          v[i] =
            v[i] * 0.88 -
            y * 0.06 +
            ((x[i - 1] || 0) + (x[i + 1] || 0) - 2 * y) * 0.24;
          x[i] += v[i];
          return (
            (i ? 'L' : 'M') +
            i * 50 +
            ' ' +
            (34 +
              Math.max(-15, Math.min(15, y)) +
              Math.sin(t / 45 + i * 0.44) * 3)
          );
        })
        .join('');
      p.setAttribute('d', d);
      txt.setAttribute('startOffset', -((t++ * 0.55) % 1200));
      id = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([e]) => {
      active = e.isIntersecting;
      cancelAnimationFrame(id);
      if (active) draw();
    });
    observer.observe(el);
    el.onpointermove = (e) => {
      v[Math.round((e.offsetX / el.clientWidth) * 48)] -= 3;
    };
    return () => {
      active = false;
      cancelAnimationFrame(id);
      observer.disconnect();
    };
  }, []);
  return (
    <svg
      ref={ref}
      aria-hidden="true"
      className="ticker"
      viewBox="0 0 2400 56"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <path id="hilo" d="M0 34H2400" />
      </defs>
      <text>
        <textPath
          href="#hilo"
          textLength="4800"
          lengthAdjust="spacingAndGlyphs"
        >
          {'ARREGLOS   ✧   CONFECCIÓN A MEDIDA   ✧   NOVIA E INVITADA   ✧   ABRIGOS   ✧   UNIFORMES   ✧   TEXTIL HOGAR   ✧   ACADEMIA   ✧   '.repeat(
            4,
          )}
        </textPath>
      </text>
    </svg>
  );
}
export function Curtains() {
  const [idx, set] = useState(0),
    [look, change] = useState(0);
  function select(i) {
    if (i !== idx) {
      set(i);
      change(0);
    }
  }
  const hover = useRef(),
    windows = useRef();
  const near = useApproach(windows, 100);
  useEffect(() => () => clearTimeout(hover.current), []);
  const panels = [
    'Arreglos',
    'A medida',
    'Ceremonia',
    'Abrigos',
    'Uniformes',
    'Hogar',
  ];
  const ids = [0, 1, 2, 3, 4, 6],
    g = [
      [3, 9],
      [10, 4],
      [8, 2, 6, 0],
      [7, 1],
      [11, 5],
      [asset('hogar'), services[6].image],
    ],
    s = services[idx === 2 && look >= 2 ? 5 : ids[idx]];
  return (
    <section className="scene" id="servicios">
      <small>01 &nbsp; / &nbsp; El taller</small>
      <h2>
        ¿Qué quieres <em>coser?</em>
      </h2>
      <div className="curtains" ref={windows}>
        {panels.map((label, i) => (
          <button
            key={label}
            aria-pressed={idx === i}
            onPointerLeave={() => clearTimeout(hover.current)}
            onClick={() => {
              clearTimeout(hover.current);
              select(i);
            }}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse')
                hover.current = setTimeout(() => select(i), 150);
            }}
          >
            <span className="window">
              {(near || idx === i) && (
                <CurtainPhoto
                  src={
                    i === 5
                      ? g[i][idx === 5 ? look : 0]
                      : garments[g[i][i === idx ? look : 0]].image
                  }
                  open={idx === i}
                />
              )}
              <Drape open={idx === i} />
            </span>
            {label}
          </button>
        ))}
      </div>
      <div className="row desc">
        <div className="variants">
          <span aria-live="polite">
            {idx === 5
              ? ['Cortinas y cojines', 'Textiles a medida'][look]
              : garments[g[idx][look]].name}
          </span>
          <Arrows
            label="Opción"
            index={look}
            total={g[idx].length}
            move={(d) => change(wrap(look + d, g[idx].length))}
          />
        </div>
        <p aria-live="polite">{s.shortDesc}</p>
        <div className="buttons">
          <Link className="under" to={'/servicios#' + s.id}>
            Ver detalles
          </Link>
          <Button
            to={contact(
              s.id,
              idx === 5 ? {} : { prenda: garments[g[idx][look]].name },
            )}
          >
            Consultar
          </Button>
        </div>
      </div>
    </section>
  );
}

function CurtainPhoto({ src, open }) {
  return (
    <img
      loading="lazy"
      decoding="async"
      fetchpriority={open ? 'auto' : 'low'}
      sizes="(max-width:760px) 29vw, 23vw"
      srcSet={variants(src)}
      src={src}
      alt=""
    />
  );
}
// Each ring of fabric follows the neighbouring rings with a delay below the tie.
function Drape({ open }) {
  const ref = useRef(),
    state = useRef(
      Array.from({ length: 15 }, () => ({ x: open ? 1 : 0, v: 0 })),
    );
  useEffect(() => {
    const el = ref.current,
      rows = state.current;
    let id,
      prev = 0;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function frame(t) {
      if (t - prev < 14 && !still) {
        id = requestAnimationFrame(frame);
        return;
      }
      prev = t;
      let energy = 0;
      const edge = rows.map(({ x, v }, i) => {
        const h = i / (rows.length - 1);
        const spring = 0.105 - 0.068 * h;
        const lap = (rows[i - 1]?.x ?? x) + (rows[i + 1]?.x ?? x) - 2 * x;
        const speed = still
          ? 0
          : 0.78 * v + spring * (Number(open) - x) + 0.19 * lap;
        const pos = still ? Number(open) : x + speed;
        rows[i] = { v: speed, x: pos };
        energy += Math.abs(speed) + Math.abs(pos - Number(open));
        const width = 1 - pos * (0.38 + 0.51 * Math.sin(h * 2.17));
        return Math.max(0.045, width) * 100 + '% ' + h * 100 + '%';
      });
      el.style.setProperty(
        '--edge',
        'polygon(0 0,' + edge.join(',') + ',0 100%)',
      );
      el.style.setProperty('--pleat', (1 - 0.63 * rows[8].x) * 100 + '%');
      if (energy > 0.002) id = requestAnimationFrame(frame);
    }
    frame(performance.now());
    return () => cancelAnimationFrame(id);
  }, [open]);
  return (
    <span className="drape" ref={ref}>
      <i />
      <i />
    </span>
  );
}
export function Fitting({ initial = 0 }) {
  const chapters = [
    [0, 1, 1],
    [0, 0, 1],
    [0, 2, 2],
    [1, 0, 2],
    [0, 1, 0],
    [0, 0, 0],
    [0, 1, 1],
    [0, 1, 0],
    [0, 1, 2],
    [1, 0, 2],
    [0, 1, 0],
    [0, 0, 0],
  ];
  const [at, set] = useState(initial),
    [zone, pick] = useState(null);
  const g = garments[at],
    j = zone ?? 0,
    l = lessons.find((x) => x.id === techniques[at][j]);
  function change(i) {
    pick(null);
    set(wrap(at + i, garments.length));
  }
  const chapter = chapters[at][j];
  const swipe = useSwipe(change),
    line = useRef();
  const ready = useApproach(line);
  return (
    <section className="scene fit" id="prueba">
      <div className="lineup" {...swipe} ref={line}>
        {garments.map((item, i) => {
          const d = position(i, at, garments.length);
          if (Math.abs(d) > 3) return null;
          const [x, y] = g.points[j];
          return (
            <button
              key={i}
              style={{
                '--d': d,
                '--a': Math.abs(d),
                zIndex: 5 - Math.abs(d),
                pointerEvents:
                  Math.abs(d) > 2 || (d && zone !== null) ? 'none' : 'auto',
                opacity: Math.abs(d) > 2 || (d && zone !== null) ? 0 : 1,
                transform:
                  !d && zone !== null
                    ? 'translate(' +
                      (50 - x) * 2.1 +
                      '%,' +
                      (50 - y) * 2.1 +
                      '%) scale(2.1)'
                    : undefined,
              }}
              tabIndex={Math.abs(d) > 2 || (d && zone !== null) ? -1 : 0}
              onClick={() => (d ? change(d) : pick(null))}
              aria-label={d ? item.name : 'Ver prenda completa'}
            >
              {ready && (
                <img
                  alt=""
                  decoding="async"
                  sizes={
                    zone !== null && !d
                      ? '85vw'
                      : '(max-width:760px) 49vw, 30vw'
                  }
                  srcSet={variants(item.image)}
                  draggable="false"
                  src={item.image}
                />
              )}
            </button>
          );
        })}
        {zone === null &&
          g.points.map(([x, y], i) => (
            <button
              className="pin"
              key={g.zones[i]}
              style={{ left: 50 + (x - 50) * 0.64 + '%', top: y + '%' }}
              onClick={() => pick(i)}
              aria-label={'Acercar ' + g.zones[i]}
              title={g.zones[i]}
            />
          ))}
      </div>
      <div>
        <small>02 &nbsp; / &nbsp; La prueba</small>
        <h2>
          Al <em>detalle.</em>
        </h2>
        <div className="row">
          <h3>{g.name}</h3>
          <Like i={at} />
        </div>
        <div className="zones">
          {g.zones.map((z, i) => (
            <button
              onClick={() => pick(i)}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') pick(i);
              }}
              aria-pressed={zone === i}
              key={z}
            >
              {z}
            </button>
          ))}
        </div>
        {zone !== null && (
          <button className="under" onClick={() => pick(null)}>
            Ver prenda completa
          </button>
        )}
        <p>
          {zone === null
            ? 'Toca un punto de la prenda para ver qué ajustamos durante la prueba.'
            : adjustments[g.id][j]}
        </p>
        <div className="buttons">
          <Button
            to={contact(g.service, {
              prenda: g.name,
              zona: zone === null ? '' : g.zones[j],
            })}
          >
            Pedir ajuste
          </Button>
          <Link
            className="under"
            to={'/clases?leccion=' + l.id + '&capitulo=' + (chapter + 1)}
          >
            Aprender la técnica
          </Link>
        </div>
        <Arrows
          label="Prenda"
          index={at}
          total={garments.length}
          move={change}
        />
      </div>
    </section>
  );
}
