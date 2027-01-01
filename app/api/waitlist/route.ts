import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';
import crypto from 'crypto';
import { Resend } from 'resend';
import { render } from '@react-email/render';
import ConfirmWaitlist from '@/emails/ConfirmWaitlist';

const resend = new Resend(process.env.RESEND_API_KEY!);
const APP_URL = process.env.APP_URL || 'https://allerlens.app';
const TOKEN_MS = 1000 * 60 * 60 * 48;
const RESEND_AFTER_MS = 1000 * 60 * 60;

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
  }
  // Hidden field that only bots fill in
  if (body.website) return NextResponse.json({ ok: true });

  try {
    const existing = await sql`
      SELECT id, status, token_expires FROM waitlist WHERE lower(email) = ${email} LIMIT 1
    ` as any[];

    const row = existing[0];
    // Already confirmed, or a link went out within the last hour: do not send another
    const recentlySent =
      row?.status === 'pending' &&
      row.token_expires &&
      new Date(row.token_expires).getTime() - Date.now() > TOKEN_MS - RESEND_AFTER_MS;
    if (row?.status === 'subscribed' || recentlySent) return NextResponse.json({ ok: true });

    const token = crypto.randomBytes(24).toString('base64url');
    const expires = new Date(Date.now() + TOKEN_MS);

    let id: number;
    if (row) {
      id = row.id;
      await sql`
        UPDATE waitlist SET status = 'pending', confirm_token = ${token}, token_expires = ${expires} WHERE id = ${id}
      `;
    } else {
      const rows = await sql`
        INSERT INTO waitlist (email, status, confirm_token, token_expires)
        VALUES (${email}, 'pending', ${token}, ${expires})
        RETURNING id
      ` as any[];
      id = rows[0].id;
    }

    const confirmUrl = `${APP_URL}/api/waitlist/confirm?id=${id}&token=${encodeURIComponent(token)}`;
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM!,
      to: email,
      replyTo: process.env.RESEND_REPLY_TO,
      subject: 'Confirm your AllerLens sign-up',
      html: await render(ConfirmWaitlist({ confirmUrl })),
      text: `Please confirm you want to join the AllerLens waitlist.\n\nConfirm: ${confirmUrl}\n\nIf you didn't ask for this, ignore this email.`,
      headers: { 'List-Id': 'AllerLens <waitlist.allerlens.app>' },
    });
    if (error) {
      console.error('Confirmation email failed:', error);
      // Let the next try send again
      await sql`UPDATE waitlist SET token_expires = NULL WHERE id = ${id}`;
      return NextResponse.json({ error: 'Could not send the email' }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Waitlist API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
