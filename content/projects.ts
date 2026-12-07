import type { Project } from './types';

/**
 * Réalisations réelles (photos fournies par l'entreprise).
 * TODO(contenu) : autres installations (avec l'accord des clients).
 */
export const projects: Project[] = [
  {
    id: 'installation-perkins-20-kva-lome',
    title: 'Installation d’un groupe Perkins 20 kVA à Lomé',
    pole: 'energie',
    images: ['installation-controle-3x2', 'sp20-pose-4x3', 'installation-raccordement-3x2'],
    thumb: 'installation-raccordement-4x5',
    text: 'Pose du groupe SP-20 sur sa dalle béton, puis raccordement et contrôle par nos techniciens.',
  },
  {
    id: 'installation-perkins-20-kva-controle',
    title: 'Contrôle avant mise en service',
    pole: 'energie',
    images: ['installation-controle-3x2'],
    thumb: 'installation-controle-4x5',
    text: 'Vérification de l’installation avant la mise en service.',
  },
  {
    id: 'groupe-sp20-pose',
    title: 'Groupe SP-20 posé sur sa dalle',
    pole: 'energie',
    images: ['sp20-pose-4x3'],
    thumb: 'sp20-pose-4x5',
    text: 'Groupe neuf livré et posé, prêt à être raccordé.',
  },
  {
    id: 'livraison-groupes',
    title: 'Livraison de groupes électrogènes',
    pole: 'energie',
    images: ['livraison-4x5'],
    thumb: 'livraison-9x16',
    tall: true,
    text: 'Déchargement de groupes électrogènes au camion-grue.',
  },
];

/** Nombre d'emplacements réservés aux futures réalisations sur l'accueil. */
export const pendingProjectSlots = 2;
