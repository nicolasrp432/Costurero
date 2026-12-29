import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
  garments,
  runway,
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

function Stage({ item }) {
  const ref = useRef();
  useEffect(() => {
    const node = ref.current,
      source = new Image();
    source.src = asset('seda');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      return fabric(
        node.querySelector('canvas'),
        source,
        node.querySelector('h1'),
      );
  }, []);
  return (
    <div ref={ref} className="stage" data-filter={item.filter}>
      <div className="fabric" style={{ filter: item.filter }} />
      <canvas aria-hidden="true" />
      <h1>
        <span>A tu</span> <em>medida.</em>
      </h1>
      <img
        className="model"
        fetchpriority="high"
        src={item.image}
        alt={item.name}
        draggable={false}
      />
    </div>
  );
}
export function Hero() {
  const [at, set] = useState(0),
    [next, show] = useState(null),
    root = useRef(),
    drag = useRef(null),
    motion = useRef(null);
  const [intro, dismiss] = useState(
    () =>
      !location.hash &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches &&
      !window.costureroSeen,
  );
  useEffect(() => {
    window.costureroSeen = true;
    const t = setTimeout(() => dismiss(false), 1700);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(motion.current);
    };
  }, []);
  function paint(x, dir) {
    const n = root.current;
    n.dataset.fold = dir > 0 ? x : 1 - x;
    n.style.setProperty('--cut', 100 - 100 * x + '%');
    n.dataset.dir = dir;
  }
  function finish(i, from = 0, dir = 1, commit = true) {
    if (motion.current || at === i) return;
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
      const t = Math.min(1, (now - start) / (commit ? 740 : 300));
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
  }
  function down(e) {
    if (!motion.current) {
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
      d.dir = Math.sign(dx);
      d.i = wrap(at - d.dir, runway.length);
      show(d.i);
    }
    d.xp = Math.min(1, Math.max(0, (dx * d.dir) / root.current.offsetWidth));
    paint(d.xp, d.dir);
  }
  function up() {
    const d = drag.current;
    if (d?.dir) finish(d.i, d.xp, d.dir, d.xp > 0.16);
    drag.current = null;
  }
  const item = runway[next ?? at];
  return (
    <>
      {intro && (
        <button
          className="intro"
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
          <Stage key={at} item={runway[at]} />
          {next !== null && <Stage key={next} item={runway[next]} />}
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
          onKeyDown={(e) => {
            if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
              const d = e.key === 'ArrowRight' ? 1 : -1;
              finish(wrap(at + d, runway.length), 0, -d);
            }
          }}
        >
          <div className="samples">
            {runway.map((g, i) => (
              <button
                key={g.id}
                style={{ backgroundColor: g.tint }}
                title={g.name}
                aria-label={g.name}
                aria-pressed={g.i === item.i}
                onClick={() => finish(i)}
              />
            ))}
          </div>
          <Arrows
            label="Silueta"
            index={next ?? at}
            total={runway.length}
            move={(d) => finish(wrap(at + d, runway.length), 0, -d)}
          />
          <Link
            aria-live="polite"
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
  const hover = useRef();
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
      <div className="curtains">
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
              <img
                loading="lazy"
                key={i === idx ? look : 0}
                src={
                  i === 5
                    ? g[i][idx === 5 ? look : 0]
                    : garments[g[i][i === idx ? look : 0]].image
                }
                alt=""
              />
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
  const swipe = useSwipe(change);
  return (
    <section className="scene fit" id="prueba">
      <div className="lineup" {...swipe}>
        {garments.map((item, i) => {
          const d = position(i, at, garments.length);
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
              <img alt="" loading="lazy" draggable="false" src={item.image} />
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
