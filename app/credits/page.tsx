import type { Metadata } from 'next';
import { PageHero, Section } from '@/components/ui/PageHero';
import { imageJobs } from '@/content/images.config';

export const metadata: Metadata = {
  title: 'Crédits photos',
  alternates: { canonical: '/credits' },
};

const SOURCE_LABEL: Record<string, string> = {
  client: 'First Motors',
  render: 'Rendu 3D interne',
  unsplash: 'Unsplash',
  pexels: 'Pexels',
  pixabay: 'Pixabay',
};

export default function CreditsPage() {
  // une ligne par fichier source
  const rows = [...new Map(imageJobs.map((j) => [j.input, j])).values()];
  return (
    <>
      <PageHero eyebrow="Informations" title="Crédits photos" />
      <Section>
        <table className="w-full max-w-4xl text-left text-sm">
          <thead>
            <tr className="border-b border-ink/15 text-ink/60">
              <th scope="col" className="py-3 pr-4 font-medium">
                Image
              </th>
              <th scope="col" className="py-3 pr-4 font-medium">
                Auteur / source
              </th>
              <th scope="col" className="py-3 font-medium">
                Licence
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((j) => (
              <tr key={j.input} className="border-b border-ink/10 align-top">
                <td className="py-3 pr-4">{j.alt}</td>
                <td className="py-3 pr-4">
                  {j.author && j.sourceUrl ? (
                    <a
                      className="link-underline"
                      href={j.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {j.author} ({SOURCE_LABEL[j.source]})
                    </a>
                  ) : (
                    SOURCE_LABEL[j.source]
                  )}
                </td>
                <td className="py-3">{j.license}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-8 text-sm text-ink/60">Icônes : Lucide (licence ISC).</p>
      </Section>
    </>
  );
}
