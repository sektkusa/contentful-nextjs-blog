import Image from 'next/image';
import Link from 'next/link';
import { fetchPosts } from '@/lib/api';

export const revalidate = Number(process.env.REVALIDATE_SECONDS || 60); // ISR

export default async function Home() {
  const posts = await fetchPosts(); // server component data fetch
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-3xl font-bold mb-6">Blog</h1>
      <ul className="space-y-8">
        {posts.map((p: any) => {
          const f = p?.fields || {};
          const img = f.coverImage?.fields?.file;
          return (
            <li key={p?.sys?.id || f.slug} className="border-b pb-6">
              {img && (
                <Image
                  src={'https:' + img.url}
                  alt={f.title || 'cover'}
                  width={img.details?.image?.width || 1200}
                  height={img.details?.image?.height || 630}
                  style={{ width: '100%', height: 'auto' }}
                />
              )}
              <h2 className="text-2xl font-semibold mt-3">
                <Link href={`/posts/${f.slug}`}>{f.title}</Link>
              </h2>
              {f.excerpt && <p className="mt-2 text-gray-600">{f.excerpt}</p>}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
