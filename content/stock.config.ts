/**
 * Emplacements à illustrer par des photos de banque (ambiance uniquement, jamais « preuve »).
 * Mots-clés repris du prompt images §3. Utilisé par scripts/fetch-stock.ts.
 */
export interface StockSlot {
  id: string;
  dir: string;
  ratio: string;
  orientation: 'landscape' | 'portrait' | 'square';
  queries: string[];
  pages: string[];
}

export const stockSlots: StockSlot[] = [
  // Cartes des pôles (accueil)
  {
    id: 'pole-energie',
    dir: 'accueil',
    ratio: '4/5',
    orientation: 'portrait',
    queries: ['solar panels africa', 'diesel generator industrial', 'power plant generator room'],
    pages: ['/'],
  },
  {
    id: 'pole-sante',
    dir: 'accueil',
    ratio: '4/5',
    orientation: 'portrait',
    queries: ['hospital equipment africa', 'medical laboratory', 'hospital ward modern'],
    pages: ['/'],
  },
  {
    id: 'pole-mobilite',
    dir: 'accueil',
    ratio: '4/5',
    orientation: 'portrait',
    queries: ['car dealership', 'cars parking lot africa', 'suv road africa'],
    pages: ['/'],
  },
  {
    id: 'pole-btp-agro',
    dir: 'accueil',
    ratio: '4/5',
    orientation: 'portrait',
    queries: [
      'excavator construction site africa',
      'tractor farm africa',
      'agriculture field west africa',
    ],
    pages: ['/'],
  },
  // Bandeaux
  {
    id: 'bandeau-energie',
    dir: 'energie',
    ratio: '21/9',
    orientation: 'landscape',
    queries: ['industrial generator', 'power generator outdoor'],
    pages: ['/energie'],
  },
  {
    id: 'bandeau-renouvelables',
    dir: 'energie',
    ratio: '21/9',
    orientation: 'landscape',
    queries: ['solar panels hospital roof', 'solar panels rural africa', 'solar mini grid village'],
    pages: ['/energie/renouvelables'],
  },
  {
    id: 'bandeau-sante',
    dir: 'sante',
    ratio: '21/9',
    orientation: 'landscape',
    queries: ['modern hospital corridor', 'medical equipment room'],
    pages: ['/sante'],
  },
  {
    id: 'bandeau-mobilite',
    dir: 'mobilite',
    ratio: '21/9',
    orientation: 'landscape',
    queries: ['cars city road africa', 'car showroom'],
    pages: ['/mobilite'],
  },
  {
    id: 'bandeau-btp-agro',
    dir: 'btp-agro',
    ratio: '21/9',
    orientation: 'landscape',
    queries: ['construction site excavator', 'heavy machinery africa'],
    pages: ['/btp-agro'],
  },
  {
    id: 'bandeau-representation',
    dir: 'services',
    ratio: '21/9',
    orientation: 'landscape',
    queries: ['business meeting africa', 'handshake business'],
    pages: ['/services'],
  },
  // Cartes des sous-activités
  {
    id: 'renouvelables-hospitalier',
    dir: 'energie',
    ratio: '4/3',
    orientation: 'landscape',
    queries: ['solar clinic africa'],
    pages: ['/energie/renouvelables'],
  },
  {
    id: 'renouvelables-rural',
    dir: 'energie',
    ratio: '4/3',
    orientation: 'landscape',
    queries: ['solar panels village africa'],
    pages: ['/energie/renouvelables'],
  },
  {
    id: 'sante-equipements',
    dir: 'sante',
    ratio: '4/3',
    orientation: 'landscape',
    queries: ['hospital bed monitor', 'medical devices'],
    pages: ['/sante'],
  },
  {
    id: 'sante-reactifs',
    dir: 'sante',
    ratio: '4/3',
    orientation: 'landscape',
    queries: ['laboratory test tubes', 'lab reagents', 'laboratory technician africa'],
    pages: ['/sante'],
  },
  {
    id: 'sante-entretien',
    dir: 'sante',
    ratio: '4/3',
    orientation: 'landscape',
    queries: ['biomedical technician', 'hospital maintenance engineer'],
    pages: ['/sante'],
  },
  {
    id: 'mobilite-neuf',
    dir: 'mobilite',
    ratio: '4/3',
    orientation: 'landscape',
    queries: ['new car showroom'],
    pages: ['/mobilite'],
  },
  {
    id: 'mobilite-occasion',
    dir: 'mobilite',
    ratio: '4/3',
    orientation: 'landscape',
    queries: ['used cars lot'],
    pages: ['/mobilite'],
  },
  {
    id: 'mobilite-location',
    dir: 'mobilite',
    ratio: '4/3',
    orientation: 'landscape',
    queries: ['car rental keys', 'rental car handover'],
    pages: ['/mobilite'],
  },
  {
    id: 'btp-engins',
    dir: 'btp-agro',
    ratio: '4/3',
    orientation: 'landscape',
    queries: ['excavator', 'wheel loader', 'road construction africa'],
    pages: ['/btp-agro'],
  },
  {
    id: 'btp-agricole',
    dir: 'btp-agro',
    ratio: '4/3',
    orientation: 'landscape',
    queries: ['tractor field africa', 'farm machinery'],
    pages: ['/btp-agro'],
  },
  {
    id: 'btp-agroalimentaire',
    dir: 'btp-agro',
    ratio: '4/3',
    orientation: 'landscape',
    queries: ['food processing plant', 'agro processing africa'],
    pages: ['/btp-agro'],
  },
];
