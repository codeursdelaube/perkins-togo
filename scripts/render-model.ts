/**
 * Photographie le modèle 3D (page /dev/render) : images de repli, Open Graph, placeholder produit.
 * Prérequis : le site tourne (npm run dev ou npm start).
 * Usage : node scripts/render-model.ts [url=http://localhost:3000]
 * Navigateur : Chrome installé (CHROME_PATH pour un autre chemin).
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(import.meta.dirname, '..');
const BASE = process.argv[2] ?? 'http://localhost:3000';
const CHROME =
  process.env.CHROME_PATH ??
  (process.platform === 'win32'
    ? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
    : process.platform === 'darwin'
      ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
      : '/usr/bin/google-chrome');

const SHOTS: { view: string; w: number; h: number; out: string; format: 'webp' | 'jpg' | 'png' }[] = [
  { view: 'hero', w: 1600, h: 1200, out: 'public/images/fallback/hero.webp', format: 'webp' },
  { view: 'grilles', w: 1600, h: 1200, out: 'public/images/fallback/grilles.webp', format: 'webp' },
  { view: 'commande', w: 1600, h: 1200, out: 'public/images/fallback/commande.webp', format: 'webp' },
  { view: 'ouvert', w: 1600, h: 1200, out: 'public/images/fallback/ouvert.webp', format: 'webp' },
  { view: 'eclate', w: 1600, h: 1200, out: 'public/images/fallback/eclate.webp', format: 'webp' },
  { view: 'marche', w: 1600, h: 1200, out: 'public/images/fallback/marche.webp', format: 'webp' },
  { view: 'og-accueil', w: 1200, h: 630, out: 'public/images/og/accueil.jpg', format: 'jpg' },
  { view: 'og-energie', w: 1200, h: 630, out: 'public/images/og/energie.jpg', format: 'jpg' },
  // passe ensuite par scripts/optimize-images.ts (registre : generateur-placeholder)
  { view: 'produit', w: 1200, h: 900, out: 'assets-source/renders/generateur-placeholder.png', format: 'png' },
];

const browser = await chromium.launch({
  executablePath: CHROME,
  args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'],
});
try {
  for (const s of SHOTS) {
    const page = await browser.newPage({ viewport: { width: s.w, height: s.h } });
    await page.goto(`${BASE}/dev/render?view=${s.view}`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => (window as unknown as { __renderReady?: boolean }).__renderReady === true, null, {
      timeout: 60_000,
    });
    await page.waitForTimeout(400);
    const png = await page.screenshot({ type: 'png' });
    const out = path.join(ROOT, s.out);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const img = sharp(png);
    if (s.format === 'webp') await img.webp({ quality: 78 }).toFile(out);
    else if (s.format === 'jpg') await img.jpeg({ quality: 82, mozjpeg: true }).toFile(out);
    else await img.png().toFile(out);
    console.log(`✓ ${s.view.padEnd(11)} → ${s.out} (${(fs.statSync(out).size / 1024).toFixed(0)} Ko)`);
    await page.close();
  }
} finally {
  await browser.close();
}
