import type { Metadata } from 'next';
import { PageHero, Section } from '@/components/ui/PageHero';
import { QuoteForm } from '@/components/ui/QuoteForm';
import { CallButton, PhoneLink, WhatsAppButton } from '@/components/ui/ContactLinks';
import { company, phones } from '@/content/company';
import { SiteImage } from '@/components/ui/SiteImage';

export const metadata: Metadata = {
  title: 'Contact et devis — Lomé',
  description:
    'Contactez First Motors : 284 Rue Awoudji, Agbalépédogan, 22 BP 191, Lomé. +228 71 00 65 77.',
  alternates: { canonical: '/contact' },
  openGraph: {
    images: [
      {
        url: '/images/og/contact.jpg',
        width: 1200,
        height: 630,
        alt: 'Façade du showroom First Motors à Lomé',
      },
    ],
  },
};

export default function ContactPage() {
  const map = `https://www.google.com/maps?q=${encodeURIComponent(company.address.mapQuery)}&output=embed`;
  return (
    <>
      <PageHero eyebrow="Contact" title="Parlons de votre projet.">
        <CallButton phone={phones.main} variant="gold" />
        <WhatsAppButton variant="outline-paper" />
      </PageHero>
      <Section id="devis">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="h-section">Demande de devis</h2>
            <div className="mt-10">
              <QuoteForm />
            </div>
          </div>
          <aside className="space-y-8 lg:col-span-5">
            <figure>
              <div className="overflow-hidden rounded-2xl">
                <SiteImage
                  id="facade-showroom-3x2"
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-2 text-sm font-semibold">
                Venez nous voir au showroom
              </figcaption>
            </figure>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-ink/60">
                Adresse
              </h2>
              <address className="mt-3 text-lg not-italic">
                {company.address.street}
                <br />
                {company.address.po}, {company.address.city} — {company.address.country}
              </address>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-ink/60">
                Téléphones
              </h2>
              <ul className="mt-3 space-y-2 text-lg">
                {[phones.main, phones.switchboard, phones.perkins].map((p) => (
                  <li key={p.e164}>
                    <span className="text-ink/60">{p.role} : </span>
                    <PhoneLink phone={p} className="font-semibold" />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-ink/60">
                Horaires
              </h2>
              {/* TODO(contenu) : horaires d'ouverture */}
              <p className="mt-3 text-lg">
                {company.hours ?? 'Appelez-nous pour connaître nos horaires.'}
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-ink/10">
              <iframe
                title="Plan d’accès : 284 Rue Awoudji, Agbalépédogan, Lomé"
                src={map}
                className="aspect-[4/3] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
