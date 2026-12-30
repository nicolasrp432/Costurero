# El Costurero · web y academia

La aplicación está en Costurero. La propuesta inicial y las capturas de Aruvi se conservan aparte. Esta versión adapta la referencia al taller mediante React, WebGL, Canvas, SVG y CSS. No utiliza el código privado de Aruvi.

## Levantar la web

Con las dependencias del proyecto instaladas, ejecuta `npm run dev` en la carpeta Costurero. Para compilar usa `npm run build` y para previsualizar la compilación, `npm run preview -- --host 127.0.0.1 --port 4319`. Las pruebas se ejecutan con `npm test -- --run`.

La rama main de nicolasrp432/Costurero está vinculada a costurero.vercel.app. El archivo vercel.json permite abrir directamente las rutas de React. Los materiales de las carpetas Produccion y Revision corresponden a revisiones previas.

## Recorridos para la revisión

- En inicio, toca el tejido o arrastra horizontalmente. La malla de portada y pie cambia de relieve según el movimiento. Sin WebGL o con movimiento reducido queda una composición estática interactiva.
- En el probador, selecciona el bajo del vestido de fiesta. «Aprender la técnica» abre /clases?leccion=m2-c1&capitulo=2 en el segundo 12.
- Prueba a guardar una prenda de /galeria y abre el corazón superior. Toca los vaqueros en el perchero y compara la recreación del largo.
- Las consultas de presupuesto llevan a /contacto. La ruta anterior /precios redirige allí. Desde el probador se conserva la prenda y el ajuste.
- En /contacto, revisa el borrador, copia su texto o abre la aplicación de SMS. El envío depende del dispositivo y lo realiza la persona interesada. No se envían formularios al servidor ni se confirman reservas de forma automática. /calendario permite proponer fecha.
- En /ubicacion, el mapa se carga a petición. También hay enlaces a indicaciones y llamada.
- /servicios reúne ocho fichas. /proceso y /nosotros explican el trabajo del taller. /clases y /academia abren el aula.

## Mantenimiento y revisión editorial

La navegación se define en src/App.jsx y src/taller/Common.jsx. Los datos se mantienen en src/data/atelierData.js y src/taller/catalog.js. El teléfono usado coincide con [Firmania](https://firmania.es/basauri/el-costurero-basauri-2649295). Confirmar el canal de mensajes, dirección completa, horarios, tarifas y catálogo con el taller antes de lanzar. No se muestran los teléfonos de ejemplo, precios ni horas sin confirmar de versiones anteriores.

El inventario de clases está en src/data/clasesModules.js y los guiones en src/data/guiones.js. Se incluyen diez microlecciones ilustradas de 36 segundos, sin narración, con tres pasos, transcripción, subtítulos VTT y ejercicios. Son recursos de iniciación que debe revisar la persona docente. Se pueden regenerar con Node, sharp y FFmpeg mediante scripts/aula.mjs. Para sustituirlos por rodajes, cambia los MP4 y VTT de public/aula y actualiza los tiempos, materiales y duración mostrada en el reproductor. El progreso y los favoritos se guardan en localStorage en el navegador actual.

La web utiliza public/el-costurero-basauri.svg. El SVG conserva el dibujo y las letras del original, con fondo transparente y una vista de la máquina para el icono de pestaña. El JPG se conserva para la tarjeta de enlaces en redes sociales. La paleta parte del blanco y el dorado. El boceto, las capturas y las trece imágenes nuevas se guardan en ../Revision.

Las modelos, las perchas, el probador y la comparación de vaqueros son ilustraciones de campaña generadas con ImageGen. Los originales y sus instrucciones están en las carpetas hermanas Produccion y Propuesta/imagenes. Los avances de máquina y taller y las fotos de los servicios proceden del proyecto de partida. Para presentar encargos reales sustituir los ejemplos por fotografías autorizadas. Revisar también el permiso de publicación de los recursos heredados.

## Verificación

Se comprobó la compilación local con Chrome en anchos de 320, 390, 600, 768, 1024, 1440 y 1920 píxeles. Se probaron cambio de prenda, apertura de servicios, acercamiento, capítulos, búsqueda, progreso, favoritos, comparación, cine, generación de SMS y mapa. La prueba de SMS terminó en el borrador. No se envió ningún mensaje. Pendiente una revisión de interacción en dispositivos físicos, especialmente Safari en iOS.

## Imágenes y avances de la academia

Al renovar las fotos de campaña en `public/taller`, ejecuta `node scripts/miniaturas.mjs` con Sharp instalado y guarda en Git las variantes de 320 y 640 px. Si cambia la primera prenda, sincroniza la precarga de `index.html` con `runway[0]` y los tamaños de `src/taller/media.js`. Las pruebas comprueban que coincidan.

Los dos archivos `*-preview.mp4` son recortes verticales sin sonido para el carrusel. Para regenerarlos a partir de los vídeos originales de 960 × 540 usa este comando en la raíz del proyecto.

```sh
for clip in hero-video atelier-story; do
  ffmpeg -i "public/taller/$clip.mp4" -an -vf 'crop=384:512,setsar=1' -c:v libx264 -crf 23 -preset medium -pix_fmt yuv420p -movflags +faststart "public/taller/$clip-preview.mp4"
done
```

El reproductor de cada vídeo conserva el archivo original. La caché de larga duración se aplica solo a los archivos con huella de Vite en `/assets/`. Si necesitas sustituir inmediatamente un recurso de `/taller/` o `/aula/`, usa un nombre de archivo nuevo y actualiza sus referencias.
