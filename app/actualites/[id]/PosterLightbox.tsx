'use client';

import { useRef } from 'react';
import { SiteImage } from '@/components/ui/SiteImage';
import { getImage } from '@/content/images';

/** Affiche affichée en entier (jamais recadrée), avec un clic pour l'agrandir. */
export function PosterLightbox({ id }: { id: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const img = getImage(id);
  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="group block w-full overflow-hidden rounded-2xl text-left"
        aria-label="Agrandir l’affiche"
      >
        <SiteImage
          id={id}
          priority
          sizes="(min-width: 1024px) 480px, 100vw"
          className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <span className="mt-2 block text-sm text-paper/60">Cliquer pour agrandir</span>
      </button>
      <dialog
        ref={dialog}
        className="m-auto max-h-[95svh] max-w-[95vw] bg-transparent p-0 backdrop:bg-black/85"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        {img && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`${img.src}-${img.width}.avif`}
            alt={img.alt}
            className="max-h-[90svh] w-auto"
            width={img.width}
            height={img.height}
          />
        )}
        <form method="dialog" className="mt-2 text-center">
          <button className="min-h-11 rounded-full bg-paper px-6 font-semibold text-ink">
            Fermer
          </button>
        </form>
      </dialog>
    </>
  );
}
