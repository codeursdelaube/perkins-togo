import { company, phones } from '@/content/company';
import { QuoteFormLazy as QuoteForm } from '@/components/ui/QuoteFormLazy';
import { CallButton, PhoneLink, WhatsAppButton } from '@/components/ui/ContactLinks';
import { Eyebrow, Reveal } from '@/components/ui/Reveal';
import { SiteImage } from '@/components/ui/SiteImage';

export function ContactCta() {
  return (
    <section data-section="contact" id="devis" className="relative z-10 py-28 text-ink">
      <div className="container-site">
        <div className="max-w-2xl rounded-3xl bg-studio/90 p-6 backdrop-blur md:p-10">
          <Reveal>
            <Eyebrow className="text-gold-ink">Contact & devis</Eyebrow>
            <h2 className="h-section mt-5">Parlons de votre projet.</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <CallButton phone={phones.main} variant="ink" />
              <WhatsAppButton />
            </div>
            <div className="mt-6 grid items-center gap-4 sm:grid-cols-[180px_1fr]">
              <div className="overflow-hidden rounded-xl">
                <SiteImage id="facade-showroom-3x2" sizes="180px" className="h-auto w-full" />
              </div>
              <p className="text-sm text-ink/75">
                <span className="block font-semibold text-ink">Venez nous voir au showroom</span>
                {company.address.street}, {company.address.po}, {company.address.city}
                <br />
                Standard <PhoneLink phone={phones.switchboard} />
              </p>
            </div>
          </Reveal>
          <div className="mt-10">
            <QuoteForm />
          </div>
        </div>
      </div>
    </section>
  );
}
