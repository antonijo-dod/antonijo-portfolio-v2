import Link from 'next/link';
import type { Metadata } from 'next';
import { getMarkdownFiles } from '@/lib/markdown';

interface PageProps {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  const posts = getMarkdownFiles('posts');
  const tags = new Set<string>();
  posts.forEach((post) => {
    const postTags = post.tags as string[] | undefined;
    postTags?.forEach((t) => tags.add(t.toLowerCase()));
  });
  return Array.from(tags).map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tag } = await params;
  return { title: `#${tag}` };
}

export default async function TagPage({ params }: PageProps) {
  const { tag } = await params;

  const allPosts = getMarkdownFiles('posts').sort((a, b) => {
    const dateA = new Date(String(a.date ?? 0)).getTime();
    const dateB = new Date(String(b.date ?? 0)).getTime();
    return dateB - dateA;
  });

  const posts = allPosts.filter((post) => {
    const tags = post.tags as string[] | undefined;
    return tags?.some((t) => t.toLowerCase() === tag);
  });

  return (
    <main className="mx-auto max-w-4xl px-5 pt-12 pb-24 sm:px-8 sm:pt-16">
      <Link
        href="/pensieve"
        className="inline-flex items-center gap-2 font-mono text-xs font-medium text-ink-muted transition-colors hover:text-accent"
      >
        <span aria-hidden="true">←</span>
        <span>Back to Notes</span>
      </Link>

      <h1 className="mt-8 font-mono text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        <span className="text-accent">#</span>
        {tag}
      </h1>

      <ul className="mt-8 divide-y divide-border border-t border-b border-border">
        {posts.map((post) => {
          const dateStr = post.date
            ? new Date(String(post.date)).toLocaleDateString('en-IE', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })
            : '';

          return (
            <li key={post.slug} className="py-5">
              <Link
                href={`/pensieve/${post.slug}`}
                className="group flex flex-wrap items-baseline justify-between gap-2"
              >
                <h2 className="text-lg font-semibold text-ink transition-colors group-hover:text-accent">
                  {String(post.title ?? post.slug)}
                </h2>
                <span className="font-mono text-xs text-ink-muted">{dateStr}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
