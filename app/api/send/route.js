import { NextResponse } from 'next/server';
import { identify, consume, withCookie, MAX_MAIL } from '@/lib/limit';
import { clean, cap, hasLink } from '@/lib/clean';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function POST(request) {
  const who = identify(request);
  const b = await request.json().catch(() => ({}));
  const to = String(b.email || '').trim().toLowerCase();
  const from = cap(clean(b.from, 40)), name = cap(clean(b.to, 40));
  const message = String(b.message || '').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, 700);
  const card = String(b.card || '');
  const bad = (error, status = 400) => withCookie(NextResponse.json({ error }, { status }), who);

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(to) || to.length > 120) return bad('Please enter a valid email address.');
  if (message.length < 10 || !from) return bad('Message or name is missing.');
  if (hasLink(message)) return bad('Links are not allowed in the message.');
  const m = card.match(/^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/);
  if (!m || m[1].length > 2_000_000) return bad('The card image is missing or too large.');

  const c = await consume('mail', who.ids, MAX_MAIL);
  if (!c.ok) return withCookie(NextResponse.json({ error: c.busy ? 'Too many emails today. Please try again tomorrow.' : `You have used all ${MAX_MAIL} free emails.`, left: 0 }, { status: 429 }), who);

  const key = process.env.RESEND_API_KEY;
  if (!key) return withCookie(NextResponse.json({ ok: true, demo: true, left: c.left }), who);
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.RESEND_FROM, to: [to], subject: `A Christmas card from ${from}`,
      html: `<div style="font-family:Georgia,serif;max-width:520px;margin:auto;padding:24px;color:#222"><p style="white-space:pre-line;font-size:17px;line-height:1.6">${esc(message)}</p><p style="font-size:17px">- ${esc(from)}</p><p style="color:#888;font-size:12px;margin-top:28px">Your card is attached. This email was sent by ${esc(from)} using Christmas Card Maker. If you were not expecting it, you can ignore it.</p></div>`,
      attachments: [{ filename: 'christmas-card.jpg', content: m[1] }],
    }),
  });
  if (!r.ok) {
    const { refund } = await import('@/lib/limit'); await refund('mail', who.ids);
    return withCookie(NextResponse.json({ error: 'The email could not be sent. You were not charged a try.' }, { status: 502 }), who);
  }
  return withCookie(NextResponse.json({ ok: true, left: c.left }), who);
}
