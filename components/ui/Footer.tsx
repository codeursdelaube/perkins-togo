import Link from 'next/link';
import Image from 'next/image';
import { company, phones } from '@/content/company';
import { poles } from '@/content/poles';
import { PhoneLink } from './ContactLinks';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-gold/30 bg-luxe text-paper">
      <div className="container-site grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="inline-block rounded-xl bg-white px-3 py-2">
            <Image
              src="/brand/logo-first-motors.png"
              alt="First Motors"
              width={198}
              height={80}
              className="h-14 w-auto"
            />
          </div>
          <p className="mt-4 max-w-sm text-sm text-paper/75">{company.tagline}</p>
        </div>
        <nav aria-label="Pôles" className="md:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Pôles</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {poles.map((p) => (
              <li key={p.slug}>
                <Link className="link-underline" href={p.href}>
                  {p.title}
                </Link>
              </li>
            ))}
            <li>
              <Link className="link-underline" href="/services">
                Représentation commerciale
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Le groupe" className="md:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Le groupe</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ['/a-propos', 'À propos'],
              ['/realisations', 'Réalisations'],
              ['/actualites', 'Actualités'],
              ['/contact', 'Contact'],
              ['/mentions-legales', 'Mentions légales'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link className="link-underline" href={href!}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Nous joindre
          </h2>
          <address className="mt-4 space-y-3 text-sm not-italic">
            <p>
              {company.address.street}
              <br />
              {company.address.po}, {company.address.city} — {company.address.country}
            </p>
            <p>
              <span className="text-paper/60">Principal : </span>
              <PhoneLink phone={phones.main} />
              <br />
              <span className="text-paper/60">Standard : </span>
              <PhoneLink phone={phones.switchboard} />
              <br />
              <span className="text-paper/60">Commandes Perkins : </span>
              <PhoneLink phone={phones.perkins} />
            </p>
            {company.email && (
              <p>
                <a className="link-underline" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
              </p>
            )}
            <p className="flex gap-4">
              <a
                className="link-underline"
                href={company.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
              >
                TikTok
              </a>
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-site py-6 text-xs text-paper/60">
          © {new Date().getFullYear()} {company.name}. Tous droits réservés.
          {!company.perkinsLogoAuthorized && ' Perkins est une marque de son propriétaire.'}{' '}
          <Link href="/credits" className="link-underline">
            Crédits photos
          </Link>
        </p>
      </div>
    </footer>
  );
}
