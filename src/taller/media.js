import { useEffect, useState } from 'react';

// El contenedor conserva sus dimensiones y el destino del enlace desde el primer render.
export function useApproach(ref, distance = 650) {
  const [ready, setReady] = useState(() => !('IntersectionObserver' in window));
  useEffect(() => {
    if (ready) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setReady(true);
      },
      { rootMargin: distance + 'px 0px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ready, distance, ref]);
  return ready;
}

export const heroSizes = '(max-width: 760px) 36svh, 57svh';
export function variants(src) {
  if (!src?.startsWith('/taller/')) return;
  const name = src.slice(8);
  const width =
    name === 'traje.webp' ? 887 : name === 'hogar.webp' ? 1122 : 1024;
  return (
    '/taller/320/' +
    name +
    ' 320w, /taller/640/' +
    name +
    ' 640w, ' +
    src +
    ' ' +
    width +
    'w'
  );
}

const decoding = new Map();
export function prepareModel(src, priority = 'low') {
  if (decoding.has(src)) return decoding.get(src);
  const img = new Image();
  img.fetchPriority = priority;
  img.sizes = heroSizes;
  img.srcset = variants(src);
  img.src = src;
  const ready = img
    .decode()
    .catch(() => undefined)
    .finally(() => decoding.delete(src));
  decoding.set(src, ready);
  return ready;
}

export const conserveData = () =>
  navigator.connection?.saveData ||
  /(^|-)2g$/.test(navigator.connection?.effectiveType || '');
