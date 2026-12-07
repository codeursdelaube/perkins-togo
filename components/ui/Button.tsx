import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

type Variant = 'gold' | 'ink' | 'outline-ink' | 'outline-paper' | 'promo';

const base =
  'group relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-[0.95rem] font-semibold tracking-tight transition-colors duration-300 isolate';

const variants: Record<Variant, string> = {
  gold: 'bg-gold-gradient text-luxe',
  ink: 'bg-ink text-paper hover:text-luxe',
  'outline-ink': 'border border-ink text-ink hover:text-paper',
  'outline-paper': 'border border-paper/60 text-paper hover:text-luxe',
  promo: 'bg-promo text-white',
};

/** Remplissage au survol. */
const fill: Record<Variant, string> = {
  gold: 'bg-luxe',
  ink: 'bg-gold-gradient',
  'outline-ink': 'bg-ink',
  'outline-paper': 'bg-paper',
  promo: 'bg-ink',
};

const textOnFill: Record<Variant, string> = {
  gold: 'group-hover:text-gold',
  ink: '',
  'outline-ink': '',
  'outline-paper': '',
  promo: '',
};

function Inner({ variant, children }: { variant: Variant; children: ReactNode }) {
  return (
    <>
      <span
        aria-hidden
        className={`absolute inset-0 -z-10 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 ${fill[variant]}`}
      />
      <span
        className={`relative inline-flex items-center gap-2 text-center transition-colors duration-300 ${textOnFill[variant]}`}
      >
        {children}
      </span>
    </>
  );
}

type LinkProps = {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<'a'>, 'href'>;

export function ButtonLink({
  href,
  variant = 'gold',
  className = '',
  children,
  ...rest
}: LinkProps) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const external = /^(https?:|tel:|mailto:)/.test(href);
  if (external)
    return (
      <a href={href} className={cls} {...rest}>
        <Inner variant={variant}>{children}</Inner>
      </a>
    );
  return (
    <Link href={href} className={cls} {...rest}>
      <Inner variant={variant}>{children}</Inner>
    </Link>
  );
}

type BtnProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
} & ComponentProps<'button'>;

export function Button({ variant = 'gold', className = '', children, ...rest }: BtnProps) {
  return (
    <button className={`${base} ${variants[variant]} disabled:opacity-60 ${className}`} {...rest}>
      <Inner variant={variant}>{children}</Inner>
    </button>
  );
}
