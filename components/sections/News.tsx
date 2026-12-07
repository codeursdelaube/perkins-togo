'use client';

import Link from 'next/link';
import { events } from '@/content/events';
import { promos } from '@/content/promos';
import { activePromos, formatDate, formatRange, splitEvents } from '@/lib/dates';
import { useNow } from '@/lib/useNow';
import { Countdown } from '@/components/ui/Countdown';
import { PhoneLink } from '@/components/ui/ContactLinks';
import { Eyebrow, Reveal } from '@/components/ui/Reveal';
import { SiteImage } from '@/components/ui/SiteImage';

export function NewsList({ showPast = true }: { showPast?: boolean }) {
  const now = useNow(60_000);
  if (now === null) return <div className="min-h-64" />;
  const promo = activePromos(promos, now);
  const pastPromos = promos
    .filter((p) => p.detail && new Date(p.end).getTime() < now)
    .sort((a, b) => b.end.localeCompare(a.end));
  const { upcoming, past } = splitEvents(events, now);

  return (
    <div className="space-y-10">
      {promo.map((p) => (
        <div key={p.id} className="rounded-3xl bg-promo p-8 text-white md:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em]">Offre en cours</p>
          <p className="mt-3 h-card">{p.title}</p>
          <p className="mt-2 max-w-2xl">{p.text}</p>
          <p className="mt-2 text-sm">Jusqu’au {formatDate(p.end)}</p>
          <div className="mt-5 flex flex-wrap items-center gap-6">
            <Link href={p.href} className="rounded-full bg-white px-5 py-3 font-semibold text-ink">
              Voir les groupes électrogènes
            </Link>
            {p.phone && (
              <span>
                Commandes : <PhoneLink phone={p.phone} className="font-bold" />
              </span>
            )}
          </div>
        </div>
      ))}

      {upcoming.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-ink/60">À venir</h3>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {upcoming.map((e) => (
              <li key={e.id} className="rounded-2xl border border-ink/10 bg-white p-6">
                <p className="text-xl font-bold">{e.title}</p>
                <p className="mt-1 text-sm text-ink/70">
                  {e.datesConfirmed ? formatRange(e.start, e.end) : e.datesLabel} · {e.place}
                </p>
                <p className="mt-3 text-ink/80">{e.text}</p>
                {e.datesConfirmed && (
                  <div className="mt-4 text-ink">
                    <Countdown from={e.start} to={e.end} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {showPast && pastPromos.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-ink/60">
            Offres passées
          </h3>
          <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pastPromos.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/actualites/${p.id}`}
                  className="group block overflow-hidden rounded-2xl border border-ink/10 bg-white transition-shadow hover:shadow-lg"
                >
                  {p.images?.card && (
                    <div className="relative">
                      <SiteImage
                        id={p.images.card}
                        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                        className="h-auto w-full"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-xs font-bold text-paper">
                        Offre terminée
                      </span>
                    </div>
                  )}
                  <div className="p-5">
                    <p className="font-bold">{p.title}</p>
                    <p className="mt-1 text-sm text-ink/70">{formatRange(p.start, p.end)}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {showPast && past.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-ink/60">
            Actualités passées
          </h3>
          <ul className="mt-4 divide-y divide-ink/10">
            {past.map((e) => (
              <li key={e.id} className="py-4">
                <p className="font-semibold">{e.title}</p>
                <p className="text-sm text-ink/70">
                  {formatRange(e.start, e.end)} · {e.place}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function News() {
  return (
    <section
      data-section="news"
      id="actualites"
      className="relative z-10 border-t border-ink/10 bg-studio py-28 text-ink"
    >
      <div className="container-site">
        <Reveal>
          <Eyebrow className="text-gold-ink">Actualités & événements</Eyebrow>
          <h2 className="h-section mt-5">On se voit bientôt.</h2>
        </Reveal>
        <div className="mt-12">
          <NewsList showPast={false} />
        </div>
        <Link href="/actualites" className="link-underline mt-8 inline-block font-semibold">
          Toutes les actualités →
        </Link>
      </div>
    </section>
  );
}
