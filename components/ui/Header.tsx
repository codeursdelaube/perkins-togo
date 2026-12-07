'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ButtonLink } from './Button';
import { PromoBanner } from './PromoBanner';
import { PhoneLink } from './ContactLinks';
import { phones } from '@/content/company';

export const NAV = [
  { href: '/energie', label: 'Énergie' },
  { href: '/sante', label: 'Santé' },
  { href: '/mobilite', label: 'Mobilité' },
  { href: '/btp-agro', label: 'BTP & Agro' },
  { href: '/services', label: 'Services' },
  { href: '/actualites', label: 'Actualités' },
  { href: '/a-propos', label: 'Le groupe' },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  if (pathname.startsWith('/dev')) return null;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <PromoBanner />
      <div className="border-b border-ink/10 bg-white/95 text-ink shadow-[0_1px_0_rgba(0,0,0,0.02)] backdrop-blur">
        <div className="container-site flex h-16 items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3" aria-label="First Motors — accueil">
            {/* TODO(contenu) : remplacer par le logo HD/SVG (fichier provisoire extrait de l'affiche) */}
            <Image
              src="/brand/logo-first-motors.png"
              alt="First Motors"
              width={198}
              height={80}
              className="h-11 w-auto"
              priority
            />
          </Link>
          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-6 text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className={`link-underline py-2 ${pathname.startsWith(n.href) ? 'font-semibold text-motors-ink' : 'text-ink/80 hover:text-ink'}`}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            <PhoneLink
              phone={phones.main}
              className="hidden text-sm font-medium text-ink/80 xl:inline"
            />
            <ButtonLink href="/contact#devis" variant="gold" className="!px-4 !py-2 text-sm">
              Devis gratuit
            </ButtonLink>
            <button
              type="button"
              className="flex size-11 items-center justify-center lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-3 w-6">
                <span
                  className={`absolute left-0 top-0 h-0.5 w-6 bg-ink transition ${open ? 'translate-y-[5px] rotate-45' : ''}`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-0.5 w-6 bg-ink transition ${open ? '-translate-y-[5px] -rotate-45' : ''}`}
                />
              </span>
            </button>
          </div>
        </div>
        {open && (
          <nav
            id="mobile-nav"
            aria-label="Navigation mobile"
            className="border-t border-ink/10 lg:hidden"
          >
            <ul className="container-site flex flex-col py-4">
              {[...NAV, { href: '/contact', label: 'Contact' }].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="block py-3 text-lg font-semibold">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li className="pt-3 text-ink/80">
                <PhoneLink phone={phones.main} />
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
