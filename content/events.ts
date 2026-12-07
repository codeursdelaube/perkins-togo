import type { EventItem } from './types';

export const events: EventItem[] = [
  {
    id: 'journee-perkins-2026',
    title: 'Journée Perkins',
    text: 'Présentation des groupes, conseils, 21 groupes électrogènes à gagner, jeux et tombola.',
    place: 'Salle Africa, enceinte du CETEF, Lomé',
    start: '2026-12-07T09:30:00Z',
    end: '2026-12-07T11:00:00Z',
    datesConfirmed: true,
  },
  {
    id: 'foire-lome-2026',
    title: 'Foire internationale de Lomé',
    text: 'Retrouvez-nous sur le stand Perkins : –21 % sur les groupes électrogènes.',
    place: 'Foire internationale de Lomé',
    start: '2026-11-27T00:00:00Z',
    end: '2026-12-13T23:59:59Z',
    datesConfirmed: true,
  },
  {
    // TODO(contenu) : mois des Portes ouvertes à confirmer
    id: 'portes-ouvertes',
    title: 'Journées Portes ouvertes',
    text: 'Vente à crédit et démonstrations.',
    place: '284 Rue Awoudji, Agbalépédogan, Lomé',
    start: '2026-12-28T08:00:00Z',
    end: '2026-12-31T18:00:00Z',
    datesConfirmed: false,
    datesLabel: 'Du 28 au 31 — mois à confirmer',
  },
];
