// Ejecutar con node scripts/miniaturas.mjs y sharp instalado al renovar la campaña.
// Los originales se conservan para las ampliaciones y pantallas de alta densidad.
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
const sharp = createRequire(import.meta.url)('sharp');
const models =
  'noche invitada abrigo novia denim traje bata gabardina encaje falda sastre delantal hogar'.split(
    ' ',
  );
for (const width of [320, 640]) {
  const dir = 'public/taller/' + width;
  await mkdir(dir, { recursive: true });
  for (const id of models) {
    await sharp('public/taller/' + id + '.webp')
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 84, alphaQuality: 90, effort: 5 })
      .toFile(dir + '/' + id + '.webp');
  }
}
