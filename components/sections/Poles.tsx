import Link from 'next/link';
import { getImage } from '@/content/images';
import { SiteImage } from '@/components/ui/SiteImage';
import { poles } from '@/content/poles';
import { Eyebrow, Reveal } from '@/components/ui/Reveal';

export function PoleCards() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {poles.map((p, i) => (
        <Reveal key={p.slug} delay={(i % 2) * 0.1}>
          <Link
            href={p.href}
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white transition-shadow hover:shadow-xl lg:flex-row"
          >
            <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-luxe lg:aspect-[4/5] lg:w-[42%]">
              {p.image && getImage(p.image) ? (
                <>
                  <SiteImage
                    id={p.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 260px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-luxe/70 via-luxe/10 to-transparent mix-blend-multiply"
                  />
                </>
              ) : (
                // Photo d'ambiance à venir (banque d'images)
                <div className="flex h-full items-end bg-[radial-gradient(circle_at_70%_30%,#3a2a14,#0b0b0c_70%)] p-6">
                  <span className="font-brand text-4xl font-extrabold italic break-words text-gold-gradient lg:text-3xl xl:text-4xl">
                    {p.title}
                  </span>
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col p-6 md:p-8">
              <h3 className="h-card">{p.title}</h3>
              <ul className="mt-4 flex-1 space-y-1.5 text-ink/80">
                {p.activities.map((a) => (
                  <li key={a} className="flex gap-2">
                    <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-gold-dark" />
                    {a}
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold">
                <span className="link-underline">Découvrir le pôle {p.title}</span>
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export function Poles() {
  return (
    <section
      data-section="poles"
      id="poles"
      className="relative z-10 bg-studio py-28 text-ink md:py-36"
    >
      <div className="container-site">
        <Reveal>
          <Eyebrow className="text-gold-ink">Le groupe</Eyebrow>
          <h2 className="h-section mt-5 max-w-3xl">Nos 4 pôles.</h2>
          <p className="mt-5 max-w-2xl text-lg text-ink/75">
            De l’énergie à la santé, de la route au champ : un seul interlocuteur à Lomé.
          </p>
        </Reveal>
        <div className="mt-14">
          <PoleCards />
        </div>
      </div>
    </section>
  );
}
