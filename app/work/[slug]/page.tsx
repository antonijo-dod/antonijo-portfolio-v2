import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { caseStudies, getCaseStudyBySlug } from '@/lib/data';
import CaseStudyVisual from '@/components/CaseStudyVisual';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};

  return {
    title: study.title,
    description: study.summary,
    openGraph: {
      title: `${study.title} | Antonijo Dod`,
      description: study.summary,
      type: 'article',
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const currentIdx = caseStudies.findIndex((s) => s.slug === study.slug);
  const nextStudy = caseStudies[(currentIdx + 1) % caseStudies.length];

  return (
    <main className="mx-auto max-w-4xl px-5 pt-12 pb-24 sm:px-8 sm:pt-16">
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 font-mono text-xs font-medium text-ink-muted transition-colors hover:text-accent"
      >
        <span aria-hidden="true">←</span>
        <span>Back to Selected Work</span>
      </Link>

      {/* Header */}
      <header className="mt-8 border-b border-border pb-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-accent">
          <span>{study.eyebrow}</span>
          <span className="text-ink-muted">·</span>
          <span className="text-ink-muted">{study.period}</span>
          <span className="text-ink-muted">·</span>
          <span className="text-ink-muted">{study.role}</span>
        </div>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
          {study.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
          {study.subtitle}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {study.liveUrl && (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-xs font-medium text-bg transition-opacity hover:opacity-90"
            >
              <span>{study.liveLabel ?? 'Visit Live Site'}</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {study.secondaryLiveUrl && (
            <a
              href={study.secondaryLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-ink"
            >
              <span>{study.secondaryLiveLabel}</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {study.githubUrl && (
            <a
              href={study.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-4 py-2.5 font-mono text-xs text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
            >
              <span>Source on GitHub ↗</span>
            </a>
          )}
        </div>
      </header>

      {/* Metrics Strip */}
      <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {study.metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-border bg-surface p-4"
          >
            <p className="font-mono text-lg font-semibold text-ink sm:text-xl">
              {metric.value}
            </p>
            <p className="mt-1 text-xs text-ink-muted">{metric.label}</p>
          </div>
        ))}
      </section>

      {/* Interactive / Real Visual */}
      <section className="mt-8">
        <CaseStudyVisual slug={study.slug} />
      </section>

      {study.honestNote && (
        <div className="mt-8 rounded-xl border border-border bg-surface-subtle p-4 text-xs leading-relaxed text-ink-secondary">
          <span className="font-mono font-semibold uppercase tracking-wider text-ink">
            Context:{' '}
          </span>
          {study.honestNote}
        </div>
      )}

      {/* Problem & Solution */}
      <section className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            01 · The Problem
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {study.problem}
          </p>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            02 · The Solution
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {study.solution}
          </p>
        </div>
      </section>

      {/* System Architecture */}
      <section className="mt-14 border-t border-border pt-12">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          03 · System Architecture
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
          How it is built under the hood
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {study.architecture.map((block) => (
            <div
              key={block.title}
              className="surface-card rounded-xl p-5"
            >
              <h3 className="text-base font-semibold tracking-tight text-ink">
                {block.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {block.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Key Engineering Decisions */}
      <section className="mt-14 border-t border-border pt-12">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          04 · Key Engineering Decisions
        </p>
        <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
          {study.engineeringDecisions.map((decision) => (
            <li key={decision} className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{decision}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Outcomes & Stack */}
      <section className="mt-14 grid grid-cols-1 gap-8 border-t border-border pt-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            05 · Outcomes
          </p>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {study.results.map((result) => (
              <li key={result} className="flex items-start gap-2.5">
                <span className="mt-0.5 font-mono text-accent">✓</span>
                <span>{result}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Tech Stack
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {study.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-ink-secondary"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Next Case Study */}
      <nav
        aria-label="Next case study"
        className="mt-16 border-t border-border pt-10"
      >
        <Link
          href={`/work/${nextStudy.slug}`}
          className="surface-card group flex flex-col justify-between gap-4 rounded-2xl p-6 transition-colors hover:border-border-strong sm:flex-row sm:items-center"
        >
          <div>
            <p className="font-mono text-xs text-ink-muted">Next Case Study</p>
            <p className="mt-1 text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">
              {nextStudy.title}
            </p>
            <p className="mt-1 text-xs text-ink-secondary">
              {nextStudy.subtitle}
            </p>
          </div>
          <span className="font-mono text-sm font-medium text-accent">
            Read →
          </span>
        </Link>
      </nav>
    </main>
  );
}
