'use client';

import { useMemo, useState } from 'react';
import { estimateKva, recommendKva } from '@/lib/power';
import { whatsappLink } from '@/lib/whatsapp';
import { track } from '@/lib/analytics';
import { ButtonLink } from './Button';
import { WhatsAppIcon } from './ContactLinks';
import { applianceIcons, ICON_PROPS } from './icons';

/** Puissances types modifiables (W). Valeurs indicatives. */
const DEFAULT_ITEMS = [
  { id: 'clim', label: 'Climatiseur', watts: 1500, qty: 1 },
  { id: 'frigo', label: 'Réfrigérateur', watts: 200, qty: 1 },
  { id: 'congel', label: 'Congélateur', watts: 300, qty: 0 },
  { id: 'pompe', label: 'Pompe à eau', watts: 750, qty: 0 },
  { id: 'eclairage', label: 'Éclairage (par point)', watts: 15, qty: 10 },
  { id: 'ordi', label: 'Ordinateur', watts: 150, qty: 1 },
  { id: 'tv', label: 'Téléviseur', watts: 120, qty: 1 },
  { id: 'ventilo', label: 'Ventilateur', watts: 70, qty: 2 },
];

export function PowerCalculator() {
  const [items, setItems] = useState(DEFAULT_ITEMS);
  const [touched, setTouched] = useState(false);

  const totalW = useMemo(() => items.reduce((s, i) => s + i.watts * i.qty, 0), [items]);
  const kva = estimateKva(totalW);
  const model = recommendKva(kva);

  const update = (id: string, key: 'watts' | 'qty', value: number) => {
    if (!touched) {
      setTouched(true);
      track('use_calculator');
    }
    setItems((list) =>
      list.map((i) => (i.id === id ? { ...i, [key]: Math.max(0, value || 0) } : i)),
    );
  };

  const summary = [
    ...items.filter((i) => i.qty > 0).map((i) => `- ${i.label} × ${i.qty} (${i.watts} W)`),
    `Total : ${totalW} W, soit environ ${kva.toFixed(1)} kVA.`,
    model ? `Modèle conseillé : ${model} kVA.` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="grid gap-8 rounded-3xl border border-ink/10 bg-white p-6 md:grid-cols-5 md:p-10">
      <div className="md:col-span-3">
        <h3 className="h-card">Calculateur de puissance</h3>
        <p className="mt-2 text-ink/70">Indiquez vos appareils. Les puissances sont modifiables.</p>
        <table className="mt-6 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-ink/10 text-ink/60">
              <th scope="col" className="py-2 font-medium">
                Appareil
              </th>
              <th scope="col" className="py-2 font-medium">
                Puissance (W)
              </th>
              <th scope="col" className="py-2 font-medium">
                Nombre
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.id} className="border-b border-ink/5">
                <th scope="row" className="py-2 pr-2 font-medium">
                  <span className="flex items-center gap-2">
                    {(() => {
                      const Icon = applianceIcons[i.id];
                      return Icon ? (
                        <Icon {...ICON_PROPS} className="size-5 shrink-0 text-gold-dark" />
                      ) : null;
                    })()}
                    {i.label}
                  </span>
                </th>
                <td className="py-1.5 pr-2">
                  <input
                    type="number"
                    min={0}
                    step={10}
                    inputMode="numeric"
                    value={i.watts}
                    onChange={(e) => update(i.id, 'watts', e.target.valueAsNumber)}
                    aria-label={`Puissance ${i.label} en watts`}
                    className="min-h-11 w-24 rounded-md border border-ink/20 px-2 tabular-nums"
                  />
                </td>
                <td className="py-1.5">
                  <input
                    type="number"
                    min={0}
                    max={99}
                    inputMode="numeric"
                    value={i.qty}
                    onChange={(e) => update(i.id, 'qty', e.target.valueAsNumber)}
                    aria-label={`Nombre de ${i.label}`}
                    className="min-h-11 w-20 rounded-md border border-ink/20 px-2 tabular-nums"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div
        className="flex flex-col justify-between rounded-2xl bg-luxe p-6 text-paper md:col-span-2"
        aria-live="polite"
      >
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-gold">Puissance conseillée</p>
          <p className="mt-3 text-6xl font-extrabold tabular-nums text-gold-gradient">
            {model ? `${model} kVA` : `${Math.ceil(kva)} kVA`}
          </p>
          <p className="mt-3 text-sm text-paper/75">
            Total {totalW.toLocaleString('fr-FR')} W · besoin estimé {kva.toFixed(1)} kVA
            <br />
            (marge 1,25 · cos φ 0,8)
          </p>
          {!model && totalW > 0 && (
            <p className="mt-3 text-sm text-paper/75">
              Au-delà des fiches en ligne : notre gamme va jusqu’à 1000 kVA, un conseiller vous
              propose le modèle adapté.
            </p>
          )}
          <p className="mt-6 border-l-2 border-gold pl-3 text-sm text-paper/80">
            Estimation indicative, un conseiller confirmera.
          </p>
        </div>
        <ButtonLink
          href={whatsappLink(
            model ? `un groupe électrogène Perkins ${model} kVA` : 'un groupe électrogène Perkins',
            summary,
          )}
          variant="gold"
          className="mt-8"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('click_whatsapp', { source: 'calculator' })}
        >
          <WhatsAppIcon className="size-5" /> Recevoir ce résultat sur WhatsApp
        </ButtonLink>
      </div>
    </div>
  );
}
