import { PageHero } from '@/components/ui/PageHero';
import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <PageHero eyebrow="Erreur 404" title="Page introuvable.">
      <ButtonLink href="/" variant="gold">
        Retour à l’accueil
      </ButtonLink>
    </PageHero>
  );
}
