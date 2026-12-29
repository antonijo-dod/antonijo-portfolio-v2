import { experience } from '@/lib/data';

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl border-t border-border px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          Experience
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Where I&apos;ve shipped
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
          Over 8 years across product teams, independent builds, and client engagements—growing
          from IT support and agency sites into full-stack TypeScript engineering.
        </p>
      </div>

      <div className="mt-12 divide-y divide-border border-t border-b border-border">
        {experience.map((job) => (
          <div
            key={`${job.company}-${job.period}`}
            className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:gap-8"
          >
            {/* Left: Period & Location */}
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium text-accent">
                {job.period}
              </p>
              <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-ink">
                {job.role}
              </h3>
              <p className="mt-1 text-sm font-medium text-ink-secondary">
                {job.companyUrl ? (
                  <a
                    href={job.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {job.company} ↗
                  </a>
                ) : (
                  job.company
                )}
              </p>
              <p className="mt-1 font-mono text-xs text-ink-muted">
                {job.location}
              </p>
            </div>

            {/* Right: Summary, Bullets & Stack */}
            <div className="lg:col-span-8">
              <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                {job.summary}
              </p>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                {job.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {job.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
