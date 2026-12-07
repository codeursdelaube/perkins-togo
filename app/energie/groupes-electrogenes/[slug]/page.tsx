import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { products, getProduct } from '@/content/products';
import { phones } from '@/content/company';
import { Section } from '@/components/ui/PageHero';
import { ButtonLink } from '@/components/ui/Button';
import { CallButton, WhatsAppButton } from '@/components/ui/ContactLinks';
import { QuoteForm } from '@/components/ui/QuoteForm';
import { ProductViewerLazy } from '@/components/three/ProductViewerLazy';
import { SiteImage } from '@/components/ui/SiteImage';
import { JsonLd } from '@/lib/jsonld';
import { productLd } from '@/lib/seo';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: `${p.name} — Lomé`,
    description: `${p.name} chez First Motors, représentant exclusif Perkins au Togo. Devis, vente à crédit, assurance incluse.`,
    alternates: { canonical: `/energie/groupes-electrogenes/${p.slug}` },
  };
}

export default async function ProductPage({ params }: Params) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const subject = `un groupe électrogène Perkins ${p.kva} kVA`;
  return (
    <>
      <JsonLd data={productLd(p)} />
      <section className="bg-luxe pb-16 pt-32 text-paper md:pt-40">
        <div className="container-site">
          <nav aria-label="Fil d’Ariane" className="text-sm text-paper/60">
            <Link href="/energie" className="link-underline">
              Énergie
            </Link>{' '}
            /{' '}
            <Link href="/energie/groupes-electrogenes" className="link-underline">
              Groupes électrogènes
            </Link>{' '}
            / {p.kva} kVA
          </nav>
          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {p.photo ? (
                <figure>
                  <div className="overflow-hidden rounded-3xl">
                    <SiteImage
                      id={p.photo}
                      priority
                      sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                  <figcaption className="mt-2 text-sm text-paper/60">
                    Photo réelle · groupe livré et posé par nos équipes
                  </figcaption>
                </figure>
              ) : (
                <ProductViewerLazy />
              )}
            </div>
            <div className="lg:col-span-5">
              <h1 className="h-section">{p.name}</h1>
              <p className="mt-4 text-6xl font-extrabold tabular-nums text-gold-gradient">
                {p.kva} kVA
              </p>
              <p className="mt-3 text-paper/75">
                {p.price ?? 'Prix sur devis'} · Vente à crédit possible · Assurance bris de machine
                incluse
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="#devis" variant="gold">
                  Devis pour ce modèle
                </ButtonLink>
                <WhatsAppButton subject={subject} variant="outline-paper" />
              </div>
              <p className="mt-4 text-sm text-paper/70">
                Commandes Perkins :{' '}
                <CallButton
                  phone={phones.perkins}
                  variant="outline-paper"
                  className="ml-1 !min-h-9 !px-3 !py-1 text-xs"
                />
              </p>
            </div>
          </div>
        </div>
      </section>

      {p.photo && (
        <Section dark>
          <h2 className="h-card">Explorer en 3D</h2>
          <p className="mt-2 text-paper/70">
            Ouvrez, démontez et démarrez le groupe (modèle illustratif).
          </p>
          <div className="mt-8">
            <ProductViewerLazy />
          </div>
        </Section>
      )}

      <Section>
        <h2 className="h-card">Caractéristiques</h2>
        <dl className="mt-6 max-w-2xl divide-y divide-ink/10 border-y border-ink/10">
          {p.specs.map((s) => (
            <div key={s.label} className="flex justify-between gap-4 py-3">
              <dt className="text-ink/70">{s.label}</dt>
              <dd className="font-semibold">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-ink/60">Fiche technique complète sur demande.</p>
        {p.pdf && (
          <ButtonLink href={p.pdf} variant="outline-ink" className="mt-6">
            Télécharger la fiche technique (PDF)
          </ButtonLink>
        )}
      </Section>

      <Section id="devis" className="border-t border-ink/10">
        <h2 className="h-section">Devis pour ce modèle</h2>
        <div className="mt-10 max-w-3xl">
          <QuoteForm defaultPole="energie" defaultProduct={`${p.kva} kVA`} />
        </div>
      </Section>
    </>
  );
}
