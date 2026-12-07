import { z } from 'zod';

export const POLE_OPTIONS = [
  { value: 'energie', label: 'Énergie — groupes électrogènes Perkins' },
  { value: 'renouvelables', label: 'Énergie — renouvelables' },
  { value: 'sante', label: 'Santé' },
  { value: 'mobilite', label: 'Mobilité — véhicules' },
  { value: 'btp-agro', label: 'BTP & Agro' },
  { value: 'representation', label: 'Représentation commerciale' },
  { value: 'autre', label: 'Autre' },
] as const;

const poleValues = POLE_OPTIONS.map((p) => p.value) as [string, ...string[]];

export const quoteSchema = z.object({
  name: z.string().trim().min(2, 'Indiquez votre nom').max(100),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ().-]{8,20}$/, 'Numéro de téléphone invalide'),
  city: z.string().trim().max(80).optional().or(z.literal('')),
  pole: z.enum(poleValues, { message: 'Choisissez un pôle' }),
  product: z.string().trim().max(120).optional().or(z.literal('')),
  usage: z.string().trim().max(120).optional().or(z.literal('')),
  installation: z.enum(['oui', 'non', '']).optional(),
  credit: z.enum(['oui', 'non', '']).optional(),
  message: z.string().trim().max(2000).optional().or(z.literal('')),
  /** Champ piège : doit rester vide. */
  website: z.string().max(0).optional().or(z.literal('')),
});

export type QuoteInput = z.infer<typeof quoteSchema>;

export const poleLabel = (v: string) => POLE_OPTIONS.find((p) => p.value === v)?.label ?? v;

export function quoteToText(q: QuoteInput) {
  return [
    `Nom : ${q.name}`,
    `Téléphone : ${q.phone}`,
    q.city && `Ville : ${q.city}`,
    `Pôle : ${poleLabel(q.pole)}`,
    q.product && `Puissance / produit : ${q.product}`,
    q.usage && `Usage : ${q.usage}`,
    q.installation && `Installation : ${q.installation}`,
    q.credit && `Intérêt vente à crédit : ${q.credit}`,
    q.message && `Message : ${q.message}`,
  ]
    .filter(Boolean)
    .join('\n');
}
