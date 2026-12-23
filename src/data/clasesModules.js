/**
 * Catálogo modular de clases en vídeo para /clases.
 * Para colgar nuevas clases, añade o edita un objeto en el módulo correspondiente
 * con tu `videoUrl` (MP4 en /videos/... o CDN) o un `youtubeId`.
 */

export const CLASES_MODULES = [
  {
    id: 'modulo-01',
    code: 'Módulo 01',
    title: 'Fundamentos de Costura',
    subtitle: 'Máquina, tensión, puntadas y control del tejido',
    lessons: [
      {
        id: 'm1-c1',
        number: '01',
        title: 'Anatomía de la Máquina y Enhebrado Perfecto',
        duration: '00:20',
        level: 'Iniciación',
        summary:
          'Conoce cada mecanismo esencial de la máquina de coser, cómo preparar la canilla sin enredos y la calibración inicial para lograr una puntada limpia desde el primer minuto.',
        videoUrl: '/videos/hero-video.mp4',
        poster: '/images/story/scene_05_machine.jpg',
        materials: ['Máquina de coser', 'Hilo de poliéster / algodón', 'Aguja universal 80/12'],
        chapters: [
          { time: 0, label: 'Preparación del prensatelas' },
          { time: 6, label: 'Guiado del tejido' },
          { time: 13, label: 'Remate y tensión final' },
        ],
      },
      {
        id: 'm1-c2',
        number: '02',
        title: 'Dominio de la Tensión del Hilo y Puntada Recta',
        duration: '00:18',
        level: 'Iniciación',
        summary:
          'Aprende a calibrar la tensión superior e inferior según el grosor del tejido para coser desde gasas y sedas hasta vaquero sin fruncidos.',
        videoUrl: '/videos/atelier-story.mp4',
        poster: '/images/story/scene_01_chalk.jpg',
        materials: ['Retales de lino y algodón', 'Hilo contrastado de prueba', 'Tijera cortahilos'],
        chapters: [
          { time: 0, label: 'Lectura del tejido' },
          { time: 6, label: 'Corte y preparación' },
          { time: 12, label: 'Puntada uniforme' },
        ],
      },
      {
        id: 'm1-c3',
        number: '03',
        title: 'Agujas, Hilos y Prensatelas Esenciales',
        duration: '00:20',
        level: 'Iniciación',
        summary:
          'Guía práctica para elegir la aguja exacta (Microtex, punta de bola, denim o cuero) y los prensatelas imprescindibles para cremalleras y bajos.',
        videoUrl: '/videos/hero-video.mp4',
        poster: '/images/story/scene_02_shears.jpg',
        materials: ['Set de agujas 70–100', 'Prensatelas de cremallera', 'Cinta métrica'],
        chapters: [
          { time: 0, label: 'Clasificación de agujas' },
          { time: 8, label: 'Prensatelas de precisión' },
          { time: 15, label: 'Prueba práctica' },
        ],
      },
    ],
  },
  {
    id: 'modulo-02',
    code: 'Módulo 02',
    title: 'Arreglos Esenciales de Taller',
    subtitle: 'Bajos, cinturas, cremalleras y transformaciones',
    lessons: [
      {
        id: 'm2-c1',
        number: '04',
        title: 'Dobladillo Invisible a Mano y Bajo Original Vaquero',
        duration: '00:18',
        level: 'Básico / Intermedio',
        summary:
          'Domina los dos arreglos más solicitados en cualquier taller: el bajo invisible para pantalones de vestir y cómo conservar el remate original en jeans.',
        videoUrl: '/videos/atelier-story.mp4',
        poster: '/images/story/scene_04_handstitch.jpg',
        materials: ['Aguja fina de mano', 'Hilo al tono', 'Alfileres y jaboncillo'],
        chapters: [
          { time: 0, label: 'Marcado con alfileres' },
          { time: 7, label: 'Puntada invisible limpia' },
          { time: 13, label: 'Conservación del bajo original' },
        ],
      },
      {
        id: 'm2-c2',
        number: '05',
        title: 'Cambio de Cremallera Invisible sin Escalones',
        duration: '00:20',
        level: 'Intermedio',
        summary:
          'Técnica paso a paso para sustituir cremalleras rotas en faldas y vestidos dejando una costura perfectamente alineada y resistente.',
        videoUrl: '/videos/hero-video.mp4',
        poster: '/images/story/scene_05_machine.jpg',
        materials: ['Cremallera invisible', 'Prensatelas específico', 'Descosedor'],
        chapters: [
          { time: 0, label: 'Descosido sin dañar la tela' },
          { time: 8, label: 'Hilván guía y colocación' },
          { time: 14, label: 'Cierre inferior limpio' },
        ],
      },
      {
        id: 'm2-c3',
        number: '06',
        title: 'Entallado de Cinturas, Pinzas y Costados',
        duration: '00:18',
        level: 'Intermedio',
        summary:
          'Cómo ajustar pantalones, camisas y vestidos a la anatomía real del cuerpo sin provocar arrugas ni deformar la caída original.',
        videoUrl: '/videos/atelier-story.mp4',
        poster: '/images/story/scene_03_draping.jpg',
        materials: ['Cinta métrica', 'Tiza de sastre', 'Alfileres finos'],
        chapters: [
          { time: 0, label: 'Lectura de aplomos' },
          { time: 6, label: 'Reparto de pinzas' },
          { time: 12, label: 'Prueba y ajuste final' },
        ],
      },
    ],
  },
  {
    id: 'modulo-03',
    code: 'Módulo 03',
    title: 'Patronaje a Medida',
    subtitle: 'Toma de medidas y trazado de bases desde cero',
    lessons: [
      {
        id: 'm3-c1',
        number: '07',
        title: 'Toma de Medidas Profesional sin Margen de Error',
        duration: '00:18',
        level: 'Intermedio',
        summary:
          'Metodología de taller para tomar contornos, largos de talle, caída de hombro y aplomos que garantizan una prenda equilibrada.',
        videoUrl: '/videos/atelier-story.mp4',
        poster: '/images/story/scene_01_chalk.jpg',
        materials: ['Cinta métrica', 'Cinta de cintura guía', 'Libreta de medidas'],
        chapters: [
          { time: 0, label: 'Puntos anatómicos' },
          { time: 6, label: 'Contornos y holguras' },
          { time: 12, label: 'Ficha de patronaje' },
        ],
      },
      {
        id: 'm3-c2',
        number: '08',
        title: 'Patrón Base de Falda y Corte al Hilo',
        duration: '00:20',
        level: 'Intermedio',
        summary:
          'Construye tu patrón base sobre papel, calcula pinzas y aprende a colocar las piezas respetando la dirección del hilo antes de cortar.',
        videoUrl: '/videos/hero-video.mp4',
        poster: '/images/story/scene_02_shears.jpg',
        materials: ['Papel de patronaje', 'Escuadra y regla curva', 'Tijeras de sastre'],
        chapters: [
          { time: 0, label: 'Trazado base' },
          { time: 7, label: 'Alineación del orillo' },
          { time: 14, label: 'Piquetes y márgenes' },
        ],
      },
    ],
  },
  {
    id: 'modulo-04',
    code: 'Módulo 04',
    title: 'Acabados Artesanales',
    subtitle: 'Costuras francesas, forros y remates de vestido',
    lessons: [
      {
        id: 'm4-c1',
        number: '09',
        title: 'Costura Francesa y Dobladillo Enrollado en Seda',
        duration: '00:18',
        level: 'Avanzado',
        summary:
          'Remata tejidos translúcidos, gasas y vestidos de invitada dejando el interior limpio, resistente y sin hilos sueltos.',
        videoUrl: '/videos/atelier-story.mp4',
        poster: '/images/story/scene_04_handstitch.jpg',
        materials: ['Gasa o seda natural', 'Aguja fina nº 10', 'Hilo de seda'],
        chapters: [
          { time: 0, label: 'Primera costura al derecho' },
          { time: 7, label: 'Recorte de margen' },
          { time: 13, label: 'Encapsulado limpio' },
        ],
      },
      {
        id: 'm4-c2',
        number: '10',
        title: 'Forrado de Prendas, Remates de Fiesta y Control Final',
        duration: '00:18',
        level: 'Avanzado',
        summary:
          'Aprende a colocar y sustituir forros en chaquetas y vestidos, asegurar cierres invisibles y realizar la revisión final antes de entregar.',
        videoUrl: '/videos/atelier-story.mp4',
        poster: '/images/story/scene_06_masterpiece.jpg',
        materials: ['Forro de viscosa o seda', 'Aguja de mano', 'Tijeras de precisión'],
        chapters: [
          { time: 0, label: 'Corte y encaje del forro' },
          { time: 7, label: 'Puntada oculta en mangas y bajos' },
          { time: 13, label: 'Revisión final de calidad' },
        ],
      },
    ],
  },
];
