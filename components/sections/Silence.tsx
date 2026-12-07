import { Stage } from './Stage';
import { Eyebrow, Reveal } from '@/components/ui/Reveal';

export function Silence() {
  return (
    <Stage id="silence">
      <Reveal>
        <Eyebrow className="text-gold-ink">Capot insonorisé</Eyebrow>
        <h2 className="h-section mt-5">
          Insonorisé.
          <br />
          Taillé pour durer.
        </h2>
        <p className="mt-6 text-lg text-ink/80">
          Un capot à persiennes qui protège le moteur, laisse respirer la machine et garde le bruit
          à l’intérieur.
        </p>
      </Reveal>
    </Stage>
  );
}
