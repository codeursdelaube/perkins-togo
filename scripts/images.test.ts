import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { imageJobs } from '../content/images.config.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const generated = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/images.generated.json'), 'utf8')) as Record<
  string,
  { base: string; widths: number[] }
>;
const STOCK = new Set(['unsplash', 'pexels', 'pixabay']);

test('ids uniques', () => {
  const ids = imageJobs.map((j) => j.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("« preuve » uniquement pour les images du client", () => {
  for (const j of imageJobs) if (j.usage === 'preuve') assert.equal(j.source, 'client', `${j.id} : preuve sans source client`);
});

test('images de banque : auteur et URL obligatoires', () => {
  for (const j of imageJobs)
    if (STOCK.has(j.source)) {
      assert.ok(j.author, `${j.id} : auteur manquant`);
      assert.ok(j.sourceUrl?.startsWith('https://'), `${j.id} : sourceUrl manquante`);
    }
});

test('alt en français non vide, sans empilement de mots-clés', () => {
  for (const j of imageJobs) {
    assert.ok(j.alt.trim().length > 15, `${j.id} : alt trop court`);
    assert.ok(!/,\s*\w+,\s*\w+,\s*\w+,/.test(j.alt), `${j.id} : alt ressemble à une liste de mots-clés`);
  }
});

test('aucune source dans public/ ni venant de TikTok/Google', () => {
  for (const j of imageJobs) {
    assert.ok(!j.input.startsWith('public/'), `${j.id} : la source ne doit pas être publiée`);
    assert.ok(!/tiktok|google|facebook/i.test(j.sourceUrl ?? ''), `${j.id} : source interdite`);
  }
});

test('le doublon de l’affiche n’est pas publié', () => {
  assert.ok(!imageJobs.some((j) => j.input.includes('doublon')));
});

test('fichiers générés présents', () => {
  for (const [id, g] of Object.entries(generated))
    for (const w of g.widths)
      for (const ext of ['avif', 'webp'])
        assert.ok(fs.existsSync(path.join(ROOT, 'public', `${g.base}-${w}.${ext}`)), `${id} : ${g.base}-${w}.${ext} manquant`);
});
