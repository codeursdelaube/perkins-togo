import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow, Reveal } from '@/components/ui/Reveal';
import { buyIcons, ICON_PROPS } from '@/components/ui/icons';

const ITEMS = [
  {
    icon: buyIcons.credit,
    t: 'Vente à crédit',
    d: 'Payez en plusieurs fois. Conditions sur demande.',
  },
  {
    icon: buyIcons.insurance,
    t: 'Assurance bris de machine incluse',
    d: 'Assurée par GTA Assurances.',
  },
  {
    icon: buyIcons.bank,
    t: 'Partenaire bancaire Orabank',
    d: 'Un financement adossé à une banque reconnue.',
  },
];

export function BuySafe() {
  return (
    <section
      data-section="buysafe"
      id="achat"
      className="relative z-10 flex min-h-svh items-center text-paper"
    >
      <div className="container-site pt-header pb-20">
        <Reveal>
          <Eyebrow className="text-gold">Achat serein</Eyebrow>
          <h2 className="h-section mt-5 max-w-3xl">Achetez maintenant. Payez sereinement.</h2>
        </Reveal>
        <div className="mt-12 grid max-w-4xl gap-4 md:grid-cols-3">
          {ITEMS.map((i, k) => (
            <Reveal key={i.t} delay={k * 0.1}>
              <div className="h-full rounded-2xl border border-gold/40 bg-luxe/70 p-6 backdrop-blur-sm">
                <i.icon {...ICON_PROPS} className="mb-4 size-7 text-gold" />
                <p className="text-xl font-bold">{i.t}</p>
                <p className="mt-2 text-paper/75">{i.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <ButtonLink
          href="/energie/groupes-electrogenes#calculateur"
          variant="gold"
          className="mt-10"
        >
          Simuler mon besoin
        </ButtonLink>
      </div>
    </section>
  );
}
