'use client';

import Image, { type ImageLoaderProps } from 'next/image';
import { getImage } from '@/content/images';
import { PendingImage } from './PendingImage';

/**
 * Image du registre, servie en AVIF pré-généré (scripts/optimize-images.ts).
 * Le loader choisit la plus petite largeur générée ≥ largeur demandée.
 */
export function SiteImage({
  id,
  sizes,
  priority = false,
  className = '',
  fill = false,
  alt,
  pendingLabel,
  ratio,
}: {
  id: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  fill?: boolean;
  /** Remplace l'alt du registre ; "" pour une image décorative. */
  alt?: string;
  pendingLabel?: string;
  ratio?: string;
}) {
  const img = getImage(id);
  if (!img) return <PendingImage label={pendingLabel ?? 'Image à venir'} ratio={ratio ?? '4/3'} />;

  const loader = ({ width }: ImageLoaderProps) => {
    const w = img.widths.find((x) => x >= width) ?? img.widths[img.widths.length - 1];
    return `${img.src}-${w}.avif`;
  };

  return (
    <Image
      loader={loader}
      src={img.src}
      alt={alt ?? img.alt}
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      blurDataURL={img.blurDataURL}
      className={className}
      {...(fill ? { fill: true } : { width: img.width, height: img.height })}
    />
  );
}
