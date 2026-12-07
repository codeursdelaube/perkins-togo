import { imageJobs, type ImageSource } from './images.config.ts';
import generated from './images.generated.json';

export type SiteImage = {
  id: string;
  /** Chemin de base, sans largeur ni extension : `${src}-${largeur}.avif` */
  src: string;
  alt: string;
  width: number;
  height: number;
  widths: number[];
  blurDataURL: string;
  source: ImageSource;
  author?: string;
  sourceUrl?: string;
  license: string;
  usage: 'illustration' | 'preuve';
  pages: string[];
};

const gen = generated as Record<
  string,
  { base: string; widths: number[]; width: number; height: number; blurDataURL: string }
>;

export const images: Record<string, SiteImage> = Object.fromEntries(
  imageJobs
    .filter((j) => gen[j.id])
    .map((j) => {
      const g = gen[j.id]!;
      const img: SiteImage = {
        id: j.id,
        src: g.base,
        alt: j.alt,
        width: g.width,
        height: g.height,
        widths: g.widths,
        blurDataURL: g.blurDataURL,
        source: j.source,
        author: j.author,
        sourceUrl: j.sourceUrl,
        license: j.license,
        usage: j.usage,
        pages: j.pages,
      };
      return [j.id, img];
    }),
);

/** null si l'image n'a pas encore été générée : afficher un PendingImage. */
export const getImage = (id: string): SiteImage | null => images[id] ?? null;
