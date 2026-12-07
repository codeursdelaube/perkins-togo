import { kvaRange } from '@/content/products';

export const MARGIN = 1.25;
export const POWER_FACTOR = 0.8;

/** kVA ≈ (somme des watts × 1,25) / (1000 × 0,8) */
export const estimateKva = (totalW: number) => (totalW * MARGIN) / (1000 * POWER_FACTOR);

/** Modèle supérieur de la gamme confirmée ; null si au-delà de la gamme connue. */
export const recommendKva = (kva: number) => kvaRange.find((k) => k >= kva) ?? null;
