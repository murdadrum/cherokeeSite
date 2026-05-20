import { createHmac } from 'crypto';
import { revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

const BOARD_TO_TAG: Record<string, string> = {
  [process.env.MONDAY_NEWS_BOARD_ID ?? '']:    'news',
  [process.env.MONDAY_EVENTS_BOARD_ID ?? '']:  'events',
  [process.env.MONDAY_ALERTS_BOARD_ID ?? '']:  'alerts',
};

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature = req.headers.get('x-monday-signature');

  // HMAC validation
  const secret = process.env.MONDAY_WEBHOOK_SECRET ?? '';
  const expected = `sha256=${createHmac('sha256', secret).update(rawBody).digest('hex')}`;

  if (signature !== expected) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(rawBody) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  // Monday.com challenge handshake (required for webhook registration)
  if (body['challenge']) {
    return NextResponse.json({ challenge: body['challenge'] });
  }

  // Determine which board fired and revalidate appropriate tags
  const event = body['event'] as Record<string, unknown> | undefined;
  const boardId = String(event?.['boardId'] ?? '');
  const tag = BOARD_TO_TAG[boardId];

  if (tag) {
    revalidateTag(tag, 'default');
    revalidateTag('homepage', 'default');
  }

  return NextResponse.json({ ok: true });
}
