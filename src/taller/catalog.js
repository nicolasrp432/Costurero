import { SERVICES_DATA } from '../data/atelierData';
export const garments = [
  [
    'invitada',
    'Vestido de fiesta',
    'fiesta',
    'Ceremonia',
    'none',
    ['Hombro', 'Cintura', 'Bajo'],
    [
      [56, 19],
      [50, 35],
      [52, 88],
    ],
  ],
  [
    'abrigo',
    'Abrigo de lana',
    'abrigos',
    'Diario',
    'hue-rotate(134deg) saturate(.44)',
    ['Solapa', 'Cinturón', 'Manga'],
    [
      [52, 23],
      [50, 37],
      [69, 47],
    ],
  ],
  [
    'novia',
    'Vestido de novia',
    'novia',
    'Ceremonia',
    'hue-rotate(326deg) saturate(.5) brightness(.8)',
    ['Escote', 'Espalda', 'Cola'],
    [
      [43, 21],
      [46, 33],
      [60, 91],
    ],
  ],
  [
    'denim',
    'Vaqueros',
    'arreglos',
    'Diario',
    'hue-rotate(203deg) saturate(.5)',
    ['Cintura', 'Costado', 'Bajo original'],
    [
      [53, 39],
      [65, 51],
      [54, 87],
    ],
  ],
  [
    'traje',
    'Traje de lino',
    'confeccion',
    'Ceremonia',
    'hue-rotate(25deg) saturate(.9)',
    ['Hombro', 'Manga', 'Pantalón'],
    [
      [34, 20],
      [24, 49],
      [53, 90],
    ],
  ],
  [
    'bata',
    'Bata de trabajo',
    'uniformes',
    'Diario',
    'hue-rotate(167deg) saturate(.6)',
    ['Cuello', 'Bolsillo', 'Largo'],
    [
      [49, 19],
      [58, 42],
      [45, 61],
    ],
  ],
  [
    'noche',
    'Vestido de noche',
    'fiesta',
    'Ceremonia',
    'none',
    ['Escote', 'Cintura', 'Bajo'],
    [
      [47, 19],
      [50, 34],
      [54, 87],
    ],
  ],
  [
    'gabardina',
    'Abrigo de paño',
    'abrigos',
    'Diario',
    'sepia(.14)',
    ['Solapa', 'Manga', 'Largo'],
    [
      [47, 23],
      [70, 48],
      [55, 69],
    ],
  ],
  [
    'encaje',
    'Novia en encaje',
    'novia',
    'Ceremonia',
    'saturate(.6)',
    ['Escote', 'Cintura', 'Cola'],
    [
      [50, 19],
      [50, 36],
      [42, 89],
    ],
  ],
  [
    'falda',
    'Falda plisada',
    'arreglos',
    'Diario',
    'hue-rotate(25deg)',
    ['Cintura', 'Costado', 'Bajo'],
    [
      [50, 36],
      [60, 54],
      [45, 78],
    ],
  ],
  [
    'sastre',
    'Traje de dos piezas',
    'confeccion',
    'Ceremonia',
    'none',
    ['Hombro', 'Manga', 'Pantalón'],
    [
      [40, 18],
      [64, 48],
      [53, 89],
    ],
  ],
  [
    'delantal',
    'Delantal de lino',
    'uniformes',
    'Diario',
    'none',
    ['Peto', 'Bolsillo', 'Largo'],
    [
      [49, 25],
      [57, 46],
      [41, 65],
    ],
  ],
].map(([id, name, service, group, filter, zones, points], i) => ({
  id,
  name,
  service,
  group,
  filter:
    [
      'sepia(.14) saturate(.8)',
      'hue-rotate(47deg) saturate(.38)',
      'hue-rotate(-36deg) saturate(.5)',
      'hue-rotate(175deg) saturate(.4)',
      'sepia(.22)',
      'hue-rotate(145deg) saturate(.4)',
    ][i] || filter,
  tint: [
    '#93452e',
    '#374c41',
    '#b8a186',
    '#344055',
    '#ad7850',
    '#476684',
    '#342b28',
    '#a47a57',
    '#ba9969',
    '#697050',
    '#9e8867',
    '#955d3f',
  ][i],
  zones,
  points,
  i,
  image: '/taller/' + id + '.webp',
}));
export const adjustments = {
  invitada: [
    'Al levantar el brazo, el hombro debe acompañar el movimiento sin tirar del escote. Probamos la altura antes de fijar la costura.',
    'Marcamos la cintura de pie y comprobamos el ajuste al sentarte. Un pequeño margen evita que el vestido se suba.',
    'El largo cambia con el tacón. Marcamos la vuelta con los zapatos puestos y escondemos la puntada por el revés.',
  ],
  abrigo: [
    'Si la solapa se levanta, comprobamos dónde dobla y cómo asienta el cuello antes de tocar el forro.',
    'Cambiamos la altura de las trabillas para que el cinturón se apoye donde te resulte cómodo.',
    'Probamos el abrigo sobre un jersey. Marcamos la manga y dejamos algo de holgura en el forro al acortarlo.',
  ],
  novia: [
    'Probamos el escote al caminar y al inclinarte. Una pequeña pinza puede evitar que se abra.',
    'Ajustamos la espalda con la ropa interior de la boda y comprobamos que el cierre queda recto.',
    'Extendemos la cola y revisamos cada capa. Si vas a recogerla para bailar, buscamos un punto de sujeción discreto.',
  ],
  denim: [
    'Si sobra tela en la espalda, repartimos el ajuste entre la cinturilla y la costura central para mantener los bolsillos en su sitio.',
    'Sujetamos el ancho con alfileres y comprobamos que la costura lateral baja recta hasta el zapato.',
    'Si quieres conservar el desgaste del vaquero, separamos el bajo original y lo volvemos a unir a la altura marcada.',
  ],
  traje: [
    'La costura debe llegar al extremo del hombro sin hundirse. Comprobamos la copa de la manga con la chaqueta abrochada.',
    'Con los brazos relajados, elegimos cuánto puño de camisa quieres dejar a la vista.',
    'Probamos el pantalón con el calzado elegido para decidir cuánto debe descansar el lino sobre el empeine.',
  ],
  bata: [
    'Probamos la bata cerrada. Revisamos que el cuello no roce al girar la cabeza.',
    'Marca con la mano dónde buscas el bolsillo. Comprobamos su tamaño y reforzamos las esquinas de la abertura.',
    'Antes de acortar la bata, comprobamos que los bolsillos sigan siendo útiles y que puedas agacharte.',
  ],
  noche: [
    'Sujetamos el pliegue asimétrico y probamos su caída en movimiento para que el satén mantenga la forma.',
    'Alineamos los pliegues de la falda con el cuerpo del vestido antes de cerrar la cintura.',
    'Dejamos reposar la falda y marcamos el vuelo desde el suelo para que el bajo quede nivelado por todo el contorno.',
  ],
  gabardina: [
    'Comprobamos la línea de quiebre de la solapa con el abrigo abierto y cerrado.',
    'Ajustamos el puño con el brazo flexionado. Al rematar, dejamos margen en el forro para poder moverlo.',
    'Elegimos el largo con el abrigo abrochado y revisamos la abertura de la espalda antes de cortar.',
  ],
  encaje: [
    'Seguimos el dibujo del encaje para que el remate conserve el borde original.',
    'Probamos el cuerpo sobre el forro y buscamos dónde entallar sin interrumpir los motivos del encaje.',
    'Ajustamos el largo capa a capa. El borde de encaje puede levantarse y volver a aplicarse a mano.',
  ],
  falda: [
    'Probamos la cinturilla sentada y de pie antes de repartir el ajuste entre los pliegues.',
    'Para estrechar la falda seguimos el fondo del pliegue y comprobamos que no se abra al caminar.',
    'Alineamos los pliegues y marcamos el bajo sin estirarlos. Probamos el planchado en una zona oculta.',
  ],
  sastre: [
    'Con la americana cerrada revisamos la línea del hombro y la caída de la manga.',
    'Si hay ojales abiertos, comprobamos el margen disponible entre el último botón y el puño antes de acortar.',
    'Ajustamos el largo con tus zapatos y dejamos que el pantalón caiga recto desde la cadera.',
  ],
  delantal: [
    'Regulamos los tirantes para que el peto se apoye en el pecho sin cargar el cuello.',
    'Prueba a guardar tus herramientas. Adaptamos el ancho de cada división a lo que usas a diario.',
    'Marcamos el borde por encima de la rodilla o más abajo según el recorrido que necesites al caminar.',
  ],
};
export const techniques = [
  ['m3-c1', 'm2-c3', 'm2-c1'],
  ['m4-c2', 'm3-c1', 'm4-c2'],
  ['m3-c1', 'm2-c3', 'm4-c1'],
  ['m2-c3', 'm2-c3', 'm2-c1'],
  ['m3-c1', 'm4-c2', 'm2-c1'],
  ['m3-c1', 'm1-c2', 'm2-c1'],
  ['m3-c1', 'm2-c3', 'm2-c1'],
  ['m4-c2', 'm4-c2', 'm2-c1'],
  ['m3-c1', 'm2-c3', 'm4-c1'],
  ['m2-c3', 'm3-c2', 'm2-c1'],
  ['m3-c1', 'm4-c2', 'm2-c1'],
  ['m3-c1', 'm1-c2', 'm2-c1'],
];
export const headlines = {
  noche: ['A tu', 'medida.'],
  sastre: ['Corte', 'preciso.'],
  gabardina: ['Buen', 'porte.'],
  encaje: ['Tu gran', 'día.'],
  falda: ['Al', 'vuelo.'],
  delantal: ['Hecho', 'a mano.'],
  invitada: ['De', 'fiesta.'],
  traje: ['Lino', 'a medida.'],
  abrigo: ['Pura', 'lana.'],
  novia: ['Sí,', 'quiero.'],
  denim: ['Como', 'antes.'],
  bata: ['A tu', 'ritmo.'],
};
export const runway = [6, 10, 7, 8, 9, 11, 0, 4, 1, 2, 3, 5].map(
  (i) => garments[i],
);
const descriptions = [
  [
    'Arreglos y transformaciones',
    'Que vuelva a sentarte bien. Ajustamos el largo, la cintura o el cierre sin perder el carácter de la prenda.',
    'Trae la prenda y, si quieres cambiar el largo, los zapatos con los que sueles llevarla.',
  ],
  [
    'Confección a medida',
    'De una idea en papel a una prenda con tu caída, tu largo y tus bolsillos. Elegimos el tejido y trazamos el patrón contigo.',
    'Una foto, un dibujo o una prenda que te siente bien nos sirven como punto de partida.',
  ],
  [
    'Novia e invitada',
    'Ajustamos la espalda, el escote y cada capa de la falda para que puedas caminar, sentarte y bailar.',
    'Cuéntanos la fecha de la ceremonia y trae los zapatos y la ropa interior que llevarás ese día.',
  ],
  [
    'Abrigos, cuero y piel',
    'Revisamos el forro, los puños y la caída. Antes de abrir una costura comprobamos el estado del material.',
    'Trae una prenda de punto para probar cómo te queda el abrigo con varias capas.',
  ],
  [
    'Uniformes y batas',
    'Diseñamos ropa de trabajo para moverse con libertad. Adaptamos bolsillos, cierres y largos a cada oficio.',
    'Indica las tallas, el número de prendas y qué necesitas llevar a mano.',
  ],
  [
    'Fiesta y ceremonia',
    'Una manga que deja moverte, un escote que queda en su sitio y un bajo que roza el zapato justo donde quieres.',
    'Trae tus complementos y dinos cuándo necesitas tener el conjunto listo.',
  ],
  [
    'Textil de hogar',
    'Cortinas que rozan el suelo, fundas que encajan y cojines a juego. Llevamos la costura a medida a tu casa.',
    'Para cortinas, mide desde la barra hasta el suelo y apunta el ancho de la ventana.',
  ],
  [
    'Academia de costura',
    'Aprende con una muestra de tela. Elige un vídeo, sigue los tres pasos y prueba la técnica en un retal.',
    'Prepara un retal de algodón, hilo y una cinta métrica. Cada clase incluye su lista de materiales.',
  ],
];
export const services = SERVICES_DATA.map((s, i) => ({
  ...s,
  title: descriptions[i][0],
  shortDesc: descriptions[i][1],
  tip: descriptions[i][2],
  label: [
    'Arreglos',
    'A medida',
    'Novia e invitada',
    'Abrigos',
    'Uniformes',
    'Fiesta',
    'Hogar',
    'Academia',
  ][i],
}));
export const contact = (servicio, extra = {}) =>
  '/contacto?' + new URLSearchParams({ servicio, ...extra });
export const asset = (name) => '/taller/' + name + '.webp';
export const wrap = (i, n) => ((i % n) + n) % n;
export const position = (i, at, n) =>
  wrap(i - at + Math.floor(n / 2), n) - Math.floor(n / 2);
export const two = (n) => String(n).padStart(2, '0');
export function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem('costurero:' + key)) ?? fallback;
  } catch {
    return fallback;
  }
}
export function save(key, value) {
  try {
    localStorage.setItem('costurero:' + key, JSON.stringify(value));
  } catch {
    /* Navegación privada */
  }
}
