import type { Metadata } from 'next';
import { PageHero, Section } from '@/components/ui/PageHero';
import { NewsList } from '@/components/sections/News';

export const metadata: Metadata = {
  title: 'Actualités, promotions et événements',
  description:
    'Promotions, Journée Perkins, Foire internationale de Lomé, Portes ouvertes : les actualités de First Motors.',
  alternates: { canonical: '/actualites' },
};

export default function ActualitesPage() {
  return (
    <>
      <PageHero eyebrow="Actualités" title="Événements & offres." />
      <Section>
        <NewsList />
      </Section>
    </>
  );
}
