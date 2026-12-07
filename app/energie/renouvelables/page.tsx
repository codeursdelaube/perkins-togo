import type { Metadata } from 'next';
import { PoleTemplate } from '@/components/ui/PoleTemplate';

export const metadata: Metadata = {
  title: 'Énergies renouvelables hospitalières et rurales — Togo',
  description:
    'Solutions d’énergies renouvelables hospitalières et rurales au Togo, par First Motors.',
  alternates: { canonical: '/energie/renouvelables' },
};

// TODO(contenu) : types de solutions (solaire, kits hospitaliers, kits ruraux…)
export default function RenouvelablesPage() {
  return (
    <PoleTemplate
      eyebrow="Pôle Énergie"
      quotePole="renouvelables"
      pole={{
        title: 'Énergies renouvelables',
        banner: 'bandeau-renouvelables',
        tagline: 'Solutions d’énergies renouvelables hospitalières et rurales.',
        subActivities: [
          {
            title: 'Solutions hospitalières',
            image: 'renouvelables-hospitalier',
            text: 'Énergie pour les hôpitaux, cliniques et centres de santé.',
            detailed: false,
          },
          {
            title: 'Solutions rurales',
            image: 'renouvelables-rural',
            text: 'Énergie pour les sites hors réseau.',
            detailed: false,
          },
        ],
        audiences: [
          { title: 'Hôpitaux et cliniques', need: 'Énergie de secours et solaire.' },
          { title: 'Exploitations agricoles', need: 'Énergie hors réseau.' },
          { title: 'Collectivités et ONG', need: 'Électrification rurale.' },
          { title: 'Entreprises', need: 'Réduire la facture d’énergie.' },
        ],
      }}
    />
  );
}
