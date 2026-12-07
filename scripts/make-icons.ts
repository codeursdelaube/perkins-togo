/**
 * Marque First Motors (provisoire, en attendant le logo HD/SVG de l'entreprise) :
 * - public/brand/logo-first-motors.png : logo extrait de l'affiche officielle (marges retirées) ;
 * - icônes : monogramme « FM » aux couleurs du logo (orange des arcs, bleu de « MOTORS »).
 * Usage : node scripts/make-icons.ts
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const svg = (size: number) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#F6B04A"/><stop offset=".6" stop-color="#E07F22"/><stop offset="1" stop-color="#C2531B"/>
  </linearGradient></defs>
  <rect width="100" height="100" rx="20" fill="#FFFFFF"/>
  <path d="M18 34 A40 40 0 0 1 82 34" fill="none" stroke="url(#g)" stroke-width="7" stroke-dasharray="9 3"/>
  <text x="50" y="78" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-style="italic" font-weight="900" font-size="40" letter-spacing="-1"><tspan fill="#151515">F</tspan><tspan fill="#3FA6D6">M</tspan></text>
</svg>`);

const png = (size: number) => sharp(svg(size)).png().toBuffer();

/** ICO contenant des PNG (format accepté par tous les navigateurs). */
function ico(pngs: { size: number; data: Buffer }[]) {
  const header = Buffer.alloc(6 + 16 * pngs.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = header.length;
  pngs.forEach((p, i) => {
    const o = 6 + i * 16;
    header.writeUInt8(p.size >= 256 ? 0 : p.size, o);
    header.writeUInt8(p.size >= 256 ? 0 : p.size, o + 1);
    header.writeUInt16LE(1, o + 4);
    header.writeUInt16LE(32, o + 6);
    header.writeUInt32LE(p.data.length, o + 8);
    header.writeUInt32LE(offset, o + 12);
    offset += p.data.length;
  });
  return Buffer.concat([header, ...pngs.map((p) => p.data)]);
}

// Logo : extrait de l'affiche fournie par le client (jamais redessiné)
const POSTER = path.join(ROOT, 'assets-client/archive-first-motors/promo-precommande-2026-affiche-portrait.jpg');
await sharp(POSTER)
  .extract({ left: 680, top: 12, width: 186, height: 72 })
  .flatten({ background: '#ffffff' })
  .trim({ background: '#ffffff', threshold: 18 })
  .extend({ top: 4, bottom: 4, left: 6, right: 6, background: '#ffffff' })
  .png()
  .toFile(path.join(ROOT, 'public/brand/logo-first-motors.png'));
const lm = await sharp(path.join(ROOT, 'public/brand/logo-first-motors.png')).metadata();
console.log(`✓ public/brand/logo-first-motors.png ${lm.width}×${lm.height}`);

fs.writeFileSync(path.join(ROOT, 'app/icon.png'), await png(512));
fs.writeFileSync(path.join(ROOT, 'app/apple-icon.png'), await png(180));
fs.writeFileSync(
  path.join(ROOT, 'app/favicon.ico'),
  ico([
    { size: 16, data: await png(16) },
    { size: 32, data: await png(32) },
    { size: 48, data: await png(48) },
  ]),
);
console.log('✓ app/icon.png, app/apple-icon.png, app/favicon.ico');
