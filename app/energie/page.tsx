import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero, Section } from '@/components/ui/PageHero';
import { ButtonLink } from '@/components/ui/Button';
import { CallButton, WhatsAppButton } from '@/components/ui/ContactLinks';
import { Eyebrow } from '@/components/ui/Reveal';
import { ImageFeature } from '@/components/ui/ImageFeature';
import { phones } from '@/content/company';

export const metadata: Metadata = {
  title: 'Énergie — groupes électrogènes Perkins et renouvelables',
  description:
    'Représentant exclusif des groupes électrogènes Perkins au Togo. Solutions d’énergies renouvelables hospitalières et rurales. Lomé.',
  alternates: { canonical: '/energie' },
  openGraph: { images: [{ url: '/images/og/energie.jpg', width: 1200, height: 630 }] },
};

const CARDS = [
  {
    href: '/energie/groupes-electrogenes',
    title: 'Groupes électrogènes Perkins',
    text: 'Représentant exclusif au Togo. Gamme par puissance, calculateur, vente à crédit, assurance incluse.',
  },
  {
    href: '/energie/renouvelables',
    title: 'Énergies renouvelables',
    text: 'Solutions d’énergies renouvelables hospitalières et rurales.',
  },
];

export default function EnergiePage() {
  return (
    <>
      <PageHero
        eyebrow="Pôle Énergie"
        title={
          <>
            L’énergie qui ne <span className="text-gold-gradient">s’arrête</span> jamais.
          </>
        }
        intro="Groupes électrogènes Perkins et énergies renouvelables, pour les maisons, les entreprises, les hôpitaux et les sites ruraux."
      >
        <ButtonLink href="/energie/groupes-electrogenes" variant="gold">
          Voir la gamme Perkins
        </ButtonLink>
        <CallButton phone={phones.perkins} variant="outline-paper">
          Commandes Perkins · {phones.perkins.display}
        </CallButton>
      </PageHero>
      <Section>
        <Eyebrow className="text-gold-ink">Nos solutions</Eyebrow>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {CARDS.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group rounded-3xl border border-ink/10 bg-white p-8 transition-shadow hover:shadow-xl md:p-10"
            >
              <h2 className="h-card">{c.title}</h2>
              <p className="mt-3 text-ink/75">{c.text}</p>
              <span className="mt-6 inline-block font-semibold">
                <span className="link-underline">Découvrir</span> →
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <WhatsAppButton subject="un groupe électrogène Perkins" />
        </div>
      </Section>
      <Section className="border-t border-ink/10">
        <ImageFeature
          image="installation-controle-3x2"
          eyebrow="Sécurité et savoir-faire"
          title="Installé et contrôlé par nos techniciens."
        >
          <p>
            Nos équipes posent, raccordent et contrôlent chaque groupe avant sa mise en service.
          </p>
          <Link href="/realisations" className="link-underline mt-4 inline-block font-semibold">
            Voir nos réalisations →
          </Link>
        </ImageFeature>
      </Section>
    </>
  );
}
