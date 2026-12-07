import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { RealisationsGrid } from './RealisationsGrid';

export const metadata: Metadata = {
  title: 'Réalisations',
  description:
    'Installations et livraisons de First Motors au Togo : énergie, santé, mobilité, BTP et agro.',
  alternates: { canonical: '/realisations' },
};

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Réalisations"
        title="Sur le terrain."
        intro="Installations et livraisons de First Motors."
      />
      <RealisationsGrid />
    </>
  );
}
