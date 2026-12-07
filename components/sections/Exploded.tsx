/** Démontage : 350vh, contenu collant (pin sans saut). Le fond passe du clair au noir. */
export function Exploded() {
  return (
    <section data-section="exploded" id="exploded" className="relative z-10 h-[350svh]">
      <div className="sticky top-0 flex h-svh items-end pb-16 md:items-start md:pb-0 md:pt-header">
        <div className="container-site">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Vue éclatée</p>
          <h2 className="h-section mt-4 max-w-3xl text-gold-gradient">Chaque pièce compte.</h2>
          <p className="sr-only">
            Moteur diesel Perkins, alternateur, radiateur et ventilateur, tableau de commande,
            châssis et réservoir.
          </p>
        </div>
      </div>
    </section>
  );
}
