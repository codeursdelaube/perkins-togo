import type { Metadata } from 'next';
import { PageHero, Section } from '@/components/ui/PageHero';
import { ButtonLink } from '@/components/ui/Button';
import { CallButton } from '@/components/ui/ContactLinks';
import { Eyebrow } from '@/components/ui/Reveal';
import { ProcessSteps } from '@/components/sections/Trades';
import { ImageFeature } from '@/components/ui/ImageFeature';
import { tradeIcons, ICON_PROPS } from '@/components/ui/icons';
import { QuoteForm } from '@/components/ui/QuoteForm';
import { services, savServices } from '@/content/services';
import { features, phones } from '@/content/company';

export const metadata: Metadata = {
  title: 'Représentation commerciale et services — Togo',
  description:
    'Représentation commerciale de marques étrangères au Togo, négoce, achat, installation, import-export et conseil.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  const [rep, ...rest] = services;
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Votre marque, <span className="text-gold-gradient">représentée</span> au Togo.
          </>
        }
        intro={rep!.text}
      >
        <ButtonLink href="#devis" variant="gold">
          Contacter la direction
        </ButtonLink>
        <CallButton phone={phones.main} variant="outline-paper" />
      </PageHero>
      <Section>
        <Eyebrow className="text-gold-ink">Nos métiers</Eyebrow>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[rep!, ...rest].map((s) => {
            const Icon = tradeIcons[s.title];
            return (
              <article key={s.title} className="rounded-3xl border border-ink/10 bg-white p-7">
                {Icon && <Icon {...ICON_PROPS} className="mb-5 size-8 text-gold-dark" />}
                <h2 className="h-card">{s.title}</h2>
                <p className="mt-3 text-ink/75">{s.text}</p>
              </article>
            );
          })}
        </div>
        {/* TODO(contenu) : marques étrangères déjà représentées */}
        <h2 className="mt-16 text-sm font-semibold uppercase tracking-[0.2em] text-ink/60">
          Notre processus
        </h2>
        <div className="mt-5">
          <ProcessSteps />
        </div>
        <div className="mt-16">
          <ImageFeature
            image="installation-raccordement-3x2"
            eyebrow="Étape « Installation »"
            title="Raccordé par nos techniciens."
          >
            <p>Pose sur dalle, raccordement électrique et contrôle avant la mise en service.</p>
          </ImageFeature>
        </div>
      </Section>
      <Section dark id="import-export">
        <ImageFeature
          image="livraison-4x5"
          eyebrow="Import-Export · Livraison"
          title="Nous importons et livrons."
          portrait
          dark
        >
          <p>
            Import-export de matériel et livraison : ici, le déchargement de groupes électrogènes au
            camion-grue.
          </p>
        </ImageFeature>
      </Section>
      {features.sav && (
        <Section dark>
          <h2 className="h-section">Après-vente</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {savServices.map((s) => (
              <li key={s} className="rounded-2xl border border-gold/40 p-6 text-xl font-bold">
                {s}
              </li>
            ))}
          </ul>
        </Section>
      )}
      <Section id="devis" className="border-t border-ink/10">
        <h2 className="h-section">Parlons de votre projet</h2>
        <div className="mt-10 max-w-3xl">
          <QuoteForm defaultPole="representation" />
        </div>
      </Section>
    </>
  );
}
