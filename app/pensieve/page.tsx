import Link from 'next/link';
import type { Metadata } from 'next';
import { getMarkdownFiles } from '@/lib/markdown';

export const metadata: Metadata = {
  title: 'Notes',
  description: 'Technical notes and troubleshooting logs by Antonijo Dod.',
};

export default function Pensieve() {
  const posts = getMarkdownFiles('posts').sort((a, b) => {
    const dateA = new Date(String(a.date ?? 0)).getTime();
    const dateB = new Date(String(b.date ?? 0)).getTime();
    return dateB - dateA;
  });

  return (
    <main className="mx-auto max-w-4xl px-5 pt-12 pb-24 sm:px-8 sm:pt-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-xs font-medium text-ink-muted transition-colors hover:text-accent"
      >
        <span aria-hidden="true">←</span>
        <span>Back to Antonijo Dod</span>
      </Link>

      <header className="mt-8">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          Notes Archive
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
          Technical Notes
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
          Older debugging write-ups and development notes kept online for reference.
        </p>
      </header>

      <ul className="mt-10 divide-y divide-border border-t border-b border-border">
        {posts.map((post) => {
          const tags = post.tags as string[] | undefined;
          const title = String(post.title ?? post.slug);
          const dateStr = post.date
            ? new Date(String(post.date)).toLocaleDateString('en-IE', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })
            : '';

          return (
            <li key={post.slug} className="py-6">
              <Link href={`/pensieve/${post.slug}`} className="group block">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
                    {title}
                  </h2>
                  <span className="font-mono text-xs text-ink-muted">
                    {dateStr}
                  </span>
                </div>

                {tags && tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
