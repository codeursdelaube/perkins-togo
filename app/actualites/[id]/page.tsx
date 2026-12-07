import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { promos } from '@/content/promos';
import { phones, company } from '@/content/company';
import { formatRange } from '@/lib/dates';
import { Section } from '@/components/ui/PageHero';
import { CallButton, PhoneLink, WhatsAppButton } from '@/components/ui/ContactLinks';
import { Eyebrow } from '@/components/ui/Reveal';
import { PosterLightbox } from './PosterLightbox';
import { PromoStatus } from './PromoStatus';

type Params = { params: Promise<{ id: string }> };
const detailed = promos.filter((p) => p.detail);

export const dynamicParams = false;
export const generateStaticParams = () => detailed.map((p) => ({ id: p.id }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const p = detailed.find((x) => x.id === id);
  if (!p) return {};
  return {
    title: p.title,
    description: `${p.text} ${formatRange(p.start, p.end)}.`,
    alternates: { canonical: `/actualites/${p.id}` },
    openGraph: {
      images: [{ url: `/images/og/${p.id}.jpg`, width: 1200, height: 630, alt: p.title }],
    },
  };
}

export default async function PromoDetailPage({ params }: Params) {
  const { id } = await params;
  const p = detailed.find((x) => x.id === id);
  if (!p) notFound();
  return (
    <>
      <section className="bg-luxe pb-16 pt-36 text-paper md:pt-44">
        <div className="container-site">
          <nav aria-label="Fil d’Ariane" className="text-sm text-paper/60">
            <Link href="/actualites" className="link-underline">
              Actualités
            </Link>{' '}
            / {p.title}
          </nav>
          <div className="mt-8 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              {p.images?.poster && <PosterLightbox id={p.images.poster} />}
            </div>
            <div className="lg:col-span-7">
              <Eyebrow className="text-gold">{p.brand ? `Offre ${p.brand}` : 'Offre'}</Eyebrow>
              <h1 className="h-section mt-5">{p.title}</h1>
              <div className="mt-5">
                <PromoStatus start={p.start} end={p.end} />
              </div>
              <p className="mt-6 text-lg text-paper/85">{p.text}</p>
              <p className="mt-4 font-semibold">Période : {formatRange(p.start, p.end)}</p>
              {p.tiers && (
                <table className="mt-8 w-full max-w-md text-left">
                  <caption className="sr-only">Remises par puissance</caption>
                  <thead>
                    <tr className="border-b border-paper/20 text-sm text-paper/60">
                      <th scope="col" className="py-2 font-medium">
                        Puissance
                      </th>
                      <th scope="col" className="py-2 font-medium">
                        Remise
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {p.tiers.map((t) => (
                      <tr key={t.range} className="border-b border-paper/10">
                        <td className="py-3 text-lg font-semibold">{t.range}</td>
                        <td className="py-3 text-2xl font-extrabold text-gold-gradient">
                          {t.discount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              <p className="mt-8 text-paper/80">
                Showroom : {company.address.street}, {company.address.city}
                <br />
                Téléphones : <PhoneLink phone={phones.perkins} /> ·{' '}
                <PhoneLink phone={phones.main} />
              </p>
              {/* Pas de QR code : sa destination est inconnue. Un vrai bouton à la place. */}
              <div className="mt-8 flex flex-wrap gap-3">
                <WhatsAppButton subject="un groupe électrogène Perkins" variant="outline-paper" />
                <CallButton phone={phones.perkins} variant="gold">
                  Commandes · {phones.perkins.display}
                </CallButton>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Section>
        <Link href="/actualites" className="link-underline font-semibold">
          ← Toutes les actualités
        </Link>
      </Section>
    </>
  );
}
