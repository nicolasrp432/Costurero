/**
 * Catálogo modular de clases en vídeo para /clases.
 * Para añadir nuevas clases o módulos, agrega un objeto al arreglo correspondiente
 * con la URL de tu vídeo MP4 (local en /videos/... o CDN) o un enlace embebido (youtubeId).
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
        poster: '/images/story/scene_04_handstitch.jpg',
        materials: ['Máquina doméstica o industrial', 'Hilo de poliéster / seda', 'Aguja universal 80/12'],
        chapters: [
          { time: 0, label: 'Preparación del prensatelas' },
          { time: 6, label: 'Ritmo y guiado del tejido' },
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
          'Aprende a calibrar la tensión superior e inferior según el gramaje del tejido para coser desde gasas y sedas delicadas hasta lanas frías sin fruncidos.',
        videoUrl: '/videos/atelier-story.mp4',
        poster: '/images/story/scene_01_chalk.jpg',
        materials: ['Retales de lino y algodón', 'Hilo contrastado de prueba', 'Tijera cortahilos'],
        chapters: [
          { time: 0, label: 'Lectura del tejido' },
          { time: 6, label: 'Corte y preparación' },
          { time: 12, label: 'Acabado limpio' },
        ],
      },
      {
        id: 'm1-c3',
        number: '03',
        title: 'Agujas, Hilos y Prensatelas Esenciales',
        duration: '00:20',
        level: 'Iniciación',
        summary:
          'Guía práctica para elegir la aguja exacta (Microtex, punta de bola, denim o cuero) y los prensatelas imprescindibles para cremalleras invisibles y dobladillos enrollados.',
        videoUrl: '/videos/hero-video.mp4',
        poster: '/images/story/scene_02_shears.jpg',
        materials: ['Set de agujas 70–100', 'Prensatelas de cremallera', 'Cinta métrica de sastre'],
        chapters: [
          { time: 0, label: 'Clasificación de agujas' },
          { time: 8, label: 'Prensatelas de precisión' },
          { time: 15, label: 'Prueba en seda dorada' },
        ],
      },
    ],
  },
  {
    id: 'modulo-02',
    code: 'Módulo 02',
    title: 'Patronaje a Medida',
    subtitle: 'Toma de medidas anatómica y trazado de bases',
    lessons: [
      {
        id: 'm2-c1',
        number: '04',
        title: 'Toma de Medidas Profesional sin Margen de Error',
        duration: '00:18',
        level: 'Intermedio',
        summary:
          'Metodología exacta de atelier para tomar contornos, largos de talle, caída de hombro y aplomos que garantizan una prenda equilibrada desde la primera prueba.',
        videoUrl: '/videos/atelier-story.mp4',
        poster: '/images/story/scene_01_chalk.jpg',
        materials: ['Cinta métrica', 'Cinta de cintura guía', 'Libreta de medidas'],
        chapters: [
          { time: 0, label: 'Puntos de referencia anatómicos' },
          { time: 7, label: 'Contornos y holguras' },
          { time: 13, label: 'Registro en ficha técnica' },
        ],
      },
      {
        id: 'm2-c2',
        number: '05',
        title: 'Trazado de Falda Base y Transformación de Pinzas',
        duration: '00:20',
        level: 'Intermedio',
        summary:
          'Construye tu patrón base de falda recta a medida sobre papel manila, aprende a cerrar y trasladar pinzas y añade márgenes de costura profesionales.',
        videoUrl: '/videos/hero-video.mp4',
        poster: '/images/story/scene_02_shears.jpg',
        materials: ['Papel de patronaje', 'Escuadra y regla curva', 'Tiza de sastre'],
        chapters: [
          { time: 0, label: 'Rectángulo base' },
          { time: 8, label: 'Cálculo de pinzas' },
          { time: 14, label: 'Afinado de cadera' },
        ],
      },
      {
        id: 'm2-c3',
        number: '06',
        title: 'Patrón de Cuerpo Base y Ajuste de Sisa',
        duration: '00:18',
        level: 'Intermedio',
        summary:
          'Domina la arquitectura del cuerpo femenino a medida: escote, pinza de pecho, línea de hombro y equilibrio entre delantero y espalda.',
        videoUrl: '/videos/atelier-story.mp4',
        poster: '/images/story/scene_03_draping.jpg',
        materials: ['Regla francesa', 'Alfileres finos de acero', 'Retor o glasilla de prueba'],
        chapters: [
          { time: 0, label: 'Estructura del talle' },
          { time: 6, label: 'Curva de sisa limpia' },
          { time: 12, label: 'Verificación en maniquí' },
        ],
      },
    ],
  },
  {
    id: 'modulo-03',
    code: 'Módulo 03',
    title: 'Confección de Prendas',
    subtitle: 'Corte, hilván, cremalleras y estructura interior',
    lessons: [
      {
        id: 'm3-c1',
        number: '07',
        title: 'Corte al Hilo, al Bies y Casado de Cuadros',
        duration: '00:18',
        level: 'Intermedio',
        summary:
          'Cómo disponer los patrones sobre el tejido respetando la dirección del hilo para evitar torsiones y conseguir casados impecables en telas con dibujo.',
        videoUrl: '/videos/atelier-story.mp4',
        poster: '/images/story/scene_02_shears.jpg',
        materials: ['Tijeras de sastre de latón', 'Pesas de patrón', 'Jaboncillo'],
        chapters: [
          { time: 0, label: 'Alineación del orillo' },
          { time: 6, label: 'Corte limpio en seda' },
          { time: 12, label: 'Piquetes de referencia' },
        ],
      },
      {
        id: 'm3-c2',
        number: '08',
        title: 'Cremallera Invisible con Acabado de Alta Costura',
        duration: '00:20',
        level: 'Intermedio',
        summary:
          'Técnica paso a paso para colocar cremalleras invisibles sin escalones en costuras de cintura, utilizando entretela estabilizadora e hilván guía.',
        videoUrl: '/videos/hero-video.mp4',
        poster: '/images/story/scene_04_handstitch.jpg',
        materials: ['Cremallera invisible', 'Prensatelas específico', 'Entretela fina termoadhesiva'],
        chapters: [
          { time: 0, label: 'Estabilizado del borde' },
          { time: 7, label: 'Costura pegada al diente' },
          { time: 14, label: 'Cierre de costura inferior' },
        ],
      },
    ],
  },
  {
    id: 'modulo-04',
    code: 'Módulo 04',
    title: 'Acabados de Alta Costura',
    subtitle: 'Forros, costuras francesas y planchado de sastrería',
    lessons: [
      {
        id: 'm4-c1',
        number: '09',
        title: 'Costura Francesa y Dobladillo Enrollado a Mano',
        duration: '00:18',
        level: 'Avanzado',
        summary:
          'Remata tejidos translúcidos, sedas y vestidos de invitada sin necesidad de remalladora, dejando el interior tan bello como el exterior.',
        videoUrl: '/videos/atelier-story.mp4',
        poster: '/images/story/scene_04_handstitch.jpg',
        materials: ['Seda o gasa natural', 'Aguja fina nº 10', 'Hilo de seda'],
        chapters: [
          { time: 0, label: 'Primera costura al derecho' },
          { time: 7, label: 'Recorte y planchado' },
          { time: 13, label: 'Encapsulado perfecto' },
        ],
      },
      {
        id: 'm4-c2',
        number: '10',
        title: 'Planchado de Solapas, Forrado y Control Final',
        duration: '00:18',
        level: 'Avanzado',
        summary:
          'El secreto mejor guardado de la sastrería: cómo usar el vapor, el clapper de madera y la horma de planchado para esculpir volumen y caídas eternas.',
        videoUrl: '/videos/atelier-story.mp4',
        poster: '/images/story/scene_05_pressing.jpg',
        materials: ['Plancha de vapor', 'Horma de sastre', 'Clapper de madera'],
        chapters: [
          { time: 0, label: 'Moldeado con vapor' },
          { time: 7, label: 'Fijado con clapper' },
          { time: 13, label: 'Revisión final de prenda' },
        ],
      },
    ],
  },
];
