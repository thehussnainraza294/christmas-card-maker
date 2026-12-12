import { NextResponse } from 'next/server';
import { identify, remaining, withCookie, MAX_GEN } from '@/lib/limit';
export async function GET(request) {
  const who = identify(request);
  const res = NextResponse.json({ generations: await remaining('gen', who.ids, MAX_GEN) });
  return withCookie(res, who);
}
