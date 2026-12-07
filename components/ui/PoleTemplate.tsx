import type { Pole } from '@/content/types';
import type { QuoteInput } from '@/lib/quote';
import { PageHero, Section } from './PageHero';
import { ButtonLink } from './Button';
import { CallButton, WhatsAppButton } from './ContactLinks';
import { QuoteForm } from './QuoteForm';
import { ProcessSteps } from '@/components/sections/Trades';
import { phones } from '@/content/company';
import { Eyebrow } from './Reveal';
import { SiteImage } from './SiteImage';
import { getImage } from '@/content/images';

/** Gabarit commun Santé / Mobilité / BTP & Agro (et renouvelables). */
export function PoleTemplate({
  pole,
  quotePole,
  eyebrow = 'Pôle',
  extra,
}: {
  pole: Pick<Pole, 'title' | 'tagline' | 'subActivities' | 'audiences'> & { banner?: string };
  quotePole: QuoteInput['pole'];
  eyebrow?: string;
  extra?: React.ReactNode;
}) {
  return (
    <>
      <PageHero
        eyebrow={`${eyebrow} · First Motors`}
        title={pole.title}
        intro={pole.tagline}
        image={pole.banner && getImage(pole.banner) ? pole.banner : undefined}
      >
        <ButtonLink href="#devis" variant="gold">
          Demander un devis
        </ButtonLink>
        <WhatsAppButton variant="outline-paper" />
      </PageHero>

      <Section>
        <Eyebrow className="text-gold-ink">Nos activités</Eyebrow>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {pole.subActivities.map((s) => (
            <article
              key={s.title}
              className="flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white"
            >
              {s.image && getImage(s.image) && (
                <div className="relative aspect-[4/3]">
                  <SiteImage
                    id={s.image}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover saturate-[.85]"
                  />
                  <span className="absolute bottom-2 left-2 rounded-full bg-white/85 px-2 py-0.5 text-[11px] text-ink/70">
                    Photo d’illustration
                  </span>
                </div>
              )}
              <div className="flex flex-1 flex-col p-7">
                {/* TODO(contenu) : références et photos réelles pour cette activité */}
                <h2 className="h-card">{s.title}</h2>
                <p className="mt-3 flex-1 text-ink/75">{s.text}</p>
                {!s.detailed && (
                  <ButtonLink href="#devis" variant="outline-ink" className="mt-6 self-start">
                    Nous consulter
                  </ButtonLink>
                )}
              </div>
            </article>
          ))}
        </div>
        {/* Emplacement réservé : modèle 3D du pôle (V2) */}
      </Section>

      {extra}

      <Section className="border-t border-ink/10">
        <Eyebrow className="text-gold-ink">Pour qui</Eyebrow>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pole.audiences.map((a) => (
            <li key={a.title} className="border-t-2 border-gold pt-4">
              <p className="text-lg font-bold">{a.title}</p>
              <p className="mt-1 text-ink/75">{a.need}</p>
            </li>
          ))}
        </ul>
        <h2 className="mt-16 text-sm font-semibold uppercase tracking-[0.2em] text-ink/60">
          Notre processus
        </h2>
        <div className="mt-5">
          <ProcessSteps />
        </div>
      </Section>

      <Section id="devis" className="border-t border-ink/10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="h-section">Demander un devis</h2>
            <p className="mt-4 text-ink/75">Réponse rapide par téléphone ou WhatsApp.</p>
            <div className="mt-6 flex flex-col items-start gap-3">
              <CallButton phone={phones.main} variant="ink" />
              <WhatsAppButton />
            </div>
          </div>
          <div className="lg:col-span-8">
            <QuoteForm defaultPole={quotePole} />
          </div>
        </div>
      </Section>
    </>
  );
}
