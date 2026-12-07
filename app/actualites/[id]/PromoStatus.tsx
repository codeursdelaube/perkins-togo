'use client';

import { useNow } from '@/lib/useNow';

/** « Offre terminée » s'affiche d'elle-même une fois la date de fin passée (heure de Lomé = UTC). */
export function PromoStatus({ start, end }: { start: string; end: string }) {
  const now = useNow(60_000);
  if (now === null) return null;
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  const [label, cls] =
    now > e
      ? ['Offre terminée', 'bg-paper/15 text-paper']
      : now < s
        ? ['Bientôt', 'bg-gold text-luxe']
        : ['Offre en cours', 'bg-promo text-white'];
  return (
    <span className={`inline-block rounded-full px-4 py-1.5 text-sm font-bold ${cls}`}>
      {label}
    </span>
  );
}
