import { Stage } from './Stage';
import { Eyebrow, Reveal } from '@/components/ui/Reveal';

export function Control() {
  return (
    <Stage id="control">
      <Reveal>
        <Eyebrow className="text-gold-ink">Tableau de commande</Eyebrow>
        <h2 className="h-section mt-5">Tout se pilote d’ici.</h2>
        <ul className="mt-6 space-y-2 text-lg text-ink/85">
          <li className="border-l-2 border-gold pl-3">Contrôleur numérique</li>
          <li className="border-l-2 border-gold pl-3">Arrêt d’urgence</li>
          <li className="border-l-2 border-gold pl-3">Démarrage à clé</li>
        </ul>
      </Reveal>
    </Stage>
  );
}
