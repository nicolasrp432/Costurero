// Regenerar desde la raíz con Node, sharp y ffmpeg. Sin servicios de terceros.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { writeFileSync } from 'node:fs';
import { guiones } from '../src/data/guiones.js';
const sharp = createRequire(import.meta.url)('sharp');
const paths = [
  'M32 80H148V280H50V100H320V180H286V48H364V320',
  'M15 197L55 162 95 197 135 162 175 197 215 162 255 197 295 162 335 197 375 162',
  'M80 48V280L90 330 100 280V48ZM190 48V295Q200 350 210 295V48ZM300 48V250L310 335 320 250V48Z',
  'M15 250L65 194V185L70 194 115 250H150L200 194V185L205 194 250 250H285L335 194V185L340 194 385 250',
  'M95 38L178 140V335H222V140L305 38M200 141V335',
  'M15 50H385M105 50L145 295 185 50M225 50L265 295 305 50',
  'M105 30Q147 95 108 165Q65 226 89 338M295 30Q253 95 292 165Q335 226 311 338M110 109H290M84 237H316',
  'M90 320L95 130Q100 88 125 46L260 60V320ZM154 49L175 146 196 53M310 55V315M300 75L310 55 320 75',
  'M16 120H315Q375 120 375 180Q375 240 315 240H16M16 142H300V158H249M16 218H300V202H249',
  'M35 105L147 43Q200 109 253 43L365 105 345 180 295 156 295 327H105V156L55 180ZM140 66V292H260V66',
];
const labels = [
  'Guías del hilo',
  'Cruce entre capas',
  'Puntas de aguja',
  'Dobladillo a mano',
  'Cintas y espiral',
  'Pinzas gemelas',
  'Cintura y cadera',
  'Base y orillo',
  'Margen interior',
  'Vista del forro',
];
function lines(s) {
  const a = [''];
  for (let w of s.split(' ')) {
    if (a.at(-1).length + w.length > 33) a.push('');
    a[a.length - 1] += ' ' + w;
  }
  return a;
}
for (const [i, [title, ...steps]] of guiones.entries()) {
  const file = 'public/aula/' + (i + 1);
  const f = spawn(
    'ffmpeg',
    [
      '-v',
      'error',
      '-y',
      '-f',
      'rawvideo',
      '-pix_fmt',
      'rgb24',
      '-s',
      '1152x648',
      '-r',
      '10',
      '-i',
      '-',
      '-c:v',
      'libx264',
      '-preset',
      'veryfast',
      '-crf',
      '19',
      '-pix_fmt',
      'yuv420p',
      '-movflags',
      '+faststart',
      file + '.mp4',
    ],
    { stdio: ['pipe', 'ignore', 'inherit'] },
  );
  const done = once(f, 'close');
  let vtt = 'WEBVTT\n\n';
  for (const [j, [label, body]] of steps.entries()) {
    const stamp = (n) => '00:00:' + String(n * 12).padStart(2, '0') + '.000';
    vtt +=
      stamp(j) + ' --> ' + stamp(j + 1) + '\n' + label + '. ' + body + '\n\n';
    const svg = `<svg width="1152" height="648" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#a08d75" stroke-width="1"/></pattern></defs>
 <rect width="1152" height="648" fill="#fcf9f4"/><rect width="482" height="648" fill="#302922"/><rect x="36" y="106" width="410" height="396" fill="url(#grid)" opacity=".45"/>
 <path transform="translate(40 118)" d="${paths[i]}" stroke="#ebcd99" stroke-width="4" fill="none"/>
 <g font-family="Georgia" fill="#fff1d2"><text x="46" y="65" font-size="32" font-style="italic">El Costurero</text><text x="46" y="556" font-size="30">${labels[i]}</text></g>
 <g font-family="Arial" fill="#825925"><text x="535" y="78" font-size="24">LECCIÓN ${i + 1}     /     PASO ${j + 1} DE 3</text>
 <text x="535" y="155" font-size="41" fill="#302922" font-family="Georgia">${title}</text><text x="535" y="238" font-size="32">${label}</text>
 ${lines(body)
   .map(
     (s, k) =>
       '<text x="535" y="' +
       (302 + 40 * k) +
       '" fill="#302922" font-size="30">' +
       s.trim() +
       '</text>',
   )
   .join('')}</g></svg>`;
    const base = await sharp(Buffer.from(svg)).removeAlpha().raw().toBuffer();
    for (let n = 0; n < 120; n++) {
      const frame = Buffer.from(base);
      for (let x = 0; x < (n + 1) * 9.6; x++)
        for (let y = 638; y < 648; y++)
          frame.writeUIntBE(0xc87845, (y * 1152 + x) * 3, 3);
      for (let x = 40; x <= 40 + Math.min(n / 85, 1) * 403; x++)
        if (x % 15 < 9)
          for (let y = 488; y < 492; y++)
            frame.writeUIntBE(0xf4cb85, (y * 1152 + x) * 3, 3);
      if (!f.stdin.write(frame)) await once(f.stdin, 'drain');
    }
  }
  f.stdin.end();
  if ((await done)[0]) throw Error(file);
  writeFileSync(file + '.vtt', vtt.trimEnd() + '\n');
  console.log(file);
}
