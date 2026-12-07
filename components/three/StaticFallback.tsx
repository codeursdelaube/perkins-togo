'use client';

import { useState } from 'react';
import { useSceneStore } from '@/store/scene';

/**
 * Mode « static » (pas de WebGL, économie de données) : images du modèle dans les états de la timeline.
 * Générées par `npm run images:render` (scripts/render-model.ts).
 */
const IMAGES: Record<string, string> = {
  hero: '/images/fallback/hero.webp',
  silence: '/images/fallback/grilles.webp',
  control: '/images/fallback/commande.webp',
  opening: '/images/fallback/ouvert.webp',
  exploded: '/images/fallback/eclate.webp',
  running: '/images/fallback/marche.webp',
  buysafe: '/images/fallback/marche.webp',
  contact: '/images/fallback/hero.webp',
};

export function StaticFallback() {
  const section = useSceneStore((s) => s.activeSection);
  const [broken, setBroken] = useState<Record<string, boolean>>({});
  const src = IMAGES[section];
  if (!src || broken[src]) return null;
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 flex items-start justify-center pt-24 md:items-center md:justify-end md:pr-[6vw] md:pt-0"
      aria-hidden="true"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        className="max-h-[45vh] w-auto md:max-h-[70vh] md:max-w-[50vw]"
        onError={() => setBroken((b) => ({ ...b, [src]: true }))}
      />
    </div>
  );
}
