import { NextResponse } from 'next/server';
import { identify, remaining, withCookie, MAX_GEN, MAX_MAIL } from '@/lib/limit';
export async function GET(request) {
  const who = identify(request);
  const res = NextResponse.json({ generations: await remaining('gen', who.ids, MAX_GEN), emails: await remaining('mail', who.ids, MAX_MAIL) });
  return withCookie(res, who);
}
