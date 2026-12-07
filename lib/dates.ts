import type { EventItem, Promo } from '@/content/types';

export const TZ = 'Africa/Lome';

const toMs = (iso: string) => new Date(iso).getTime();

export const isActive = (p: { start: string; end: string }, now = Date.now()) =>
  toMs(p.start) <= now && now <= toMs(p.end);

export const isUpcoming = (e: EventItem, now = Date.now()) => toMs(e.end) >= now;

export const activePromos = (list: Promo[], now = Date.now()) =>
  list.filter((p) => isActive(p, now));

export function splitEvents(list: EventItem[], now = Date.now()) {
  const sorted = [...list].sort((a, b) => toMs(a.start) - toMs(b.start));
  return {
    upcoming: sorted.filter((e) => isUpcoming(e, now)),
    past: sorted.filter((e) => !isUpcoming(e, now)).reverse(),
  };
}

export function formatDate(iso: string, withTime = false) {
  return new Intl.DateTimeFormat('fr-FR', {
    timeZone: TZ,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  }).format(new Date(iso));
}

export function formatRange(start: string, end: string) {
  const s = formatDate(start);
  const e = formatDate(end);
  return s === e ? formatDate(start, true) : `du ${s} au ${e}`;
}
