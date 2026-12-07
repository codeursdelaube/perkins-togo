import type { Metadata } from 'next';
import { PageHero, Section } from '@/components/ui/PageHero';
import { Eyebrow } from '@/components/ui/Reveal';
import { PoleCards } from '@/components/sections/Poles';
import { company } from '@/content/company';

export const metadata: Metadata = {
  title: 'Le groupe',
  openGraph: { images: [{ url: '/images/og/contact.jpg', width: 1200, height: 630 }] },
  description:
    'First Motors, entreprise togolaise multi-activités basée à Lomé : énergie, santé, mobilité, BTP et agro, représentation commerciale.',
  alternates: { canonical: '/a-propos' },
};

export default function AProposPage() {
  return (
    <>
      <PageHero
        eyebrow="Notre siège et showroom à Lomé"
        title={
          <>
            First <span className="text-gold-gradient">Motors</span>
          </>
        }
        intro={company.description}
        image="facade-showroom-21x9"
        imagePosition="58% 0%"
      />
      <Section>
        {/* TODO(contenu) : présentation, histoire et vision du groupe */}
        <Eyebrow className="text-gold-ink">Nos pôles</Eyebrow>
        <div className="mt-8">
          <PoleCards />
        </div>
      </Section>
      <Section dark>
        <Eyebrow className="text-gold">Partenaires</Eyebrow>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {company.partners.map((p) => (
            <li key={p.name} className="rounded-2xl border border-gold/40 p-6">
              <p className="text-2xl font-extrabold">{p.name}</p>
              <p className="mt-2 text-sm text-paper/75">{p.role}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
