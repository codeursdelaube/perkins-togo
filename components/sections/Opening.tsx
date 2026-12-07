import { Stage } from './Stage';
import { Eyebrow, Reveal } from '@/components/ui/Reveal';

export function Opening() {
  return (
    <Stage id="opening">
      <Reveal>
        <Eyebrow className="text-gold-ink">À l’intérieur</Eyebrow>
        <h2 className="h-section mt-5">Ouvrons le capot.</h2>
        <p className="mt-6 text-lg text-ink/80">
          Une porte de service large, un toit démontable : tout reste accessible.
        </p>
      </Reveal>
    </Stage>
  );
}
