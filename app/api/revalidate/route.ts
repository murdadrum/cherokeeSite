import { revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

const VALID_TAGS = ['news', 'events', 'alerts', 'homepage'] as const;

export async function POST(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  const token = process.env.REVALIDATE_SECRET;

  if (!token || authHeader !== `Bearer ${token}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body: { tag?: string } = {};
  try {
    body = (await req.json()) as { tag?: string };
  } catch {
    // revalidate all tags if no body
  }

  const tagsToRevalidate =
    body.tag && VALID_TAGS.includes(body.tag as (typeof VALID_TAGS)[number])
      ? [body.tag as (typeof VALID_TAGS)[number]]
      : [...VALID_TAGS];

  tagsToRevalidate.forEach((tag) => revalidateTag(tag, 'default'));

  return NextResponse.json({
    ok: true,
    revalidated: tagsToRevalidate,
    timestamp: new Date().toISOString(),
  });
}
