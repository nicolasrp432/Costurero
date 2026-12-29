import { guiones } from './guiones';
export const CLASES_MODULES = [
  {
    id: 'modulo-01',
    title: 'Fundamentos de Costura',
    lessons: [
      {
        id: 'm1-c1',
        level: 'Iniciación',
        poster: '/taller/scene_05_machine.webp',
        materials: [
          'Máquina de coser',
          'Hilo de poliéster / algodón',
          'Aguja universal 80/12',
        ],
      },
      {
        id: 'm1-c2',
        level: 'Iniciación',
        poster: '/taller/scene_01_chalk.webp',
        materials: [
          'Retales de lino y algodón',
          'Hilo contrastado de prueba',
          'Tijera cortahilos',
        ],
      },
      {
        id: 'm1-c3',
        level: 'Iniciación',
        poster: '/taller/scene_02_shears.webp',
        materials: [
          'Set de agujas 70–100',
          'Prensatelas de cremallera',
          'Cinta métrica',
        ],
      },
    ],
  },
  {
    id: 'modulo-02',
    title: 'Arreglos Esenciales de Taller',
    lessons: [
      {
        id: 'm2-c1',
        level: 'Básico / Intermedio',
        poster: '/taller/scene_04_handstitch.webp',
        materials: [
          'Aguja fina de mano',
          'Hilo al tono',
          'Alfileres y jaboncillo',
        ],
      },
      {
        id: 'm2-c2',
        level: 'Intermedio',
        poster: '/taller/scene_05_machine.webp',
        materials: [
          'Cremallera invisible',
          'Prensatelas específico',
          'Descosedor',
        ],
      },
      {
        id: 'm2-c3',
        level: 'Intermedio',
        poster: '/taller/scene_03_draping.webp',
        materials: ['Cinta métrica', 'Tiza de sastre', 'Alfileres finos'],
      },
    ],
  },
  {
    id: 'modulo-03',
    title: 'Patronaje a Medida',
    lessons: [
      {
        id: 'm3-c1',
        level: 'Intermedio',
        poster: '/taller/scene_01_chalk.webp',
        materials: [
          'Cinta métrica',
          'Cinta de cintura guía',
          'Libreta de medidas',
        ],
      },
      {
        id: 'm3-c2',
        level: 'Intermedio',
        poster: '/taller/scene_02_shears.webp',
        materials: [
          'Papel de patronaje',
          'Escuadra y regla curva',
          'Tijeras de sastre',
        ],
      },
    ],
  },
  {
    id: 'modulo-04',
    title: 'Acabados Artesanales',
    lessons: [
      {
        id: 'm4-c1',
        level: 'Avanzado',
        poster: '/taller/scene_04_handstitch.webp',
        materials: ['Gasa o seda natural', 'Aguja fina nº 10', 'Hilo de seda'],
      },
      {
        id: 'm4-c2',
        level: 'Avanzado',
        poster: '/taller/scene_06_masterpiece.webp',
        materials: [
          'Forro de viscosa o seda',
          'Aguja de mano',
          'Tijeras de precisión',
        ],
      },
    ],
  },
];
export const lessons = CLASES_MODULES.flatMap((mod, m) =>
  mod.lessons.map((l) => ({ ...l, module: m })),
).map((lesson, index) => {
  const [title, ...steps] = guiones[index];
  return {
    ...lesson,
    title,
    number: index + 1,
    videoUrl: '/aula/' + (index + 1) + '.mp4',
    chapters: steps.map(([label, body], i) => ({ label, body, time: i * 12 })),
  };
});
