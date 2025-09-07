import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

export async function POST(req: NextRequest) {
  const url = new URL(req.url);
  const secret = url.searchParams.get('secret');
  if (secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ message: 'Invalid secret' }, { status: 401 });
  }

  let payload: any = {};
  try { payload = await req.json(); } catch {}
  const slug = payload.slug || url.searchParams.get('slug') || '';

  revalidatePath('/');                     // list
  if (slug) revalidatePath(`/posts/${slug}`); // details
  return NextResponse.json({ revalidated: true, slug: slug || null });
}
