/**
 * Registre déclaratif des images du site.
 * Lu par scripts/optimize-images.ts (génération) et par content/images.ts (affichage).
 * Aucun import d'exécution ici : le fichier est exécuté tel quel par Node (type stripping).
 */

export type ImageSource = 'client' | 'render' | 'unsplash' | 'pexels' | 'pixabay';
export type Budget = 'banner' | 'card' | 'thumb' | 'poster';

export interface ImageJob {
  id: string;
  /** Fichier source, relatif à la racine du projet (hors de public/). */
  input: string;
  /** Dossier de sortie dans public/images/. */
  dir: string;
  /** Nom de fichier final (kebab-case, sans extension). */
  name: string;
  /** Ratio de recadrage « l/h » ; null = format d'origine, sans recadrage (affiches). */
  ratio: string | null;
  /** Point focal : 'attention', 'centre', ou position fractionnaire. */
  focus?: 'attention' | 'centre' | { x: number; y: number };
  /** Largeurs demandées ; celles qui dépassent la source sont ignorées (jamais d'agrandissement). */
  widths: number[];
  budget: Budget;
  /** Image Open Graph JPG 1200×630 à générer en plus (chemin dans public/images/og/). */
  og?: string;
  alt: string;
  source: ImageSource;
  author?: string;
  sourceUrl?: string;
  license: string;
  usage: 'illustration' | 'preuve';
  pages: string[];
}

const CLIENT = 'assets-client/archive-first-motors';
const CLIENT_LICENSE = 'Client — usage autorisé';
const ALL = [640, 1024, 1600, 2400];

