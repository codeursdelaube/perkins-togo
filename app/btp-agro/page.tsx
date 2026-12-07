import type { Metadata } from 'next';
import { PoleTemplate } from '@/components/ui/PoleTemplate';
import { getPole } from '@/content/poles';

export const metadata: Metadata = {
  title: 'BTP & Agro — engins BTP, matériel agricole, agroalimentaire',
  description: 'Engins BTP, matériel agricole et agroalimentaire au Togo.',
  alternates: { canonical: '/btp-agro' },
};

export default function BtpAgroPage() {
  return <PoleTemplate pole={getPole('btp-agro')} quotePole="btp-agro" />;
}
