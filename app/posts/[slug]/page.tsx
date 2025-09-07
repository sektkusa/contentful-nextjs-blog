import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import { fetchPostSlugs, fetchPostBySlug } from '@/lib/api';

export const revalidate = Number(process.env.REVALIDATE_SECONDS || 60); // ISR for details

export async function generateStaticParams() {
  const slugs = await fetchPostSlugs();          // prebuild known posts
  return slugs.map((slug) => ({ slug }));
  // (optional) If you have tons of posts, return [] and rely on ISR + dynamic params.
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await fetchPostBySlug(params.slug);
  if (!post?.fields) return notFound();
  const f = post.fields;
  const img = f.coverImage?.fields?.file;

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link href="/" className="underline">← Back</Link>
      <h1 className="text-3xl font-bold mt-4">{f.title}</h1>

      {img && (
        <div className="my-6">
          <Image
            src={'https:' + img.url}
            alt={f.title || 'cover'}
            width={img.details?.image?.width || 1200}
            height={img.details?.image?.height || 630}
            style={{ width: '100%', height: 'auto' }}
            priority
          />
        </div>
      )}

      <article className="prose">{documentToReactComponents(f.content)}</article>
    </main>
  );
}
