'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Product } from '@/content/types';
import { SiteImage } from '@/components/ui/SiteImage';

const USAGES: { v: Product['usages'][number] | 'all'; l: string }[] = [
  { v: 'all', l: 'Tous usages' },
  { v: 'villa', l: 'Villa' },
  { v: 'commerce', l: 'Commerce, PME' },
  { v: 'industrie', l: 'Industrie, chantier' },
  { v: 'sante', l: 'Santé' },
];
const RANGES = [
  { v: 'all', l: 'Toutes puissances', test: () => true },
  { v: 'small', l: '≤ 50 kVA', test: (k: number) => k <= 50 },
  { v: 'mid', l: '51 – 200 kVA', test: (k: number) => k > 50 && k <= 200 },
  { v: 'big', l: '> 200 kVA', test: (k: number) => k > 200 },
];

export function GammeFilter({ products }: { products: Product[] }) {
  const [usage, setUsage] = useState<string>('all');
  const [range, setRange] = useState<string>('all');
  const r = RANGES.find((x) => x.v === range)!;
  const list = products
    .filter((p) => usage === 'all' || p.usages.includes(usage as Product['usages'][number]))
    .filter((p) => r.test(p.kva))
    .sort((a, b) => a.kva - b.kva);

  const chip = (active: boolean) =>
    `min-h-11 rounded-full border px-4 py-2 text-sm font-semibold ${active ? 'border-ink bg-ink text-paper' : 'border-ink/20 hover:border-ink'}`;

  return (
    <div>
      <div className="flex flex-col gap-4">
        <div role="group" aria-label="Filtrer par puissance" className="flex flex-wrap gap-2">
          {RANGES.map((x) => (
            <button
              key={x.v}
              type="button"
              className={chip(range === x.v)}
              aria-pressed={range === x.v}
              onClick={() => setRange(x.v)}
            >
              {x.l}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Filtrer par usage" className="flex flex-wrap gap-2">
          {USAGES.map((x) => (
            <button
              key={x.v}
              type="button"
              className={chip(usage === x.v)}
              aria-pressed={usage === x.v}
              onClick={() => setUsage(x.v)}
            >
              {x.l}
            </button>
          ))}
        </div>
      </div>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {list.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/energie/groupes-electrogenes/${p.slug}`}
              className="group block h-full overflow-hidden rounded-3xl border border-ink/10 bg-white transition-shadow hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#E9E6DF]">
                <SiteImage
                  id={p.photo ?? 'generateur-placeholder'}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  pendingLabel="Photo du modèle — à fournir"
                />
                {!p.photo && (
                  <span className="absolute bottom-2 left-2 rounded-full bg-white/85 px-2 py-0.5 text-[11px] text-ink/70">
                    Illustration 3D
                  </span>
                )}
              </div>
              <div className="p-7">
                <p className="text-5xl font-extrabold tabular-nums text-gold-gradient">
                  {p.kva}
                  <span className="ml-1 text-2xl">kVA</span>
                </p>
                <h3 className="mt-4 text-lg font-bold">{p.name}</h3>
                <p className="mt-1 text-sm text-ink/70">{p.price ?? 'Prix sur devis'}</p>
                <span className="mt-5 inline-block font-semibold">
                  <span className="link-underline">Voir la fiche</span> →
                </span>
              </div>
            </Link>
          </li>
        ))}
        {list.length === 0 && (
          <li className="text-ink/70">
            Aucun modèle publié dans cette catégorie pour l’instant. Contactez-nous : la gamme
            complète est disponible sur demande.
          </li>
        )}
      </ul>
      {/* TODO(contenu) : gamme Perkins complète */}
      <p className="mt-6 text-sm text-ink/60">La gamme complète est disponible sur demande.</p>
    </div>
  );
}
