/**
 * Photos de banque via les API officielles uniquement (jamais de scraping).
 *
 * 1) Chercher des candidats :   node scripts/fetch-stock.ts search [slotId]
 *    → assets-source/stock/candidates/<slot>/*.jpg (aperçus) + candidates.json
 * 2) Retenir une photo :        node scripts/fetch-stock.ts pick <slotId> <pexels|unsplash>:<photoId>
 *    → télécharge l'original (≥ 2400 px) dans assets-source/stock/<slot>.jpg,
 *      déclenche download_location (exigence Unsplash) et affiche l'entrée à coller dans content/images.config.ts.
 *
 * Clés dans .env.local : PEXELS_API_KEY et/ou UNSPLASH_ACCESS_KEY.
 */
import fs from 'node:fs';
import path from 'node:path';
import { stockSlots } from '../content/stock.config.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIR = path.join(ROOT, 'assets-source', 'stock');

// .env.local (sans dépendance)
const envFile = path.join(ROOT, '.env.local');
if (fs.existsSync(envFile))
  for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*"?([^"]*)"?\s*$/);
    if (m && !process.env[m[1]!]) process.env[m[1]!] = m[2];
  }
const PEXELS = process.env.PEXELS_API_KEY;
const UNSPLASH = process.env.UNSPLASH_ACCESS_KEY;

interface Candidate {
  provider: 'pexels' | 'unsplash';
  id: string;
  author: string;
  sourceUrl: string;
  preview: string;
  width: number;
  height: number;
  alt: string;
  query: string;
}

async function getJson(url: string, headers: Record<string, string>) {
  const r = await fetch(url, { headers });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json() as Promise<any>; // eslint-disable-line @typescript-eslint/no-explicit-any
}

async function searchPexels(q: string, orientation: string): Promise<Candidate[]> {
  if (!PEXELS) return [];
  const j = await getJson(
    `https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&orientation=${orientation}&per_page=6`,
    { Authorization: PEXELS },
  );
  return j.photos.map((p: any) => ({ // eslint-disable-line @typescript-eslint/no-explicit-any
    provider: 'pexels',
    id: String(p.id),
    author: p.photographer,
    sourceUrl: p.url,
    preview: p.src.medium,
    width: p.width,
    height: p.height,
    alt: p.alt ?? '',
    query: q,
  }));
}

async function searchUnsplash(q: string, orientation: string): Promise<Candidate[]> {
  if (!UNSPLASH) return [];
  const o = orientation === 'square' ? 'squarish' : orientation;
  const j = await getJson(
    `https://api.unsplash.com/search/photos?query=${encodeURIComponent(q)}&orientation=${o}&per_page=6`,
    { Authorization: `Client-ID ${UNSPLASH}`, 'Accept-Version': 'v1' },
  );
  return j.results.map((p: any) => ({ // eslint-disable-line @typescript-eslint/no-explicit-any
    provider: 'unsplash',
    id: p.id,
    author: p.user.name,
    sourceUrl: p.links.html,
    preview: p.urls.small,
    width: p.width,
    height: p.height,
    alt: p.alt_description ?? '',
    query: q,
  }));
}

async function download(url: string, to: string, headers: Record<string, string> = {}) {
  const r = await fetch(url, { headers });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.writeFileSync(to, Buffer.from(await r.arrayBuffer()));
}

const [cmd, slotArg, pickArg] = process.argv.slice(2);
if (!PEXELS && !UNSPLASH) {
  console.error('Aucune clé : ajoutez PEXELS_API_KEY et/ou UNSPLASH_ACCESS_KEY dans .env.local');
  process.exit(1);
}

if (cmd === 'search') {
  for (const slot of stockSlots.filter((s) => !slotArg || s.id === slotArg)) {
    const out = path.join(DIR, 'candidates', slot.id);
    const all: Candidate[] = [];
    for (const q of slot.queries) {
      all.push(...(await searchPexels(q, slot.orientation)), ...(await searchUnsplash(q, slot.orientation)));
    }
    fs.mkdirSync(out, { recursive: true });
    for (const c of all) await download(c.preview, path.join(out, `${c.provider}-${c.id}.jpg`));
    fs.writeFileSync(path.join(out, 'candidates.json'), JSON.stringify(all, null, 2));
    console.log(`✓ ${slot.id} : ${all.length} candidats`);
  }
} else if (cmd === 'pick' && slotArg && pickArg) {
  const slot = stockSlots.find((s) => s.id === slotArg);
  if (!slot) throw new Error(`emplacement inconnu : ${slotArg}`);
  const [provider, id] = pickArg.split(':') as ['pexels' | 'unsplash', string];
  const to = path.join(DIR, `${slot.id}.jpg`);
  let author = '';
  let sourceUrl = '';
  if (provider === 'pexels') {
    const p = await getJson(`https://api.pexels.com/v1/photos/${id}`, { Authorization: PEXELS! });
    await download(p.src.original, to);
    author = p.photographer;
    sourceUrl = p.url;
  } else {
    const h = { Authorization: `Client-ID ${UNSPLASH}`, 'Accept-Version': 'v1' };
    const p = await getJson(`https://api.unsplash.com/photos/${id}`, h);
    await getJson(p.links.download_location, h); // exigence de l'API Unsplash
    await download(`${p.urls.raw}&w=2400&fm=jpg&q=85`, to);
    author = p.user.name;
    sourceUrl = p.links.html;
  }
  console.log(`✓ ${to}\n\nÀ ajouter dans content/images.config.ts :\n`);
  console.log(`  {
    id: '${slot.id}',
    input: 'assets-source/stock/${slot.id}.jpg',
    dir: '${slot.dir}',
    name: '${slot.id}',
    ratio: '${slot.ratio}',
    focus: 'attention',
    widths: [640, 1024, 1600, 2400],
    budget: '${slot.ratio === '21/9' ? 'banner' : 'card'}',
    alt: 'TODO : décrire en français ce que montre la photo',
    source: '${provider}',
    author: ${JSON.stringify(author)},
    sourceUrl: '${sourceUrl}',
    license: '${provider === 'pexels' ? 'Pexels License' : 'Unsplash License'}',
    usage: 'illustration',
    pages: ${JSON.stringify(slot.pages)},
  },`);
} else {
  console.log('Usage : search [slotId] | pick <slotId> <pexels|unsplash>:<id>');
}
