import Link from 'next/link';
import { cvPath, email, siteName, socialMedia } from '@/lib/config';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 pb-14 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:pb-10">
        <div>
          <p className="text-sm font-medium text-ink">
            {siteName} · Full-Stack Engineer
          </p>
          <p className="mt-1 font-mono text-xs text-ink-muted">
            Built with Next.js, TypeScript &amp; Tailwind CSS · Co. Cavan, Ireland
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-secondary">
          <a
            href={`mailto:${email}`}
            className="transition-colors hover:text-accent"
          >
            {email}
          </a>
          {socialMedia.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              {item.name}
            </a>
          ))}
          <a
            href={cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            CV (PDF)
          </a>
          <Link href="/archive" className="transition-colors hover:text-accent">
            Archive
          </Link>
        </div>
      </div>
    </footer>
  );
}
