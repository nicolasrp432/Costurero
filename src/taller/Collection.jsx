import React, { useEffect, useRef, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { garments, wrap, position, asset, contact } from './catalog';
import { Button, Arrows, Like, Modal, Saved, useSwipe } from './Common';
import { STORY_SCENES as story } from '../data/atelierData';
import { useApproach, variants } from './media';
const steps = ['Medir', 'Cortar', 'Probar', 'Hilvanar', 'Coser', 'Entregar'];
export function Tape() {
  const [at, set] = useState(0),
    ref = useRef(),
    offset = useRef(0);
  const near = useApproach(ref, 900);
  useEffect(() => {
    if (!near) return;
    const canvas = ref.current,
      ctx = canvas.getContext('2d');
    let disposed = false;
    const images = story.map((s) => {
      const im = new Image();
      im.src = s.image;
      return im;
    });
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible = false,
      id,
      loaded = false,
      x = 0,
      start = null;
    const width = 550,
      height = 590;
    const strip = document.createElement('canvas');
    strip.width = width * 6;
    strip.height = height;
    const g = strip.getContext('2d');
    Promise.all(images.map((im) => im.decode().catch(() => null))).then(() => {
      if (disposed) return;
      g.fillStyle = '#634c35';
      g.fillRect(0, 0, strip.width, height);
      images.forEach((im, i) => {
        const left = i * width + 20;
        g.strokeStyle = '#edd3a3';
        g.lineWidth = 3;
        g.strokeRect(left, 56, width - 40, height - 112);
        if (im.naturalWidth) {
          const w = width - 56,
            h = height - 128,
            r = Math.min(im.width / w, im.height / h);
          g.drawImage(
            im,
            (im.width - w * r) / 2,
            (im.height - h * r) / 2,
            w * r,
            h * r,
            left + 8,
            64,
            w,
            h,
          );
        }
        for (let j = 0; j < 50; j++) {
          const a = i * width + j * 11;
          g.fillStyle = '#edd3a3';
          g.fillRect(a, 0, 2, j % 5 ? 13 : 30);
          g.fillRect(a, height - 20, 2, j % 5 ? 20 : 36);
        }
        g.font = '20px monospace';
        g.fillText(
          '0' + (i + 1) + '   /   ' + steps[i].toUpperCase(),
          left + 4,
          height - 22,
        );
      });
      images.length = 0;
      loaded = true;
      sync();
    });
    let lastDraw = 0;
    function draw(time) {
      if (!visible || !loaded) return;
      if (!reduced || start || Math.abs(offset.current - x) > 0.001)
        id = requestAnimationFrame(draw);
      // Reduce el trabajo de la ondulación en reposo sin limitar el arrastre.
      if (
        !reduced &&
        !start &&
        Math.abs(offset.current - x) < 0.001 &&
        time - lastDraw < 31
      )
        return;
      lastDraw = time;
      const W = canvas.width,
        H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      x += (offset.current - x) * (start || reduced ? 1 : 0.13);
      const length = Math.min(W * 0.71, H * 0.91),
        sway = reduced ? 0 : time * 0.00055;
      for (let i = 0; i < W; i += 3) {
        const a = (i - W / 2) / length,
          phase = a * 2.7 + 0.3 * Math.sin(sway);
        const h = length * (0.85 + 0.08 * Math.cos(phase));
        const y = (H - h) * 0.5 - H * 0.12 * Math.sin(phase);
        const sx = wrap((a + x + 0.5) * width, strip.width);
        ctx.drawImage(
          strip,
          sx,
          0,
          Math.min((3 * width) / length + 0.5, strip.width - sx),
          height,
          i,
          y,
          3.8,
          h,
        );
        ctx.fillStyle = 'rgba(20,6,0,' + (0.14 - 0.14 * Math.cos(phase)) + ')';
        ctx.fillRect(i, y, 3, h);
      }
    }
    function sync() {
      cancelAnimationFrame(id);
      if (visible) id = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    const ro = new ResizeObserver(() => {
      const scale = Math.min(1.35, 2000 / canvas.clientWidth);
      canvas.width = canvas.clientWidth * scale;
      canvas.height = canvas.clientHeight * scale;
      sync();
    });
    ro.observe(canvas);
    canvas.onpointerdown = (e) => {
      canvas.setPointerCapture(e.pointerId);
      start = { x: e.clientX, from: offset.current };
      sync();
    };
    canvas.onpointermove = (e) => {
      if (start)
        offset.current =
          start.from +
          (start.x - e.clientX) /
            Math.min(canvas.clientWidth * 0.71, canvas.clientHeight * 0.91);
    };
    canvas.onpointerup = canvas.onpointercancel = () => {
      start = null;
      offset.current = Math.round(offset.current);
      set(wrap(offset.current, 6));
      sync();
    };
    canvas.redraw = sync;
    return () => {
      visible = false;
      disposed = true;
      canvas.redraw =
        canvas.onpointerdown =
        canvas.onpointerup =
        canvas.onpointercancel =
        canvas.onpointermove =
          null;
      ro.disconnect();
      observer.disconnect();
      cancelAnimationFrame(id);
    };
  }, [near]);
  return (
    <section className="scene dark tape" id="proceso">
      <small>03 &nbsp; / &nbsp; De la tiza a la entrega</small>
      <h2>
        El hilo <em>del oficio.</em>
      </h2>
      <canvas
        ref={ref}
        aria-label="Cinta del proceso. Usa las flechas para cambiar de paso."
      />
      <div className="row">
        <div aria-live="polite">
          <h3>{steps[at]}</h3>
          <p>{story[at].text}</p>
        </div>
        <Arrows
          index={at}
          total={6}
          move={(d) => {
            offset.current = Math.round(offset.current) + d;
            set(wrap(offset.current, 6));
            ref.current.redraw?.();
          }}
          label="Paso"
        />
      </div>
    </section>
  );
}
function Compare() {
  const [pos, set] = useState(52);
  return (
    <div>
      <div className="compare" style={{ '--split': pos + '%' }}>
        <div />
        <span>Antes</span>
        <span>Después</span>
        <b>↔</b>
        <input
          type="range"
          min="0"
          max="100"
          value={pos}
          onChange={(e) => set(e.target.value)}
          aria-label="Comparar largo del pantalón"
        />
      </div>
      <small>Recreación ilustrativa del ajuste</small>
    </div>
  );
}
function Piece({ i, close, open }) {
  const g = garments[i],
    alternative = garments[(i + 6) % garments.length];
  const [detail, toggle] = useState(false);
  return (
    <Modal close={close} label={g.name}>
      <div className="piece">
        {i === 3 && detail ? (
          <Compare />
        ) : (
          <div className="piece-img">
            {detail ? (
              <img src={g.image} alt={g.name} />
            ) : (
              <div
                className="hanger"
                style={{
                  backgroundImage: i > 5 ? 'url(/taller/riel.webp)' : undefined,
                  backgroundPosition:
                    (i % 3) * 50 + '% ' + Math.floor((i % 6) / 3) * 100 + '%',
                }}
              />
            )}
          </div>
        )}
        <div>
          <small>Perchero · {g.group}</small>
          <h3>{g.name}</h3>
          <button className="under" onClick={() => toggle(!detail)}>
            {detail
              ? 'Volver a la percha'
              : i === 3
                ? 'Comparar antes y después'
                : 'Ver en modelo'}
          </button>
          <p>
            Trae la prenda al taller. En la prueba podemos revisar estas tres
            zonas.
          </p>
          <p className="zone-names">{g.zones.join(' · ')}</p>
          <div className="buttons">
            <Button to={contact(g.service, { prenda: g.name })}>
              Consultar
            </Button>
            <Like i={i} />
          </div>
          <Link className="under" to={'/galeria?prenda=' + g.id + '#prueba'}>
            Explorar los detalles
          </Link>
          <br />
          <button className="under" onClick={() => open(alternative.i)}>
            Otra opción · {alternative.name}
          </button>
        </div>
      </div>
    </Modal>
  );
}
export function Gallery({ standalone, initial = 'Todas' }) {
  const { saved } = useContext(Saved),
    [filter, choose] = useState(initial),
    [page, set] = useState(0),
    [piece, open] = useState(null);
  const gallery = useRef(),
    near = useApproach(gallery);
  const list = garments.filter(
    (g) =>
      filter === 'Todas' ||
      (filter === 'Guardadas' ? saved.includes(g.i) : g.group === filter),
  );
  const n = list.length,
    at = wrap(page, n || 1);
  const move = (d) => set((p) => p + d),
    swipe = useSwipe(move);
  return (
    <section ref={gallery} className="scene arc" id="galeria">
      <small>
        {standalone
          ? 'Colección · El Costurero'
          : '04 / Galería de inspiración'}
      </small>
      <h2>
        Encuentra <em>tu prenda.</em>
      </h2>
      <div className="zones">
        {['Todas', 'Diario', 'Ceremonia', 'Guardadas'].map((f) => (
          <button
            key={f}
            onClick={() => {
              choose(f);
              set(0);
            }}
            aria-pressed={filter === f}
          >
            {f}
          </button>
        ))}
      </div>
      {n && standalone ? (
        <div className="lookbook">
          {list.map((g) => (
            <article key={g.id}>
              <button aria-label={'Abrir ' + g.name} onClick={() => open(g.i)}>
                <i style={{ filter: g.filter }} />
                <img
                  decoding="async"
                  sizes="(max-width:760px) 42vw, 29vw"
                  srcSet={variants(g.image)}
                  src={g.image}
                  loading="lazy"
                  alt=""
                />
                <span>{g.name}</span>
              </button>
              <Like i={g.i} />
            </article>
          ))}
        </div>
      ) : n ? (
        <>
          <div className="carousel" {...swipe}>
            {list.map((g, i) => {
              const d = position(i, at, n);
              if (Math.abs(d) > 3) return null;
              return (
                <button
                  aria-label={'Abrir ' + g.name}
                  key={g.id}
                  style={{
                    '--d': d,
                    '--a': Math.abs(d),
                    zIndex: 5 - Math.abs(d),
                    pointerEvents: Math.abs(d) > 2 ? 'none' : 'auto',
                    opacity: Math.abs(d) > 2 ? 0 : 1,
                  }}
                  tabIndex={Math.abs(d) > 2 ? -1 : 0}
                  onClick={() => (d ? move(d) : open(g.i))}
                >
                  <i style={{ filter: g.filter }} />
                  {near && (
                    <img
                      decoding="async"
                      sizes="(max-width:760px) 55vw, 24vw"
                      srcSet={variants(g.image)}
                      src={g.image}
                      alt=""
                      draggable="false"
                    />
                  )}
                  <span>
                    {g.name} <strong>+</strong>
                  </span>
                </button>
              );
            })}
          </div>
          <div className="buttons center">
            {n > 1 && (
              <Arrows index={at} total={n} move={move} label="Modelo" />
            )}
            <Like i={list[at].i} />
          </div>
        </>
      ) : (
        <p className="empty">
          Guarda una prenda con el corazón para encontrarla aquí.
        </p>
      )}
      {piece !== null && (
        <Piece open={open} key={piece} i={piece} close={() => open(null)} />
      )}
    </section>
  );
}
export function Rack() {
  const [collection, pick] = useState(0);

  const ref = useRef(),
    [piece, open] = useState(null);
  const near = useApproach(ref, 850),
    row = garments.slice(collection * 6, collection * 6 + 6);
  useEffect(() => {
    if (!near) return;
    const root = ref.current,
      canvas = root.querySelector('canvas'),
      ctx = canvas.getContext('2d'),
      image = new Image();
    let frame,
      moving = false,
      visible = false,
      prev = 0;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const chain = Array.from({ length: 6 }, () =>
      Array.from({ length: 10 }, () => ({ x: 0, v: 0 })),
    );
    const step = () => {
      chain.forEach((points, i) =>
        points.forEach((p, j) => {
          if (!j) return;
          const above = points[j - 1].x,
            below = points[j + 1]?.x ?? p.x;
          const left = chain[i - 1]?.[j].x ?? 0,
            right = chain[i + 1]?.[j].x ?? 0;
          p.v =
            p.v * 0.94 +
            (above - p.x) * 0.24 +
            (below - p.x) * 0.12 -
            0.018 * p.x +
            0.13 *
              (Math.max(0, left - p.x - 0.03) +
                Math.min(0, right - p.x + 0.03));
        }),
      );
      chain.forEach((row) =>
        row.forEach((p) => (p.x = Math.min(0.3, Math.max(-0.3, p.x + p.v)))),
      );
    };
    function render(t) {
      if (!visible || !image.naturalWidth) return;
      if (moving && t - prev < 15) {
        frame = requestAnimationFrame(render);
        return;
      }
      prev = t;
      if (moving) {
        step();
        moving = chain.some((row) =>
          row.some((p) => Math.abs(p.v) > 0.0001 || Math.abs(p.x) > 0.0003),
        );
        if (moving) frame = requestAnimationFrame(render);
      }
      const w = canvas.width,
        h = canvas.height,
        s = w / 7.6;
      ctx.clearRect(0, 0, w, h);
      chain.forEach((points, i) => {
        const size = h * 0.97,
          startX = s * (i + 1.3) - size / 2;
        for (let j = 0; j < 9; j++) {
          const dx = points[j].x * size,
            skew = (points[j + 1].x - points[j].x) * 9;
          ctx.setTransform(1, 0, skew, 1, startX + dx, (j * size) / 9);
          ctx.drawImage(
            image,
            (i % 3) * 512,
            Math.floor(i / 3) * 512 + (j * 512) / 9,
            512,
            512 / 9,
            0,
            0,
            size,
            size / 9 + 1,
          );
        }
      });
      ctx.resetTransform();
    }
    function sync() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    }
    image.onload = sync;
    image.src = asset(collection ? 'riel' : 'perchas');
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    const ro = new ResizeObserver(() => {
      canvas.width = root.clientWidth * 1.5;
      canvas.height = root.clientHeight * 1.5;
      sync();
    });
    ro.observe(root);
    root.onpointermove = (e) => {
      if (still) return;
      const r = root.getBoundingClientRect(),
        x = ((e.clientX - r.left) / r.width) * 7.6 - 1.3;
      const i = Math.round(x);
      if (!chain[i]) return;
      if (!moving) {
        moving = true;
        sync();
      }
      chain[i].forEach((p, j) => {
        if (j)
          p.v +=
            (Math.min(
              0.026,
              Math.max(-0.026, (e.movementX || x - i) * 0.0018),
            ) *
              j) /
            9;
      });
    };
    return () => {
      root.onpointermove = null;
      image.onload = null;
      visible = false;
      observer.disconnect();
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [collection, near]);
  return (
    <section className="scene rack" id="perchero">
      <small>05 &nbsp; / &nbsp; El perchero</small>
      <h2>
        ¿Qué tienes <em>en el armario?</em>
      </h2>
      <p>
        Desliza las perchas y elige una prenda para ver cómo podemos ajustarla.
      </p>
      <div className="zones center">
        {['Esenciales', 'Nuevas siluetas'].map((l, i) => (
          <button
            key={i}
            aria-pressed={i === collection}
            onClick={() => pick(i)}
          >
            {l}
          </button>
        ))}
      </div>
      <div className="rail-scroll">
        <div className="rail" ref={ref}>
          <canvas />
          {row.map((g) => (
            <button key={g.id} onClick={() => open(g.i)}>
              {g.name}
            </button>
          ))}
        </div>
      </div>
      {piece !== null && (
        <Piece open={open} key={piece} i={piece} close={() => open(null)} />
      )}
    </section>
  );
}
