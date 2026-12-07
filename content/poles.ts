import type { Pole } from './types';

const consult =
  'Le détail de cette offre arrive bientôt. Contactez-nous pour connaître les références disponibles.';

export const poles: Pole[] = [
  {
    slug: 'energie',
    title: 'Énergie',
    tagline: 'Groupes électrogènes Perkins et énergies renouvelables.',
    activities: [
      'Groupes électrogènes Perkins (représentant exclusif)',
      'Solutions d’énergies renouvelables hospitalières et rurales',
    ],
    subActivities: [
      {
        title: 'Groupes électrogènes Perkins',
        text: 'Représentant exclusif des groupes électrogènes Perkins au Togo. Conseil, vente à crédit, installation.',
        detailed: true,
      },
      {
        title: 'Énergies renouvelables hospitalières',
        image: 'renouvelables-hospitalier',
        text: 'Solutions d’énergie pour les établissements de santé.',
        detailed: false,
      },
      {
        title: 'Énergies renouvelables rurales',
        image: 'renouvelables-rural',
        text: 'Solutions d’énergie pour les sites hors réseau.',
        detailed: false,
      },
    ],
    audiences: [
      { title: 'Particuliers', need: 'Ne plus subir les coupures.' },
      { title: 'Commerces, PME, hôtels', need: 'Continuité d’activité.' },
      { title: 'Industrie et chantiers', need: 'Puissance et robustesse.' },
      { title: 'Cliniques et hôpitaux', need: 'Énergie de secours fiable.' },
    ],
    image: 'pole-energie',
    banner: 'bandeau-energie',
    href: '/energie',
  },
  {
    slug: 'sante',
    title: 'Santé',
    tagline: 'Équipements médicaux, réactifs, entretien hospitalier.',
    activities: [
      'Équipements médicaux',
      'Réactifs de laboratoire',
      'Entretien en milieu hospitalier',
    ],
    subActivities: [
      { title: 'Équipements médicaux', image: 'sante-equipements', text: consult, detailed: false },
      { title: 'Réactifs de laboratoire', image: 'sante-reactifs', text: consult, detailed: false },
      {
        title: 'Entretien en milieu hospitalier',
        image: 'sante-entretien',
        text: consult,
        detailed: false,
      },
    ],
    audiences: [
      { title: 'Cliniques et hôpitaux', need: 'Équipements fiables et entretien.' },
      { title: 'Laboratoires', need: 'Réactifs et consommables.' },
      { title: 'ONG et administrations', need: 'Achats groupés, appels d’offres.' },
    ],
    image: 'pole-sante',
    banner: 'bandeau-sante',
    href: '/sante',
  },
  {
    slug: 'mobilite',
    title: 'Mobilité',
    tagline: 'Véhicules neufs et d’occasion, toutes marques : vente et location.',
    activities: ['Vente de véhicules neufs et d’occasion toutes marques', 'Location de véhicules'],
    subActivities: [
      {
        title: 'Véhicules neufs',
        image: 'mobilite-neuf',
        text: 'Vente de véhicules neufs, toutes marques.',
        detailed: false,
      },
      {
        title: 'Véhicules d’occasion',
        image: 'mobilite-occasion',
        text: 'Vente de véhicules d’occasion, toutes marques.',
        detailed: false,
      },
      {
        title: 'Location',
        image: 'mobilite-location',
        text: 'Location de véhicules.',
        detailed: false,
      },
    ],
    audiences: [
      { title: 'Particuliers', need: 'Acheter ou louer un véhicule.' },
      { title: 'Entreprises', need: 'Véhicules de service, location.' },
    ],
    image: 'pole-mobilite',
    banner: 'bandeau-mobilite',
    href: '/mobilite',
  },
  {
    slug: 'btp-agro',
    title: 'BTP & Agro',
    tagline: 'Engins BTP, matériel agricole, agroalimentaire.',
    activities: ['Engins BTP', 'Matériel agricole', 'Agroalimentaire'],
    subActivities: [
      { title: 'Engins BTP', image: 'btp-engins', text: consult, detailed: false },
      { title: 'Matériel agricole', image: 'btp-agricole', text: consult, detailed: false },
      { title: 'Agroalimentaire', image: 'btp-agroalimentaire', text: consult, detailed: false },
    ],
    audiences: [
      { title: 'BTP et chantiers', need: 'Engins et énergie sur site.' },
      { title: 'Exploitations agricoles', need: 'Matériel et énergie hors réseau.' },
      { title: 'Agro-industrie', need: 'Équipements et approvisionnement.' },
    ],
    image: 'pole-btp-agro',
    banner: 'bandeau-btp-agro',
    href: '/btp-agro',
  },
];

export const getPole = (slug: Pole['slug']) => poles.find((p) => p.slug === slug)!;
