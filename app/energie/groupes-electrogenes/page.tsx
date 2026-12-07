import type { Metadata } from 'next';
import { PageHero, Section } from '@/components/ui/PageHero';
import { ButtonLink } from '@/components/ui/Button';
import { CallButton, WhatsAppButton } from '@/components/ui/ContactLinks';
import { PowerCalculator } from '@/components/ui/PowerCalculator';
import { Faq } from '@/components/ui/Faq';
import { Eyebrow } from '@/components/ui/Reveal';
import { ImageFeature } from '@/components/ui/ImageFeature';
import { SiteImage } from '@/components/ui/SiteImage';
import Link from 'next/link';
import { announcedRange } from '@/content/products';
import { QuoteForm } from '@/components/ui/QuoteForm';
import { GammeFilter } from './GammeFilter';
import { products } from '@/content/products';
import { faq } from '@/content/faq';
import { phones } from '@/content/company';

export const metadata: Metadata = {
  title: 'Groupes électrogènes Perkins à Lomé — vente à crédit',
  description:
    'Groupes électrogènes Perkins au Togo : représentant exclusif. Choisissez votre puissance, simulez votre besoin, vente à crédit avec Orabank, assurance bris de machine incluse.',
  alternates: { canonical: '/energie/groupes-electrogenes' },
};

export default function GroupesPage() {
  return (
    <>
      <PageHero
        eyebrow="Pôle Énergie · Perkins"
        title={
          <>
            Groupes électrogènes <span className="text-gold-gradient">Perkins</span>
          </>
        }
        intro={
          <>
            Représentant exclusif des groupes électrogènes Perkins au Togo. Conseil, vente à crédit,
            installation.
          </>
        }
      >
        <ButtonLink href="#calculateur" variant="gold">
          Calculer ma puissance
        </ButtonLink>
        <CallButton phone={phones.perkins} variant="outline-paper">
          Commandes · {phones.perkins.display}
        </CallButton>
      </PageHero>

      <Section>
        <Eyebrow className="text-gold-ink">La gamme</Eyebrow>
        <h2 className="h-section mt-5">Choisissez votre puissance.</h2>
        <p className="mt-4 max-w-2xl text-lg text-ink/75">
          Gamme Perkins de {announcedRange.min} à {announcedRange.max} kVA. Les modèles ci-dessous
          ont leur fiche en ligne ; les autres puissances sont disponibles sur demande.
        </p>
        <div className="mt-10">
          <GammeFilter products={products} />
        </div>
        <Link
          href={announcedRange.source}
          className="group mt-12 flex items-center gap-5 rounded-2xl border border-ink/10 bg-white p-4 pr-6 transition-shadow hover:shadow-lg sm:max-w-xl"
        >
          <div className="w-20 shrink-0 overflow-hidden rounded-lg">
            <SiteImage
              id="promo-precommande-affiche"
              sizes="80px"
              alt=""
              className="h-auto w-full"
            />
          </div>
          <div>
            <p className="font-bold">Voir nos dernières offres</p>
            <p className="text-sm text-ink/70">
              Offre spéciale pré-commande été 2026 · 15 à 1000 kVA
            </p>
          </div>
          <span aria-hidden className="ml-auto transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
      </Section>

      <Section className="border-t border-ink/10">
        <ImageFeature
          image="installation-raccordement-3x2"
          eyebrow="Installation"
          title="Installation par nos équipes."
          reverse
        >
          <p>
            Livraison, pose sur dalle, raccordement et contrôle : nos techniciens s’occupent de
            tout.
          </p>
        </ImageFeature>
      </Section>

      <Section id="calculateur" className="border-t border-ink/10">
        <PowerCalculator />
      </Section>

      <Section dark>
        <Eyebrow className="text-gold">Achat serein</Eyebrow>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ['Vente à crédit', 'Avec notre partenaire bancaire Orabank. Conditions sur demande.'],
            ['Assurance bris de machine incluse', 'Assurée par GTA Assurances.'],
            ['Installation', 'Nous installons votre groupe. Conditions précisées dans le devis.'],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-gold/40 p-6">
              <p className="text-xl font-bold">{t}</p>
              <p className="mt-2 text-paper/75">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="h-section">Questions fréquentes</h2>
        <div className="mt-10">
          <Faq items={faq} />
        </div>
      </Section>

      <Section id="devis" className="border-t border-ink/10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="h-section">Devis groupe électrogène</h2>
            <div className="mt-6 flex flex-col items-start gap-3">
              <CallButton phone={phones.perkins} variant="ink">
                Commandes Perkins · {phones.perkins.display}
              </CallButton>
              <WhatsAppButton />
            </div>
          </div>
          <div className="lg:col-span-8">
            <QuoteForm defaultPole="energie" />
          </div>
        </div>
      </Section>
    </>
  );
}
