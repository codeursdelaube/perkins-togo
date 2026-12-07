import { ButtonLink } from '@/components/ui/Button';
import { WhatsAppButton } from '@/components/ui/ContactLinks';
import { Eyebrow } from '@/components/ui/Reveal';

export function Hero() {
  return (
    <section
      data-section="hero"
      id="hero"
      className="relative z-10 flex min-h-svh items-end text-ink md:items-center"
    >
      <div className="container-site pb-14 pt-[50svh] md:pt-header md:pb-12">
        <div className="max-w-2xl">
          <Eyebrow className="text-gold-ink">First Motors · Lomé</Eyebrow>
          <h1 className="h-display mt-5">
            L’énergie qui ne <span className="text-gold-gradient">s’arrête</span> jamais.
          </h1>
          <p className="mt-5 max-w-md text-lg text-ink/80">
            Représentant exclusif des groupes électrogènes Perkins au Togo.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/contact#devis" variant="ink">
              Demander un devis
            </ButtonLink>
            <WhatsAppButton subject="un groupe électrogène Perkins" />
          </div>
          <a
            href="#poles"
            className="link-underline mt-6 inline-block text-sm font-medium text-ink/70"
          >
            Découvrir nos 4 pôles ↓
          </a>
        </div>
      </div>
    </section>
  );
}
