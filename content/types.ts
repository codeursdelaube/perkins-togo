export type PoleSlug = 'energie' | 'sante' | 'mobilite' | 'btp-agro';

export interface Phone {
  /** Format affiché : +228 71 00 65 77 */
  display: string;
  /** Format E.164 sans + : 22871006577 */
  e164: string;
  role: string;
}

export interface SubActivity {
  title: string;
  /** Texte court, sans rien inventer. */
  text: string;
  /** false tant que l'entreprise n'a pas fourni le détail : affiche « Nous consulter ». */
  detailed: boolean;
  /** Image du registre (photo d'ambiance), affichée dès qu'elle existe. */
  image?: string;
}

export interface Pole {
  slug: PoleSlug;
  title: string;
  tagline: string;
  /** Activités citées par l'entreprise (fiche Coordonnées / bio TikTok). */
  activities: string[];
  subActivities: SubActivity[];
  audiences: { title: string; need: string }[];
  /** Image de carte (registre) : photo d'ambiance, affichée dès qu'elle existe. */
  image: string | null;
  /** Bandeau de la page du pôle (registre). */
  banner?: string;
  href: string;
}

export interface Product {
  slug: string;
  name: string;
  kva: number;
  /** Usages conseillés — à valider. */
  usages: ('villa' | 'commerce' | 'industrie' | 'sante')[];
  specs: { label: string; value: string }[];
  /** Fiche technique PDF — TODO(contenu). */
  pdf: string | null;
  /** null = « sur devis ». Aucun prix inventé. */
  price: string | null;
  confirmed: boolean;
  /** Photo réelle du registre d'images (sinon : rendu 3D). */
  photo?: string;
}

export interface Promo {
  id: string;
  title: string;
  text: string;
  /** ISO 8601, heure de Lomé (UTC+0). */
  start: string;
  end: string;
  phone?: Phone;
  href: string;
  /** Paliers de remise, repris en texte depuis l'affiche. */
  tiers?: { range: string; discount: string }[];
  /** Marque qui porte l'offre (ex. First Motors). */
  brand?: string;
  /** Visuels du registre : affiche entière, bannière (OG), carte (liste). */
  images?: { poster: string; banner?: string; card?: string };
  /** Page de détail /actualites/[id]. */
  detail?: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  text: string;
  place: string;
  start: string;
  end: string;
  /** false : dates non confirmées, pas de compte à rebours. */
  datesConfirmed: boolean;
  datesLabel?: string;
}

export interface Project {
  id: string;
  title: string;
  pole: PoleSlug;
  /** Identifiants du registre d'images ; le premier sert de couverture. */
  images: string[];
  /** Vignette de l'accueil (format adapté). */
  thumb: string;
  /** Vignette verticale « story ». */
  tall?: boolean;
  text: string;
}

export interface FaqItem {
  q: string;
  a: string;
  validated: boolean;
}
