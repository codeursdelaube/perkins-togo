import type { FaqItem } from '@/content/types';

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
            {f.q}
            <span
              aria-hidden
              className="text-2xl text-gold-dark transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-3xl text-ink/80">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
