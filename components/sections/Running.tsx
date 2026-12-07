import { Stage } from './Stage';
import { Eyebrow, Reveal } from '@/components/ui/Reveal';
import { announcedRange } from '@/content/products';

export function Running() {
  const { min, max } = announcedRange;
  return (
    <Stage id="running" dark>
      <Reveal>
        <Eyebrow className="text-gold">En marche</Eyebrow>
        <h2 className="h-section mt-5">Prêt quand le réseau lâche.</h2>
        <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-6">
          <div>
            <dt className="text-sm text-paper/70">Gamme</dt>
            {/* Gamme annoncée sur l'affiche officielle pré-commande 2026 */}
            <dd className="mt-1 text-4xl font-extrabold tabular-nums text-gold-gradient md:text-5xl">
              {min} → {max}
              <span className="ml-1 text-lg">kVA</span>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-paper/70">Fréquence</dt>
            <dd className="mt-1 text-4xl font-extrabold tabular-nums text-gold-gradient md:text-5xl">
              50 Hz
            </dd>
          </div>
          <div>
            <dt className="text-sm text-paper/70">Tension</dt>
            <dd className="mt-1 text-4xl font-extrabold tabular-nums text-gold-gradient md:text-5xl">
              400 V
            </dd>
          </div>
        </dl>
      </Reveal>
    </Stage>
  );
}
