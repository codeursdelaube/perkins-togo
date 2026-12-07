/**
 * Optimise les images du registre (content/images.config.ts) :
 * recadrage, AVIF (q50) + WebP (q72) aux largeurs ≤ source, EXIF supprimés,
 * placeholder flou, budgets de poids (échec si dépassé), IMAGES-CREDITS.md.
 *
 * Usage : node scripts/optimize-images.ts
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { imageJobs, budgets, type ImageJob } from '../content/images.config.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const PUBLIC = path.join(ROOT, 'public');
const OUT_JSON = path.join(ROOT, 'content', 'images.generated.json');

interface Generated {
  base: string; // /images/dir/name (sans largeur ni extension)
  widths: number[];
  width: number;
  height: number;
  blurDataURL: string;
}

function parseRatio(r: string) {
  const [w, h] = r.split('/').map(Number);
  return w! / h!;
}

/** Zone de recadrage autour d'un point focal fractionnaire. */
function cropBox(W: number, H: number, ratio: number, fx: number, fy: number) {
  let w = W;
  let h = Math.round(W / ratio);
  if (h > H) {
    h = H;
    w = Math.round(H * ratio);
  }
  const left = Math.min(Math.max(0, Math.round(fx * W - w / 2)), W - w);
  const top = Math.min(Math.max(0, Math.round(fy * H - h / 2)), H - h);
  return { left, top, width: w, height: h };
}

async function processJob(job: ImageJob): Promise<Generated | null> {
  const input = path.join(ROOT, job.input);
  if (!fs.existsSync(input)) {
    console.warn(`⚠ ${job.id} : source absente (${job.input}) — ignorée`);
    return null;
  }
  // rotate() applique l'orientation EXIF ; sharp ne recopie aucune métadonnée par défaut (GPS supprimé)
  const src = sharp(input).rotate();
  const meta = await src.metadata();
  const W = meta.autoOrient?.width ?? meta.width!;
  const H = meta.autoOrient?.height ?? meta.height!;

  let pipeline = sharp(input).rotate();
  let cw = W;
  let ch = H;
  if (job.ratio) {
    const ratio = parseRatio(job.ratio);
    if (job.focus === 'attention') {
      const tw = Math.min(W, Math.round(H * ratio));
      const th = Math.round(tw / ratio);
      pipeline = pipeline.resize(tw, th, { fit: 'cover', position: sharp.strategy.attention });
      cw = tw;
      ch = th;
    } else {
      const f = job.focus && job.focus !== 'centre' ? job.focus : { x: 0.5, y: 0.5 };
      const box = cropBox(W, H, ratio, f.x, f.y);
      pipeline = pipeline.extract(box);
      cw = box.width;
      ch = box.height;
    }
  }
  const master = await pipeline.toBuffer();

  // Jamais d'agrandissement : uniquement les largeurs ≤ largeur recadrée
  let widths = job.widths.filter((w) => w <= cw);
  if (widths.length === 0 || Math.max(...widths) < cw * 0.9) widths = [...new Set([...widths, cw])];
  widths.sort((a, b) => a - b);

  const dir = path.join(PUBLIC, 'images', job.dir);
  fs.mkdirSync(dir, { recursive: true });
  const sizes: Record<number, number> = {};
  for (const w of widths) {
    const resized = sharp(master).resize({ width: w, withoutEnlargement: true });
    const avif = await resized.clone().avif({ quality: 50, effort: 6 }).toBuffer();
    const webp = await resized.clone().webp({ quality: 72 }).toBuffer();
    fs.writeFileSync(path.join(dir, `${job.name}-${w}.avif`), avif);
    fs.writeFileSync(path.join(dir, `${job.name}-${w}.webp`), webp);
    sizes[w] = avif.length;
  }

  // Budget
  const b = budgets[job.budget];
  const at = widths.filter((w) => w <= b.at).pop() ?? widths[0]!;
  const kb = sizes[at]! / 1024;
  if (kb > b.kb) throw new Error(`✗ ${job.id} : ${kb.toFixed(0)} Ko en AVIF ${at}px > budget ${job.budget} (${b.kb} Ko)`);

  // Placeholder flou 16 px
  const blur = await sharp(master).resize(16).webp({ quality: 40 }).toBuffer();

  // Open Graph JPG 1200×630
  if (job.og) {
    const ogPath = path.join(PUBLIC, 'images', job.og);
    fs.mkdirSync(path.dirname(ogPath), { recursive: true });
    await sharp(input).rotate().resize(1200, 630, { fit: 'cover', position: 'centre' }).jpeg({ quality: 80, mozjpeg: true }).toFile(ogPath);
  }

  const height = Math.round((widths[widths.length - 1]! * ch) / cw);
  console.log(`✓ ${job.id.padEnd(32)} ${cw}×${ch} → [${widths.join(', ')}]  ${kb.toFixed(0)} Ko @${at}`);
  return {
    base: `/images/${job.dir}/${job.name}`,
    widths,
    width: widths[widths.length - 1]!,
    height,
    blurDataURL: `data:image/webp;base64,${blur.toString('base64')}`,
  };
}

function writeCredits() {
  const lines = [
    '# Crédits des images',
    '',
    '> Fichier généré par `node scripts/optimize-images.ts` à partir de `content/images.config.ts`. Ne pas modifier à la main.',
    '',
    '| Image | Source | Auteur | Licence | Usage | Pages |',
    '|---|---|---|---|---|---|',
  ];
  const seen = new Set<string>();
  for (const j of imageJobs) {
    const key = j.input;
    if (seen.has(key)) continue;
    seen.add(key);
    const author = j.author ? (j.sourceUrl ? `[${j.author}](${j.sourceUrl})` : j.author) : j.source === 'client' ? 'First Motors' : '—';
    const pages = [...new Set(imageJobs.filter((x) => x.input === key).flatMap((x) => x.pages))].join(', ');
    lines.push(`| ${path.basename(j.input)} | ${j.source} | ${author} | ${j.license} | ${j.usage} | ${pages} |`);
  }
  fs.writeFileSync(path.join(ROOT, 'IMAGES-CREDITS.md'), lines.join('\n') + '\n');
}

const result: Record<string, Generated> = {};
let failed = false;
for (const job of imageJobs) {
  try {
    const g = await processJob(job);
    if (g) result[job.id] = g;
  } catch (e) {
    failed = true;
    console.error((e as Error).message);
  }
}
fs.writeFileSync(OUT_JSON, JSON.stringify(result, null, 2) + '\n');
writeCredits();
if (failed) {
  console.error('\nÉchec : au moins une image dépasse son budget.');
  process.exit(1);
}
console.log(`\n${Object.keys(result).length} images · content/images.generated.json · IMAGES-CREDITS.md`);
