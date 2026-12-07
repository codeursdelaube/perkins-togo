'use client';

import dynamic from 'next/dynamic';

/** Formulaire chargé à part : il est en bas de l'accueil, inutile dans le JS initial. */
export const QuoteFormLazy = dynamic(() => import('./QuoteForm').then((m) => m.QuoteForm), {
  loading: () => <div className="min-h-[520px] animate-pulse rounded-2xl bg-ink/5" />,
});
