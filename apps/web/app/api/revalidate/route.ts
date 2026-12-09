import { revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { isValidSignature, SIGNATURE_HEADER_NAME } from '@sanity/webhook';

// Called by a Sanity webhook (projection `{ _type }`) whenever content is published or deleted.
// Each document type maps 1:1 to a cache tag, e.g. "project" → getProjects in lib/content.ts.
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json({ error: 'Revalidation is not configured' }, { status: 500 });
  }

  // The signature covers the raw body, so read it as text before parsing.
  const body = await req.text();
  const signature = req.headers.get(SIGNATURE_HEADER_NAME) ?? '';
  if (!(await isValidSignature(body, signature, secret))) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const { _type: type } = JSON.parse(body) as { _type?: string };
  if (!type) {
    return NextResponse.json({ error: 'Missing _type' }, { status: 400 });
  }

  // 'max': stale-while-revalidate — visitors never wait for the refetch.
  revalidateTag(type, 'max');
  return NextResponse.json({ revalidated: type });
}
