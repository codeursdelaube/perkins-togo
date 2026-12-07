import { company } from '@/content/company';
import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow, Reveal } from '@/components/ui/Reveal';
import { tradeIcons, ICON_PROPS } from '@/components/ui/icons';

export function ProcessSteps({ dark = false }: { dark?: boolean }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-2xl border border-gold/40 sm:grid-cols-3 lg:grid-cols-6">
      {company.process.map((s, i) => (
        <li key={s} className={`p-5 ${dark ? 'bg-luxe' : 'bg-white'}`}>
          <span className="text-sm font-bold tabular-nums text-gold-ink">
            {String(i + 1).padStart(2, '0')}
          </span>
          <p className="mt-2 font-bold">{s}</p>
        </li>
      ))}
    </ol>
  );
}

export function Trades() {
  return (
    <section
      data-section="trades"
      id="metiers"
      className="relative z-10 border-t border-ink/10 bg-studio py-28 text-ink"
    >
      <div className="container-site">
        <Reveal>
          <Eyebrow className="text-gold-ink">Nos métiers</Eyebrow>
          <h2 className="h-section mt-5">Du conseil à l’entretien.</h2>
        </Reveal>
        <ul className="mt-10 flex flex-wrap gap-3">
          {company.trades.map((t, i) => {
            const Icon = tradeIcons[t];
            return (
              <li
                key={t}
                className={`flex items-center gap-2 rounded-full border px-5 py-2.5 font-semibold ${i === 0 ? 'border-ink bg-ink text-paper' : 'border-ink/20'}`}
              >
                {Icon && (
                  <Icon
                    {...ICON_PROPS}
                    className={`size-5 ${i === 0 ? 'text-gold' : 'text-gold-dark'}`}
                  />
                )}
                {t}
              </li>
            );
          })}
        </ul>
        <div className="mt-12">
          <ProcessSteps />
        </div>
        <Reveal className="mt-12">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-luxe p-8 text-paper md:flex-row md:items-center md:p-12">
            <div>
              <p className="h-card">Vous êtes une marque ?</p>
              <p className="mt-2 text-paper/80">Faites-vous représenter au Togo.</p>
            </div>
            <ButtonLink href="/services" variant="gold">
              Représentation commerciale
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
