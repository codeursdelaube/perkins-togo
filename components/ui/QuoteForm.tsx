'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { quoteSchema, type QuoteInput, POLE_OPTIONS, quoteToText } from '@/lib/quote';
import { whatsappLink } from '@/lib/whatsapp';
import { track } from '@/lib/analytics';
import { Button, ButtonLink } from './Button';
import { WhatsAppIcon } from './ContactLinks';

const field =
  'mt-1.5 block w-full min-h-11 rounded-lg border border-ink/20 bg-white px-3.5 py-2.5 text-ink placeholder:text-ink/40 focus:border-gold-dark focus:outline-none focus:ring-2 focus:ring-gold/40';
const label = 'block text-sm font-semibold text-ink';

export function QuoteForm({
  defaultPole = 'energie',
  defaultProduct = '',
}: {
  defaultPole?: QuoteInput['pole'];
  defaultProduct?: string;
}) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [serverError, setServerError] = useState('');
  const [sent, setSent] = useState<QuoteInput | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      phone: '+228 ',
      pole: defaultPole,
      product: defaultProduct,
      installation: '',
      credit: '',
    },
  });

  const onSubmit = async (data: QuoteInput) => {
    setStatus('sending');
    setServerError('');
    try {
      const res = await fetch('/api/devis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!json.ok) throw new Error(json.error ?? 'Erreur');
      track('submit_devis', { pole: data.pole });
      setSent(data);
      setStatus('sent');
    } catch (e) {
      setServerError(e instanceof Error ? e.message : 'Erreur');
      setStatus('error');
    }
  };

  if (status === 'sent' && sent) {
    return (
      <div className="rounded-2xl border border-gold/50 bg-white p-8" role="status">
        <p className="h-card">Merci, votre demande est bien envoyée.</p>
        <p className="mt-3 text-ink/80">Un conseiller vous recontacte au {sent.phone}.</p>
        <p className="mt-6 text-sm text-ink/70">
          Pour aller plus vite, envoyez aussi votre demande sur WhatsApp :
        </p>
        <ButtonLink
          href={whatsappLink(undefined, quoteToText(sent))}
          variant="ink"
          className="mt-3"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('click_whatsapp', { source: 'devis_confirm' })}
        >
          <WhatsAppIcon className="size-5" /> Envoyer sur WhatsApp
        </ButtonLink>
      </div>
    );
  }

  const err = (k: keyof QuoteInput) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1 text-sm text-red-700">
        {errors[k]?.message}
      </p>
    ) : null;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={label}>
          Nom *
        </label>
        <input
          id="name"
          autoComplete="name"
          className={field}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
          {...register('name')}
        />
        {err('name')}
      </div>
      <div>
        <label htmlFor="phone" className={label}>
          Téléphone *
        </label>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          className={field}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? 'phone-error' : undefined}
          {...register('phone')}
        />
        {err('phone')}
      </div>
      <div>
        <label htmlFor="city" className={label}>
          Ville
        </label>
        <input
          id="city"
          autoComplete="address-level2"
          className={field}
          placeholder="Lomé"
          {...register('city')}
        />
      </div>
      <div>
        <label htmlFor="pole" className={label}>
          Pôle *
        </label>
        <select id="pole" className={field} {...register('pole')}>
          {POLE_OPTIONS.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
        {err('pole')}
      </div>
      <div>
        <label htmlFor="product" className={label}>
          Puissance ou produit
        </label>
        <input id="product" className={field} placeholder="ex. 30 kVA" {...register('product')} />
      </div>
      <div>
        <label htmlFor="usage" className={label}>
          Usage
        </label>
        <input
          id="usage"
          className={field}
          placeholder="villa, commerce, clinique…"
          {...register('usage')}
        />
      </div>
      <fieldset>
        <legend className={label}>Installation souhaitée</legend>
        <div className="mt-2 flex gap-5">
          {['oui', 'non'].map((v) => (
            <label key={v} className="flex min-h-11 items-center gap-2 capitalize">
              <input
                type="radio"
                value={v}
                className="size-5 accent-gold-dark"
                {...register('installation')}
              />{' '}
              {v}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className={label}>Intéressé par la vente à crédit</legend>
        <div className="mt-2 flex gap-5">
          {['oui', 'non'].map((v) => (
            <label key={v} className="flex min-h-11 items-center gap-2 capitalize">
              <input
                type="radio"
                value={v}
                className="size-5 accent-gold-dark"
                {...register('credit')}
              />{' '}
              {v}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>
          Message
        </label>
        <textarea id="message" rows={4} className={field} {...register('message')} />
      </div>
      {/* Champ piège anti-spam */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Ne pas remplir</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Button type="submit" variant="ink" disabled={status === 'sending'}>
          {status === 'sending' ? 'Envoi…' : 'Envoyer ma demande'}
        </Button>
        <p className="text-sm text-ink/60">* champs obligatoires</p>
      </div>
      {status === 'error' && (
        <p className="text-red-700 sm:col-span-2" role="alert">
          {serverError}
        </p>
      )}
    </form>
  );
}
