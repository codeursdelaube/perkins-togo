import type { ReactNode } from 'react';
import { Eyebrow } from './Reveal';
import { SiteImage } from './SiteImage';

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
  image,
  imagePosition = 'center',
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  /** Image de fond (registre), avec dégradé noir à gauche pour le texte. */
  image?: string;
  /** Point focal CSS de l'image de fond (ex. '55% 10%'). */
  imagePosition?: string;
}) {
  return (
    <section
      className={`relative overflow-hidden bg-luxe pb-20 pt-40 text-paper md:pb-24 md:pt-44 ${image ? 'flex min-h-[min(85svh,760px)] items-end' : ''}`}
    >
      {image ? (
        <div
          className="absolute inset-0"
          style={{ '--pos': imagePosition } as React.CSSProperties}
        >
          <SiteImage
            id={image}
            fill
            priority
            sizes="100vw"
            className="object-cover [object-position:var(--pos)]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-luxe via-luxe/75 to-luxe/0"
          />
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-luxe/90 to-transparent"
          />
        </div>
      ) : (
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(229,138,43,0.22),transparent_65%)]"
        />
      )}
      <div className="container-site relative">
        <Eyebrow className="text-gold">{eyebrow}</Eyebrow>
        <h1 className="h-display mt-6 max-w-5xl">{title}</h1>
        {intro && <div className="mt-6 max-w-2xl text-lg text-paper/85">{intro}</div>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gold-gradient" />
    </section>
  );
}

export function Section({
  children,
  className = '',
  dark = false,
  id,
}: {
  children: ReactNode;
  className?: string;
  dark?: boolean;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`relative z-10 py-20 md:py-28 ${dark ? 'bg-luxe text-paper' : 'bg-studio text-ink'} ${className}`}
    >
      <div className="container-site">{children}</div>
    </section>
  );
}
