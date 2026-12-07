'use client';

import dynamic from 'next/dynamic';

export const ProductViewerLazy = dynamic(() => import('./ProductViewer'), {
  ssr: false,
  loading: () => (
    <div className="aspect-[4/3] w-full animate-pulse rounded-3xl bg-luxe md:aspect-[16/10]" />
  ),
});
