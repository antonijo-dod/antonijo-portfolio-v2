import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllSlugs, getMarkdownBySlug } from '@/lib/markdown';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs('posts');
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getMarkdownBySlug('posts', slug);
  if (!post) return {};
  return {
    title: String(post.title ?? slug),
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getMarkdownBySlug('posts', slug);

  if (!post) notFound();

  const tags = post.tags as string[] | undefined;
  const dateStr = post.date
    ? new Date(String(post.date)).toLocaleDateString('en-IE', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  return (
    <main className="mx-auto max-w-3xl px-5 pt-12 pb-24 sm:px-8 sm:pt-16">
      <Link
        href="/pensieve"
        className="inline-flex items-center gap-2 font-mono text-xs font-medium text-ink-muted transition-colors hover:text-accent"
      >
        <span aria-hidden="true">←</span>
        <span>Back to Notes</span>
      </Link>

      <header className="mt-8 border-b border-border pb-8">
        <p className="font-mono text-xs text-ink-muted">{dateStr}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {String(post.title ?? slug)}
        </h1>

        {tags && tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Link
                key={tag}
                href={`/pensieve/tags/${tag.toLowerCase()}`}
                className="rounded border border-border bg-surface px-2.5 py-0.5 font-mono text-xs text-accent transition-colors hover:border-accent"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </header>

      <article
        className="prose-editorial mt-10"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </main>
  );
}
