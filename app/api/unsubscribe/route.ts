import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

const APP_URL = process.env.APP_URL || 'https://allerlens.app';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get('id'));
  const email = searchParams.get('email');

  if (!id || !email) {
    return NextResponse.redirect(new URL('/unsubscribe?success=0', APP_URL));
  }

  try {
    await sql`DELETE FROM waitlist WHERE id = ${id} AND email = ${email}`;

    return NextResponse.redirect(new URL('/unsubscribe?success=1', APP_URL));
  } catch (error) {
    console.error('Unsubscribe GET error:', error);
    return NextResponse.redirect(new URL('/unsubscribe?success=0', APP_URL));
  }
}

export async function POST(req: Request) {
  try {
    // Mail apps' one-click unsubscribe posts a form, with the address in the link
    const body = await req.json().catch(() => null);
    const email = body?.email ?? new URL(req.url).searchParams.get('email');

    if (!email) {
      return NextResponse.json({ error: 'Email required' }, { status: 400 });
    }

    await sql`DELETE FROM waitlist WHERE email = ${email}`;

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Unsubscribe POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
