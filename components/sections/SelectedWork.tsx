import Link from 'next/link';
import { caseStudies } from '@/lib/data';
import CaseStudyVisual from '@/components/CaseStudyVisual';

export default function SelectedWork() {
  return (
    <section
      id="work"
      className="mx-auto max-w-6xl border-t border-border px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Selected Work
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Production systems &amp; case studies
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            Three projects that best show how I work: real commercial outcomes on the
            surface, and clean architecture, validation, and testing underneath.
          </p>
        </div>

        <Link
          href="/archive"
          className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-medium text-ink-secondary transition-colors hover:text-accent"
        >
          <span>Full project archive</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="mt-12 space-y-10">
        {caseStudies.map((study, idx) => (
          <article
            key={study.slug}
            className="surface-card overflow-hidden rounded-2xl p-5 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              {/* Left / Copy Column */}
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
                  <span className="text-accent">0{idx + 1}</span>
                  <span>·</span>
                  <span>{study.eyebrow}</span>
                </div>

                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
                  <Link
                    href={`/work/${study.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {study.title}
                  </Link>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {study.summary}
                </p>

                {/* Outcome callout */}
                <div className="mt-5 rounded-xl border border-border bg-surface-subtle/70 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Business Impact
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink">
                    {study.businessOutcome}
                  </p>
                </div>

                {/* Key Engineering Highlights */}
                <ul className="mt-5 space-y-2 text-sm text-ink-secondary">
                  {study.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {study.honestNote && (
                  <p className="mt-4 text-xs italic leading-relaxed text-ink-muted">
                    {study.honestNote}
                  </p>
                )}

                {/* Stack Pills */}
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {study.stack.slice(0, 8).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-bg px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/work/${study.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-xs font-medium text-bg transition-opacity hover:opacity-90"
                  >
                    <span>Read Architecture Case Study</span>
                    <span aria-hidden="true">→</span>
                  </Link>

                  {study.liveUrl && (
                    <a
                      href={study.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3.5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-ink"
                    >
                      <span>{study.liveLabel ?? 'Live Site'}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}

                  {study.secondaryLiveUrl && (
                    <a
                      href={study.secondaryLiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-bg px-3.5 py-2.5 text-xs font-medium text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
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
                      className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-mono text-ink-muted transition-colors hover:text-accent"
                    >
                      <span>GitHub ↗</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right / Visual Column */}
              <div className="lg:col-span-6">
                <CaseStudyVisual slug={study.slug} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
