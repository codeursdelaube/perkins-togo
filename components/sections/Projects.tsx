'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { projects, pendingProjectSlots } from '@/content/projects';
import { SiteImage } from '@/components/ui/SiteImage';
import { PendingImage } from '@/components/ui/PendingImage';
import { Eyebrow, Reveal } from '@/components/ui/Reveal';

/** Carrousel natif (scroll-snap) : première vignette en grand, puis les autres, puis les emplacements en attente. */
export function ProjectsCarousel() {
  const row = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) =>
    row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <div>
      <div className="mb-6 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => scroll(-1)}
          className="flex size-11 items-center justify-center rounded-full border border-gold/50 hover:bg-gold hover:text-luxe"
          aria-label="Réalisation précédente"
        >
          ◀
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          className="flex size-11 items-center justify-center rounded-full border border-gold/50 hover:bg-gold hover:text-luxe"
          aria-label="Réalisation suivante"
        >
          ▶
        </button>
      </div>
      <ul
        ref={row}
        className="snap-row flex h-[min(70svh,620px)] gap-4 overflow-x-auto pb-2"
        tabIndex={0}
        aria-label="Réalisations"
      >
        {projects.map((p, i) => (
          <li
            key={p.id}
            className="h-full shrink-0"
            style={{ aspectRatio: p.tall ? '9/16' : '4/5' }}
          >
            <Link
              href={`/realisations#${p.id}`}
              className="group relative block h-full overflow-hidden rounded-2xl"
            >
              <SiteImage
                id={p.thumb}
                fill
                sizes={
                  i === 0 ? '(min-width: 768px) 500px, 80vw' : '(min-width: 768px) 400px, 70vw'
                }
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 pt-16">
                {i === 0 && (
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                    Dernière installation
                  </p>
                )}
                <p className={`mt-1 font-bold text-paper ${i === 0 ? 'text-2xl' : 'text-lg'}`}>
                  {p.title}
                </p>
              </div>
            </Link>
          </li>
        ))}
        {Array.from({ length: pendingProjectSlots }, (_, i) => (
          <li key={`pending-${i}`} className="h-full shrink-0" style={{ aspectRatio: '4/5' }}>
            <PendingImage
              label="Photo d’installation client — à fournir (avec accord)"
              ratio="4/5"
              className="h-full"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Projects() {
  return (
    <section
      data-section="projects"
      id="realisations"
      className="relative z-10 bg-luxe py-28 text-paper"
    >
      <div className="container-site">
        <Reveal>
          <Eyebrow className="text-gold">Réalisations</Eyebrow>
          <h2 className="h-section mt-5">Sur le terrain.</h2>
        </Reveal>
        <div className="mt-10">
          <ProjectsCarousel />
        </div>
        <Link
          href="/realisations"
          className="link-underline mt-8 inline-block font-semibold text-gold"
        >
          Toutes nos réalisations →
        </Link>
      </div>
    </section>
  );
}
