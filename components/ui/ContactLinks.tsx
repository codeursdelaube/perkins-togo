'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import type { Phone } from '@/content/types';
import { telLink, whatsappLink, subjectForPath } from '@/lib/whatsapp';
import { track } from '@/lib/analytics';
import { ButtonLink } from './Button';

/** Numéro cliquable, toujours affiché en texte. */
export function PhoneLink({
  phone,
  className = '',
  label,
}: {
  phone: Phone;
  className?: string;
  label?: ReactNode;
}) {
  return (
    <a
      href={telLink(phone.e164)}
      className={`link-underline whitespace-nowrap tabular-nums ${className}`}
      onClick={() => track('click_call', { number: phone.e164 })}
    >
      {label ?? phone.display}
    </a>
  );
}

export function WhatsAppButton({
  subject,
  extra,
  variant = 'outline-ink',
  className = '',
  children = 'WhatsApp',
}: {
  subject?: string;
  extra?: string;
  variant?: 'gold' | 'ink' | 'outline-ink' | 'outline-paper';
  className?: string;
  children?: ReactNode;
}) {
  const pathname = usePathname();
  const s = subject ?? subjectForPath(pathname);
  return (
    <ButtonLink
      href={whatsappLink(s, extra)}
      variant={variant}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('click_whatsapp', { page: pathname })}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      {children}
    </ButtonLink>
  );
}

export function CallButton({
  phone,
  variant = 'outline-ink',
  className = '',
  children,
}: {
  phone: Phone;
  variant?: 'gold' | 'ink' | 'outline-ink' | 'outline-paper';
  className?: string;
  children?: ReactNode;
}) {
  return (
    <ButtonLink
      href={telLink(phone.e164)}
      variant={variant}
      className={className}
      onClick={() => track('click_call', { number: phone.e164 })}
    >
      {children ?? (
        <>
          Appeler · <span className="tabular-nums">{phone.display}</span>
        </>
      )}
    </ButtonLink>
  );
}

export function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.93.96-3.48-.23-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44a9.4 9.4 0 0 1 6.68 2.77 9.38 9.38 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.79.7.68 5.8.68 12.07c0 2 .52 3.96 1.52 5.68L.6 23.3l5.68-1.49a11.3 11.3 0 0 0 5.76 1.47h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.33-8.04" />
    </svg>
  );
}
