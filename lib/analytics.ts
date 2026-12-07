import { track as vercelTrack } from '@vercel/analytics';

export type AnalyticsEvent = 'click_whatsapp' | 'click_call' | 'submit_devis' | 'use_calculator';

export function track(event: AnalyticsEvent, props?: Record<string, string | number | boolean>) {
  try {
    vercelTrack(event, props);
  } catch {
    // l'analytics ne doit jamais casser l'UI
  }
}
