import type { Metadata } from 'next';
import { PageHero, Section } from '@/components/ui/PageHero';
import { company } from '@/content/company';

export const metadata: Metadata = {
  title: 'Mentions légales',
  alternates: { canonical: '/mentions-legales' },
};

const todo = 'à compléter';

export default function MentionsPage() {
  return (
    <>
      <PageHero eyebrow="Informations" title="Mentions légales" />
      <Section>
        <dl className="max-w-2xl divide-y divide-ink/10 border-y border-ink/10">
          {[
            ['Raison sociale', company.legal.companyName ?? `${company.name} (${todo})`],
            [
              'Adresse',
              `${company.address.street}, ${company.address.po}, ${company.address.city} — ${company.address.country}`,
            ],
            ['RCCM', company.legal.rccm ?? todo],
            ['NIF', company.legal.nif ?? todo],
            ['Téléphone', company.phones.main.display],
            ['Hébergeur', company.legal.host],
          ].map(([k, v]) => (
            <div key={k} className="grid gap-1 py-4 sm:grid-cols-3">
              <dt className="text-ink/60">{k}</dt>
              <dd className="font-semibold sm:col-span-2">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
