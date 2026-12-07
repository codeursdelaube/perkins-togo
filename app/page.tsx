import type { Metadata } from 'next';
import { HomeExperience } from '@/components/scroll/HomeExperience';
import { Hero } from '@/components/sections/Hero';
import { Silence } from '@/components/sections/Silence';
import { Control } from '@/components/sections/Control';
import { Opening } from '@/components/sections/Opening';
import { Exploded } from '@/components/sections/Exploded';
import { Running } from '@/components/sections/Running';
import { BuySafe } from '@/components/sections/BuySafe';
import { Poles } from '@/components/sections/Poles';
import { Trades } from '@/components/sections/Trades';
import { News } from '@/components/sections/News';
import { Projects } from '@/components/sections/Projects';
import { ContactCta } from '@/components/sections/ContactCta';

export const metadata: Metadata = {
  title: 'First Motors — Groupes électrogènes Perkins, santé, mobilité, BTP à Lomé',
  description:
    'Représentant exclusif des groupes électrogènes Perkins au Togo. Équipements médicaux, réactifs de laboratoire, véhicules, engins BTP et matériel agricole à Lomé. Vente à crédit.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <HomeExperience>
      <Hero />
      <Silence />
      <Control />
      <Opening />
      <Exploded />
      <Running />
      <BuySafe />
      <Poles />
      <Trades />
      <News />
      <Projects />
      <ContactCta />
    </HomeExperience>
  );
}
