import React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { heroSizes, variants } from '../taller/media';
import { existsSync, readFileSync } from 'node:fs';
import { Contact, Visit, Services, Calendar } from '../taller/Visit';
import { Favourites, Brand, Social } from '../taller/Common';
import { Academy } from '../taller/Academia';
import {
  garments,
  headlines,
  adjustments,
  runway,
  techniques,
  services,
  position,
  wrap,
} from '../taller/catalog';
import { lessons } from '../data/clasesModules';
afterEach(() => {
  cleanup();
  localStorage.clear();
});
describe('El Costurero', () => {
  it('precarga el mismo modelo y tamaño que la portada y tiene todas las variantes', () => {
    const html = readFileSync('index.html', 'utf8');
    expect(html).toContain(variants(runway[0].image));
    expect(html).toContain(heroSizes);
    for (const src of [...runway.map((g) => g.image), '/taller/hogar.webp']) {
      const paths = variants(src)
        .split(', ')
        .map((candidate) => candidate.split(' ')[0]);
      expect(paths).toHaveLength(3);
      for (const path of paths) expect(existsSync('public' + path)).toBe(true);
    }
    for (const clip of ['hero-video', 'atelier-story'])
      expect(existsSync('public/taller/' + clip + '-preview.mp4')).toBe(true);
  });
  it('incluye una clase por técnica, vídeos únicos y subtítulos', () => {
    expect(new Set(lessons.map((l) => l.videoUrl)).size).toBe(10);
    for (const l of lessons) {
      expect(l.chapters.map((c) => c.time)).toEqual([0, 12, 24]);
      expect(existsSync('public' + l.videoUrl)).toBe(true);
      expect(existsSync('public/aula/' + l.number + '.vtt')).toBe(true);
    }
    for (const g of garments) {
      expect(services.some((s) => s.id === g.service)).toBe(true);
      expect(existsSync('public' + g.image)).toBe(true);
      for (const id of techniques[g.i])
        expect(lessons.some((l) => l.id === id)).toBe(true);
    }
    for (const s of services) expect(existsSync('public' + s.image)).toBe(true);
  });
  it('asocia un titular diferente de dos partes a cada silueta de portada', () => {
    const captions = runway.map((item) => headlines[item.id]);
    for (const caption of captions) {
      expect(caption).toHaveLength(2);
      expect(caption.every((text) => text.trim().length > 0)).toBe(true);
    }
    expect(new Set(captions.map((caption) => caption.join(' '))).size).toBe(
      runway.length,
    );
  });
  it('ofrece dos modelos por familia y una explicación por zona', () => {
    expect(new Set(runway).size).toBe(12);
    for (const g of garments) {
      expect(garments[(g.i + 6) % 12].service).toBe(g.service);
      expect(adjustments[g.id]).toHaveLength(g.zones.length);
      expect(runway).toContain(g);
    }
  });
  it('abre el servicio enlazado y cambia de propuesta sin perderlo', () => {
    render(
      <MemoryRouter initialEntries={['/servicios#novia']}>
        <Services />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Novia e invitada',
    );
    expect(screen.getByRole('img')).toHaveAttribute(
      'src',
      '/taller/encaje.webp',
    );
    fireEvent.click(screen.getByLabelText('Imagen siguiente'));
    expect(screen.getByRole('img')).toHaveAttribute(
      'src',
      '/taller/novia.webp',
    );
    fireEvent.click(screen.getByText('Hogar'));
    expect(screen.getByRole('img')).toHaveAttribute(
      'src',
      '/taller/hogar.webp',
    );
  });
  it('permite proponer otro día en el calendario', () => {
    render(
      <MemoryRouter>
        <Calendar />
      </MemoryRouter>,
    );
    const days = screen.getAllByRole('button');
    expect(days).toHaveLength(7);
    fireEvent.click(days[6]);
    expect(days[6]).toHaveAttribute('aria-pressed', 'true');
    const date = screen.getByLabelText('¿Cuándo te gustaría venir?').value;
    expect(screen.getByText('Solicitar cita').getAttribute('href')).toContain(
      'fecha=' + date,
    );
  });
  it('mantiene el arco continuo en ambos extremos', () => {
    expect(wrap(-1, 6)).toBe(5);
    expect(position(5, 0, 6)).toBe(-1);
    expect(position(0, 5, 6)).toBe(1);
  });
  it('usa la marca del taller y su perfil de Instagram', () => {
    render(
      <MemoryRouter>
        <Brand />
        <Social />
      </MemoryRouter>,
    );
    const brand = screen.getByRole('link', { name: /Inicio/ });
    expect(brand.querySelector('image')).toHaveAttribute(
      'href',
      '/el-costurero-basauri.svg',
    );
    expect(screen.getByRole('link', { name: /Instagram/ })).toHaveAttribute(
      'href',
      'https://www.instagram.com/elcosturerobasauri/',
    );
  });
  it('transfiere la prenda, ajuste y fecha al borrador de SMS', () => {
    render(
      <MemoryRouter
        initialEntries={[
          '/contacto?servicio=arreglos&prenda=Pantalón&zona=Bajo&fecha=2090-05-01',
        ]}
      >
        <Favourites>
          <Contact />
        </Favourites>
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByText('Preparar consulta'));
    const href = decodeURIComponent(
      screen.getByText('Abrir SMS').getAttribute('href'),
    );
    expect(href).toContain('Pantalón · Bajo');
    expect(href).toContain('01/05/2090');
  });
  it('solo carga el mapa bajo petición', () => {
    render(
      <MemoryRouter>
        <Visit />
      </MemoryRouter>,
    );
    expect(screen.queryByTitle(/Mapa del taller/)).toBeNull();
    fireEvent.click(screen.getByText('Cargar mapa de Google'));
    expect(screen.getByTitle(/Mapa del taller/).src).toContain('Basauri');
  });
  it('recuerda la clase y permite buscar con o sin tildes', () => {
    render(
      <MemoryRouter initialEntries={['/clases?leccion=m2-c1']}>
        <Academy />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent(
      'El bajo invisible',
    );
    fireEvent.click(screen.getByText('Marcar como terminada'));
    expect(screen.getByRole('progressbar')).toHaveValue(1);
    fireEvent.change(screen.getByLabelText('Buscar lección'), {
      target: { value: 'PATRON DE FALDA' },
    });
    fireEvent.click(screen.getByText('08 · El patrón de falda'));
    expect(localStorage.getItem('costurero:ultima')).toBe('"m3-c2"');
  });
});
