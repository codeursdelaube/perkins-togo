import type { FaqItem } from './types';

/** TODO(contenu) : toutes les réponses doivent être validées par l'entreprise. */
export const faq: FaqItem[] = [
  {
    q: 'Quelle puissance choisir ?',
    a: 'Additionnez la puissance des appareils à alimenter, ou utilisez notre calculateur. Un conseiller confirme ensuite la puissance adaptée.',
    validated: false,
  },
  {
    q: 'Comment marche la vente à crédit ?',
    a: 'La vente à crédit est proposée avec notre partenaire bancaire Orabank. Contactez-nous pour connaître les conditions.',
    validated: false,
  },
  {
    q: 'L’installation est-elle incluse ?',
    a: 'Nous proposons l’installation. Les conditions sont précisées dans votre devis.',
    validated: false,
  },
  {
    q: 'Que couvre l’assurance ?',
    a: 'Une assurance bris de machine, assurée par GTA Assurances, est incluse. Demandez-nous le détail des garanties.',
    validated: false,
  },
  {
    q: 'Quels sont les délais de livraison ?',
    a: 'Les délais dépendent du modèle et du stock. Ils sont indiqués dans votre devis.',
    validated: false,
  },
];
