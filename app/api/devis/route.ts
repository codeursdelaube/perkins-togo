import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { quoteSchema, quoteToText, poleLabel } from '@/lib/quote';

export const runtime = 'nodejs';

// Limitation de débit simple, en mémoire (par instance). 5 demandes / 10 min / IP.
const WINDOW = 10 * 60 * 1000;
const MAX = 5;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX;
}

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  if (limited(ip)) {
    return NextResponse.json(
      { ok: false, error: 'Trop de demandes. Réessayez dans quelques minutes.' },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Requête invalide' }, { status: 400 });
  }

  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Formulaire incomplet', issues: parsed.error.flatten() },
      { status: 400 },
    );
  }
  const q = parsed.data;

  // Robot : on répond « ok » sans rien envoyer
  if (q.website) return NextResponse.json({ ok: true });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;
  const from = process.env.QUOTE_FROM_EMAIL;
  if (!key || !to || !from) {
    console.error('[devis] RESEND_API_KEY, QUOTE_TO_EMAIL ou QUOTE_FROM_EMAIL manquant');
    if (process.env.NODE_ENV !== 'production') {
      console.info('[devis] (dev) demande reçue :\n' + quoteToText(q));
      return NextResponse.json({ ok: true, dev: true });
    }
    return NextResponse.json(
      {
        ok: false,
        error: 'Service momentanément indisponible. Appelez-nous ou écrivez-nous sur WhatsApp.',
      },
      { status: 503 },
    );
  }

  try {
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from,
      to,
      subject: `Demande de devis — ${poleLabel(q.pole)} — ${q.name}`,
      text: quoteToText(q),
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('[devis] envoi impossible', e);
    return NextResponse.json(
      { ok: false, error: 'Envoi impossible. Appelez-nous ou écrivez-nous sur WhatsApp.' },
      { status: 502 },
    );
  }
}
