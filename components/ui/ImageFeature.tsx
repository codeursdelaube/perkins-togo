import type { ReactNode } from 'react';
import { SiteImage } from './SiteImage';
import { Eyebrow } from './Reveal';

/** Image + texte côte à côte (photo réelle de l'entreprise). */
export function ImageFeature({
  image,
  eyebrow,
  title,
  children,
  reverse = false,
  dark = false,
  portrait = false,
}: {
  image: string;
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
  reverse?: boolean;
  dark?: boolean;
  /** Image verticale : colonne plus étroite. */
  portrait?: boolean;
}) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      <div
        className={`overflow-hidden rounded-3xl ${portrait ? 'mx-auto w-full max-w-md lg:col-span-5' : 'lg:col-span-7'} ${reverse ? 'lg:order-2' : ''}`}
      >
        <SiteImage
          id={image}
          sizes={
            portrait
              ? '(min-width: 1024px) 448px, 100vw'
              : '(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw'
          }
          className="h-auto w-full"
        />
      </div>
      <div className={portrait ? 'lg:col-span-6 lg:col-start-7' : 'lg:col-span-5'}>
        <Eyebrow className={dark ? 'text-gold' : 'text-gold-ink'}>{eyebrow}</Eyebrow>
        <h2 className="h-section mt-5">{title}</h2>
        <div className={`mt-5 text-lg ${dark ? 'text-paper/80' : 'text-ink/80'}`}>{children}</div>
      </div>
    </div>
  );
}
