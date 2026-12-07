'use client';

import { useState } from 'react';
import { projects } from '@/content/projects';
import { poles } from '@/content/poles';
import { Section } from '@/components/ui/PageHero';
import { SiteImage } from '@/components/ui/SiteImage';
import { PendingImage } from '@/components/ui/PendingImage';

export function RealisationsGrid() {
  const [filter, setFilter] = useState<string>('all');
  const [main, ...rest] = projects.filter((p) => filter === 'all' || p.pole === filter);

  return (
    <Section dark>
      <div role="group" aria-label="Filtrer par pôle" className="flex flex-wrap gap-2">
        {[{ slug: 'all', title: 'Tous' }, ...poles].map((p) => (
          <button
            key={p.slug}
            type="button"
            aria-pressed={filter === p.slug}
            onClick={() => setFilter(p.slug)}
            className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${filter === p.slug ? 'border-gold bg-gold text-luxe' : 'border-paper/30 hover:border-gold'}`}
          >
            {p.title}
          </button>
        ))}
      </div>

      {!main && (
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <PendingImage label="Réalisations de ce pôle — photos à fournir" ratio="3/2" />
        </div>
      )}

      {main && (
        <article id={main.id} className="mt-12 scroll-mt-40">
          <div className="overflow-hidden rounded-3xl">
            <SiteImage
              id={main.images[0]!}
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="h-auto w-full"
            />
          </div>
          <h2 className="h-section mt-8">{main.title}</h2>
          <p className="mt-3 max-w-2xl text-paper/80">{main.text}</p>
          {main.images.length >= 3 && (
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <figure>
                <div className="overflow-hidden rounded-2xl">
                  <SiteImage
                    id={main.images[1]!}
                    sizes="(min-width: 768px) 600px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-sm">
                  <span className="font-bold text-gold">Avant</span> · le groupe posé sur sa dalle
                </figcaption>
              </figure>
              <figure>
                <div className="overflow-hidden rounded-2xl">
                  <SiteImage
                    id={main.images[2]!}
                    sizes="(min-width: 768px) 600px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-sm">
                  <span className="font-bold text-gold">Après</span> · le raccordement par nos
                  techniciens
                </figcaption>
              </figure>
            </div>
          )}
        </article>
      )}

      {rest.length > 0 && (
        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <li key={p.id} id={p.id} className="scroll-mt-40">
              <figure>
                <div
                  className="relative overflow-hidden rounded-2xl"
                  style={{ aspectRatio: p.tall ? '9/16' : '4/5' }}
                >
                  <SiteImage
                    id={p.thumb}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3">
                  <p className="font-semibold">{p.title}</p>
                  <p className="text-sm text-paper/70">{p.text}</p>
                </figcaption>
              </figure>
            </li>
          ))}
          <li>
            <PendingImage
              label="Photo d’installation client — à fournir (avec accord)"
              ratio="4/5"
            />
          </li>
        </ul>
      )}
    </Section>
  );
}
