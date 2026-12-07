import type { Product } from './types';

/**
 * Seuls les modèles vus sur les visuels officiels sont listés.
 * TODO(contenu) : gamme Perkins complète, fiches techniques, prix ou « sur devis », stock.
 */
export const products: Product[] = [
  {
    slug: 'perkins-20-kva',
    name: 'Groupe électrogène Perkins 20 kVA',
    kva: 20,
    usages: ['villa', 'commerce'],
    specs: [
      { label: 'Puissance', value: '20 kVA' },
      { label: 'Modèle (plaque)', value: 'SP-20' },
      { label: 'Capot', value: 'Insonorisé (soundproof)' },
      // TODO(contenu) : caractéristiques complètes
    ],
    pdf: null,
    price: null,
    confirmed: true,
    photo: 'sp20-pose-4x3',
  },
  {
    slug: 'perkins-30-kva',
    name: 'Groupe électrogène Perkins 30 kVA',
    kva: 30,
    usages: ['villa', 'commerce'],
    specs: [
      { label: 'Puissance', value: '30 kVA' },
      // TODO(contenu) : tension, fréquence, consommation, dimensions, niveau sonore
    ],
    pdf: null,
    price: null,
    confirmed: true,
  },
  {
    slug: 'perkins-250-kva',
    name: 'Groupe électrogène Perkins 250 kVA',
    kva: 250,
    usages: ['industrie', 'sante'],
    specs: [
      { label: 'Puissance', value: '250 kVA' },
      { label: 'Origine (plaque)', value: 'Made in England' },
      // TODO(contenu) : caractéristiques complètes
    ],
    pdf: null,
    price: null,
    confirmed: true,
  },
];

export const kvaRange = products.map((p) => p.kva).sort((a, b) => a - b);

/** Gamme annoncée sur l'affiche officielle de pré-commande 2026 (15 → 1000 kVA). */
export const announcedRange = { min: 15, max: 1000, source: '/actualites/precommande-ete-2026' };
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
