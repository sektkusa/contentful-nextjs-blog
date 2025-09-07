import { cda } from './contentful';
const POST = 'post';

export async function fetchPosts() {
  const res = await cda.getEntries({
    content_type: POST,
    order: '-fields.publishedDate',
  });
  return res.items;
}

export async function fetchPostSlugs() {
  const res = await cda.getEntries({
    content_type: POST,
    select: 'fields.slug',
  });
  return res.items.map((i: any) => i.fields.slug as string);
}

export async function fetchPostBySlug(slug: string) {
  const res = await cda.getEntries({
    content_type: POST,
    'fields.slug': slug,
    limit: 1,
  });
  return res.items[0] ?? null;
}
