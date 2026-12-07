'use client';

import Link from 'next/link';
import { useNow } from '@/lib/useNow';
import { promos } from '@/content/promos';
import { activePromos } from '@/lib/dates';
import { PhoneLink } from './ContactLinks';

/** Bandeau orange tant qu'une promo est active (heure de Lomé). */
export function PromoBanner() {
  const now = useNow(60_000);
  if (now === null) return null;
  const promo = activePromos(promos, now)[0];
  if (!promo) return null;
  return (
    <div className="bg-promo text-white">
      <div className="container-site flex flex-wrap items-center justify-center gap-x-4 gap-y-1 py-2 text-center text-sm font-medium">
        <Link href={promo.href} className="link-underline font-bold">
          {promo.title}
        </Link>
        <span className="hidden sm:inline">{promo.text}</span>
        {promo.phone && (
          <span>
            Commandes : <PhoneLink phone={promo.phone} className="font-bold" />
          </span>
        )}
      </div>
    </div>
  );
}
