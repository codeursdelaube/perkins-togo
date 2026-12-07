'use client';

import { usePathname } from 'next/navigation';
import { whatsappLink, subjectForPath } from '@/lib/whatsapp';
import { track } from '@/lib/analytics';
import { WhatsAppIcon } from './ContactLinks';

export function WhatsAppFab() {
  const pathname = usePathname();
  if (pathname.startsWith('/dev')) return null;
  return (
    <a
      href={whatsappLink(subjectForPath(pathname))}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('click_whatsapp', { page: pathname, source: 'fab' })}
      className="fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105"
      aria-label="Nous écrire sur WhatsApp"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
