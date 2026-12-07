import type { Promo } from './types';
import { phones } from './company';

export const promos: Promo[] = [
  {
    id: 'precommande-ete-2026',
    title: 'Offre spéciale pré-commande — été 2026',
    text: 'Anticipez et assurez la continuité de l’énergie : pré-commandez votre groupe électrogène Perkins et passez au showroom pour vous faire enregistrer.',
    start: '2026-07-20T00:00:00Z',
    end: '2026-09-30T23:59:59Z',
    phone: phones.perkins,
    href: '/actualites/precommande-ete-2026',
    brand: 'First Motors',
    tiers: [
      { range: '15 à 100 kVA', discount: '–10 %' },
      { range: '150 à 1000 kVA', discount: '–5 %' },
    ],
    images: {
      poster: 'promo-precommande-affiche',
      banner: 'promo-precommande-banniere',
      card: 'promo-precommande-paysage',
    },
    detail: true,
  },
  {
    id: 'foire-lome-2026',
    title: '–21 % sur les groupes électrogènes',
    text: 'Pendant la Foire internationale de Lomé, sur le stand Perkins. Assurance bris de machine incluse.',
    start: '2026-11-27T00:00:00Z',
    end: '2026-12-13T23:59:59Z',
    phone: phones.perkins,
    href: '/energie/groupes-electrogenes',
  },
];
