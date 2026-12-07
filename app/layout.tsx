import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { WhatsAppFab } from '@/components/ui/WhatsAppFab';
import { SmoothScroll } from '@/components/scroll/SmoothScroll';
import { JsonLd } from '@/lib/jsonld';
import { localBusinessLd, organizationLd } from '@/lib/seo';
import { siteUrl } from '@/content/company';

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-archivo',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'First Motors — Lomé, Togo', template: '%s · First Motors' },
  description:
    'First Motors, Lomé : groupes électrogènes Perkins (représentant exclusif), énergies renouvelables, équipements médicaux, véhicules, engins BTP et matériel agricole.',
  keywords: [
    'groupe électrogène Lomé',
    'groupe électrogène Perkins Togo',
    'représentant Perkins Togo',
    'énergie solaire hôpital Togo',
    'équipement médical Lomé',
    'réactifs de laboratoire Togo',
    'location voiture Lomé',
    'véhicule d’occasion Lomé',
    'matériel agricole Togo',
    'engins BTP Togo',
    'représentation commerciale Togo',
    'vente à crédit groupe électrogène',
  ],
  openGraph: {
    type: 'website',
    locale: 'fr_TG',
    siteName: 'First Motors',
    images: [
      {
        url: '/images/og/accueil.jpg',
        width: 1200,
        height: 630,
        alt: 'First Motors — groupes électrogènes Perkins à Lomé',
      },
    ],
  },
};

export const viewport: Viewport = { themeColor: '#FFFFFF' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${archivo.variable}`}>
      <body className="font-sans">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-luxe"
        >
          Aller au contenu
        </a>
        <JsonLd data={organizationLd} />
        <JsonLd data={localBusinessLd} />
        <SmoothScroll />
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <WhatsAppFab />
        <Analytics />
      </body>
    </html>
  );
}