export const imageJobs: ImageJob[] = [
  // ——— Façade / showroom ———
  {
    id: 'facade-showroom-21x9',
    input: `${CLIENT}/facade-showroom-general-first-group-nuit.jpg`,
    dir: 'a-propos',
    name: 'facade-showroom-general-first-group-nuit',
    ratio: '21/9',
    focus: { x: 0.5, y: 0.35 },
    widths: ALL,
    budget: 'banner',
    og: 'og/contact.jpg',
    alt: 'Façade du showroom à Lomé, de nuit : enseignes General First Group et First Motors, groupes électrogènes Perkins exposés devant l’entrée',
    source: 'client',
    license: CLIENT_LICENSE,
    usage: 'preuve',
    pages: ['/a-propos', '/contact'],
  },
  {
    id: 'facade-showroom-3x2',
    input: `${CLIENT}/facade-showroom-general-first-group-nuit.jpg`,
    dir: 'contact',
    name: 'facade-showroom-general-first-group-nuit',
    ratio: '3/2',
    focus: { x: 0.42, y: 0.5 },
    widths: ALL,
    budget: 'card',
    alt: 'Façade du showroom à Lomé, de nuit : enseignes General First Group et First Motors, groupes électrogènes Perkins exposés devant l’entrée',
    source: 'client',
    license: CLIENT_LICENSE,
    usage: 'preuve',
    pages: ['/', '/contact'],
  },

  // ——— Installation 20 kVA ———
  {
    id: 'installation-raccordement-4x5',
    input: `${CLIENT}/installation-perkins-20kva-techniciens-raccordement.jpg`,
    dir: 'realisations',
    name: 'installation-perkins-20kva-techniciens-raccordement',
    ratio: '4/5',
    focus: { x: 0.42, y: 0.5 },
    widths: ALL,
    budget: 'card',
    alt: 'Deux techniciens raccordent un groupe électrogène Perkins de 20 kVA sur une dalle béton',
    source: 'client',
    license: CLIENT_LICENSE,
    usage: 'preuve',
    pages: ['/', '/realisations'],
  },
  {
    id: 'installation-raccordement-3x2',
    input: `${CLIENT}/installation-perkins-20kva-techniciens-raccordement.jpg`,
    dir: 'services',
    name: 'installation-perkins-20kva-techniciens-raccordement',
    ratio: '3/2',
    focus: 'centre',
    widths: ALL,
    budget: 'card',
    alt: 'Deux techniciens raccordent un groupe électrogène Perkins de 20 kVA sur une dalle béton',
    source: 'client',
    license: CLIENT_LICENSE,
    usage: 'preuve',
    pages: ['/services', '/energie/groupes-electrogenes', '/realisations'],
  },
  {
    id: 'installation-controle-4x5',
    input: `${CLIENT}/installation-perkins-20kva-techniciens-controle.jpg`,
    dir: 'realisations',
    name: 'installation-perkins-20kva-techniciens-controle',
    ratio: '4/5',
    focus: { x: 0.3, y: 0.5 },
    widths: ALL,
    budget: 'thumb',
    alt: 'Un technicien en gilet et casque contrôle l’installation d’un groupe Perkins de 20 kVA, pendant qu’un second technicien déroule les gaines',
    source: 'client',
    license: CLIENT_LICENSE,
    usage: 'preuve',
    pages: ['/'],
  },
  {
    id: 'installation-controle-3x2',
    input: `${CLIENT}/installation-perkins-20kva-techniciens-controle.jpg`,
    dir: 'energie',
    name: 'installation-perkins-20kva-techniciens-controle',
    ratio: '3/2',
    focus: 'centre',
    widths: ALL,
    budget: 'card',
    alt: 'Un technicien en gilet et casque contrôle l’installation d’un groupe Perkins de 20 kVA, pendant qu’un second technicien déroule les gaines',
    source: 'client',
    license: CLIENT_LICENSE,
    usage: 'preuve',
    pages: ['/energie', '/realisations'],
  },
  {
    id: 'sp20-pose-4x3',
    input: `${CLIENT}/installation-perkins-20kva-sp20-groupe-pose.jpg`,
    dir: 'produits',
    name: 'installation-perkins-20kva-sp20-groupe-pose',
    ratio: '4/3',
    focus: { x: 0.5, y: 0.42 },
    widths: ALL,
    budget: 'card',
    alt: 'Groupe électrogène Perkins SP-20 de 20 kVA, neuf, encore sous film, posé sur une dalle béton',
    source: 'client',
    license: CLIENT_LICENSE,
    usage: 'preuve',
    pages: [
      '/energie/groupes-electrogenes/perkins-20-kva',
      '/energie/groupes-electrogenes',
      '/realisations',
    ],
  },
  {
    id: 'sp20-pose-4x5',
    input: `${CLIENT}/installation-perkins-20kva-sp20-groupe-pose.jpg`,
    dir: 'realisations',
    name: 'installation-perkins-20kva-sp20-groupe-pose',
    ratio: '4/5',
    focus: { x: 0.45, y: 0.45 },
    widths: ALL,
    budget: 'thumb',
    alt: 'Groupe électrogène Perkins SP-20 de 20 kVA, neuf, encore sous film, posé sur une dalle béton',
    source: 'client',
    license: CLIENT_LICENSE,
    usage: 'preuve',
    pages: ['/'],
  },

  // ——— Livraison (portrait, jamais en bandeau) ———
  {
    id: 'livraison-9x16',
    input: `${CLIENT}/livraison-groupes-camion-grue.jpg`,
    dir: 'realisations',
    name: 'livraison-groupes-camion-grue',
    ratio: '9/16',
    focus: { x: 0.5, y: 0.55 },
    widths: ALL,
    budget: 'thumb',
    alt: 'Déchargement de groupes électrogènes emballés par un camion-grue',
    source: 'client',
    license: CLIENT_LICENSE,
    usage: 'preuve',
    pages: ['/', '/realisations'],
  },
  {
    id: 'livraison-4x5',
    input: `${CLIENT}/livraison-groupes-camion-grue.jpg`,
    dir: 'services',
    name: 'livraison-groupes-camion-grue',
    ratio: '4/5',
    focus: { x: 0.55, y: 0.55 },
    widths: ALL,
    budget: 'card',
    alt: 'Déchargement de groupes électrogènes emballés par un camion-grue',
    source: 'client',
    license: CLIENT_LICENSE,
    usage: 'preuve',
    pages: ['/services'],
  },

  // ——— Offre pré-commande été 2026 (affiches : jamais recadrées) ———
  {
    id: 'promo-precommande-affiche',
    input: `${CLIENT}/promo-precommande-2026-affiche-portrait.jpg`,
    dir: 'actualites',
    name: 'promo-precommande-2026-affiche-portrait',
    ratio: null,
    widths: [640, 1024, 1600],
    budget: 'poster',
    alt: 'Affiche de l’offre spéciale pré-commande First Motors, du 20 juillet au 30 septembre 2026',
    source: 'client',
    license: CLIENT_LICENSE,
    usage: 'preuve',
    pages: ['/actualites/precommande-ete-2026', '/energie/groupes-electrogenes'],
  },
  {
    id: 'promo-precommande-banniere',
    input: `${CLIENT}/promo-precommande-2026-banniere-large.jpg`,
    dir: 'actualites',
    name: 'promo-precommande-2026-banniere-large',
    ratio: null,
    widths: [640, 1024, 1600],
    budget: 'poster',
    og: 'og/precommande-ete-2026.jpg',
    alt: 'Bannière de l’offre spéciale pré-commande First Motors, du 20 juillet au 30 septembre 2026',
    source: 'client',
    license: CLIENT_LICENSE,
    usage: 'preuve',
    pages: ['/actualites/precommande-ete-2026'],
  },
  {
    id: 'promo-precommande-paysage',
    input: `${CLIENT}/promo-precommande-2026-affiche-paysage.jpg`,
    dir: 'actualites',
    name: 'promo-precommande-2026-affiche-paysage',
    ratio: null,
    widths: [640, 1024, 1600],
    budget: 'poster',
    alt: 'Affiche paysage de l’offre spéciale pré-commande First Motors, du 20 juillet au 30 septembre 2026',
    source: 'client',
    license: CLIENT_LICENSE,
    usage: 'preuve',
    pages: ['/actualites'],
  },

  // ——— Rendu 3D (généré par scripts/render-model.ts) ———
  {
    id: 'generateur-placeholder',
    input: 'assets-source/renders/generateur-placeholder.png',
    dir: 'produits',
    name: 'generateur-placeholder',
    ratio: '4/3',
    focus: 'centre',
    widths: [640, 1024, 1200],
    budget: 'card',
    alt: 'Rendu 3D d’un groupe électrogène capoté, vue de trois quarts avant',
    source: 'render',
    license: 'Rendu 3D interne',
    usage: 'illustration',
    pages: ['/energie/groupes-electrogenes'],
  },
];

/** Rendus statiques produits directement par scripts/render-model.ts (hors optimisation). */
export const renderFiles = [
  'images/fallback/hero.webp',
  'images/fallback/grilles.webp',
  'images/fallback/commande.webp',
  'images/fallback/ouvert.webp',
  'images/fallback/eclate.webp',
  'images/fallback/marche.webp',
  'images/og/accueil.jpg',
  'images/og/energie.jpg',
];

/** Budgets (Ko) mesurés en AVIF à la largeur indiquée (ou la plus grande disponible en dessous). */
export const budgets: Record<Budget, { kb: number; at: number }> = {
  banner: { kb: 250, at: 1600 },
  card: { kb: 120, at: 1024 },
  thumb: { kb: 60, at: 640 },
  poster: { kb: 160, at: 1024 },
};
