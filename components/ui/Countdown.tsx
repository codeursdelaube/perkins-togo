'use client';

import { useNow } from '@/lib/useNow';

export function Countdown({ to, from }: { to: string; from?: string }) {
  const now = useNow(1000);
  if (now === null) return <span className="tabular-nums opacity-0">--</span>;
  if (from && new Date(from).getTime() <= now && now <= new Date(to).getTime())
    return <span className="font-semibold text-promo">En ce moment</span>;
  const target = new Date(from ?? to).getTime();
  const diff = Math.max(0, target - now);
  const d = Math.floor(diff / 86_400_000);
  const h = Math.floor((diff % 86_400_000) / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  const s = Math.floor((diff % 60_000) / 1000);
  const cells: [number, string][] = [
    [d, 'j'],
    [h, 'h'],
    [m, 'min'],
    [s, 's'],
  ];
  return (
    <span
      className="inline-flex gap-3 tabular-nums"
      aria-label={`Dans ${d} jours ${h} heures ${m} minutes`}
    >
      {cells.map(([v, u]) => (
        <span key={u} className="flex items-baseline gap-0.5">
          <span className="text-2xl font-extrabold">{String(v).padStart(2, '0')}</span>
          <span className="text-xs opacity-70">{u}</span>
        </span>
      ))}
    </span>
  );
}
