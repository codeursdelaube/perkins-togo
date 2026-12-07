import { company } from '@/content/company';

export function whatsappLink(subject?: string, extra?: string) {
  const base = `Bonjour First Motors, je souhaite un devis${subject ? ` pour ${subject}` : ''}.`;
  const text = extra ? `${base}\n${extra}` : base;
  return `https://wa.me/${company.whatsapp.e164}?text=${encodeURIComponent(text)}`;
}

export const telLink = (e164: string) => `tel:+${e164}`;

/** Message WhatsApp selon la page courante. */
export function subjectForPath(pathname: string): string | undefined {
  if (pathname.startsWith('/energie/groupes-electrogenes/')) {
    const slug = pathname.split('/').pop() ?? '';
    const kva = slug.match(/(\d+)-kva/)?.[1];
    return kva ? `un groupe électrogène Perkins ${kva} kVA` : 'un groupe électrogène Perkins';
  }
  if (pathname.startsWith('/energie/renouvelables')) return 'une solution d’énergie renouvelable';
  if (pathname.startsWith('/energie')) return 'un groupe électrogène Perkins';
  if (pathname.startsWith('/sante')) return 'le pôle Santé';
  if (pathname.startsWith('/mobilite')) return 'un véhicule (pôle Mobilité)';
  if (pathname.startsWith('/btp-agro')) return 'le pôle BTP & Agro';
  if (pathname.startsWith('/services')) return 'vos services de représentation commerciale';
  return undefined;
}
