import type { Phone } from './types';

export const phones = {
  main: { display: '+228 71 00 65 77', e164: '22871006577', role: 'Numéro principal' },
  switchboard: { display: '+228 92 42 71 73', e164: '22892427173', role: 'Standard' },
  perkins: { display: '+228 92 17 11 95', e164: '22892171195', role: 'Commandes Perkins' },
} satisfies Record<string, Phone>;

export const company = {
  name: 'First Motors',
  shortName: 'First Motors',
  /** Signature du logo. */
  slogan: 'The best of your car',
  /** Bio officielle TikTok @general_first_group, reprise presque mot pour mot. */
  tagline:
    'Fournisseur de référence en engins BTP, véhicules, représentant exclusif des groupes électrogènes Perkins, équipements médicaux…',
  /** Fiche « Coordonnées » (annuaire), texte d'origine. */
  description:
    'Spécialiste en vente d’équipements médicaux, réactifs de laboratoire, solutions d’énergies renouvelables hospitalières et rurales, entretien en milieu hospitalier, matériel agricole, agroalimentaire, représentation commerciale, location et vente de véhicules neufs et d’occasion toutes marques.',
  phones,
  /** TODO(contenu) : confirmer que le WhatsApp est bien le numéro principal. */
  whatsapp: phones.main,
  /** Email imprimé sur l'affiche officielle First Motors (pré-commande 2026). TODO(contenu) : confirmer. */
  email: 'firstmotors260@gmail.com' as string | null,
  address: {
    street: '284 Rue Awoudji, Agbalépédogan',
    po: '22 BP 191',
    city: 'Lomé',
    country: 'Togo',
    countryCode: 'TG',
    /** TODO(contenu) : coordonnées GPS exactes. Recherche par adresse en attendant. */
    mapQuery: '284 Rue Awoudji, Agbalépédogan, Lomé, Togo',
  },
  /** TODO(contenu) : horaires d'ouverture. */
  hours: null as string | null,
  social: {
    tiktok: 'https://www.tiktok.com/@general_first_group',
    tiktokCommercial: 'https://www.tiktok.com/@first.pharma',
    // TODO(contenu) : Facebook, Instagram, LinkedIn
  },
  partners: [
    { name: 'Perkins', role: 'Groupes électrogènes — représentant exclusif' },
    { name: 'Orabank', role: 'Partenaire bancaire (vente à crédit)' },
    { name: 'GTA Assurances', role: 'Assurance bris de machine' }, // TODO(contenu) : orthographe exacte
    { name: 'First Motors', role: 'Marque liée' }, // TODO(contenu) : lien exact avec le groupe
  ],
  trades: [
    'Représentation commerciale',
    'Négoce',
    'Achat',
    'Installation',
    'Import-Export',
    'Conseil',
  ],
  process: ['Conseil', 'Devis', 'Financement', 'Livraison', 'Installation', 'Entretien'],
  /** Ne passer à true qu'avec l'autorisation écrite de Perkins. */
  perkinsLogoAuthorized: false,
  legal: {
    // TODO(contenu) : raison sociale, RCCM, NIF
    companyName: null as string | null,
    rccm: null as string | null,
    nif: null as string | null,
    host: 'Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis',
  },
};

export const features = {
  /** SAV, maintenance, pièces détachées : probables mais non confirmés. */
  sav: false,
};

// TODO(contenu) : nom de domaine définitif
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.firstmotors.tg';
