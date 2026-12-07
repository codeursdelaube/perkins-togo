import type { Metadata } from 'next';
import { PoleTemplate } from '@/components/ui/PoleTemplate';
import { getPole } from '@/content/poles';

export const metadata: Metadata = {
  title: 'Santé — équipements médicaux, réactifs de laboratoire, entretien hospitalier',
  description:
    'Équipements médicaux, réactifs de laboratoire et entretien en milieu hospitalier à Lomé, Togo.',
  alternates: { canonical: '/sante' },
};

export default function SantePage() {
  return <PoleTemplate pole={getPole('sante')} quotePole="sante" />;
}
