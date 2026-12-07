import type { Metadata } from 'next';
import { PoleTemplate } from '@/components/ui/PoleTemplate';
import { getPole } from '@/content/poles';

export const metadata: Metadata = {
  title: 'Mobilité — vente et location de véhicules à Lomé',
  description: 'Vente et location de véhicules neufs et d’occasion, toutes marques, à Lomé.',
  alternates: { canonical: '/mobilite' },
};

export default function MobilitePage() {
  return <PoleTemplate pole={getPole('mobilite')} quotePole="mobilite" />;
}
