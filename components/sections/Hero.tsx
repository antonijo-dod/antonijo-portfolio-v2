import Link from 'next/link';
import { cvPath, email, location } from '@/lib/config';

const proofPoints = [
  { value: '4 × 100', label: 'Lighthouse score (Mobile & Desktop, Bellissima)' },
  { value: '8+ yrs', label: 'Shipping production web & full-stack apps' },
  { value: '3+ yrs', label: 'Full-time remote product team at Medserv' },
  { value: 'End-to-End', label: 'React · Next.js · TypeScript · NestJS · PostgreSQL' },
];

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 sm:pt-24 sm:pb-24">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-3.5 py-1.5 font-mono text-xs font-medium text-accent">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span>Open to Remote &amp; Hybrid Roles · Ireland &amp; EU</span>
        </div>

        <h1 className="mt-7 text-4xl font-semibold tracking-tight text-ink sm:text-6xl sm:leading-[1.06]">
          Antonijo Dod
          <span className="mt-2 block text-ink-secondary">
            Full-Stack Engineer who cares about real business outcomes.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          I build fast, conversion-focused web products end to end—from Figma and
          TypeScript interfaces to NestJS APIs, PostgreSQL schemas, automated test
          suites, and self-hosted CI/CD. Based in Ireland, happiest on product-minded
          teams where engineering directly moves the needle for users.
        </p>

        <p className="mt-3 font-mono text-xs text-ink-muted">{location}</p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link
            href="#work"
            className="inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
          >
            <span>View Selected Work</span>
            <span aria-hidden="true">↓</span>
          </Link>

          <a
            href={cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            <span>Download CV</span>
          </a>

          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
          >
            <span>{email}</span>
          </a>
        </div>
      </div>

      {/* Proof Bar */}
      <div className="mt-14 grid grid-cols-1 gap-3 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
        {proofPoints.map((item) => (
          <div
            key={item.value}
            className="rounded-xl border border-border bg-surface px-4 py-4"
          >
            <p className="font-mono text-xl font-semibold tracking-tight text-ink">
              {item.value}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
