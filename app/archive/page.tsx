import Link from 'next/link';
import type { Metadata } from 'next';
import { archiveProjects } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Archive',
  description:
    'Selected production platforms, client web applications, and earlier projects built by Antonijo Dod.',
};

export default function ArchivePage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pt-12 pb-24 sm:px-8 sm:pt-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-mono text-xs font-medium text-ink-muted transition-colors hover:text-accent"
      >
        <span aria-hidden="true">←</span>
        <span>Back to Antonijo Dod</span>
      </Link>

      <header className="mt-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          Project Archive
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
          All shipped work
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
          From recent full-stack commerce and healthcare engineering systems back to
          earlier client apps and agency sites.
        </p>
      </header>

      <div className="surface-card mt-10 overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[600px] border-collapse text-left">
          <thead>
            <tr className="border-b border-border font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              <th className="py-3.5 pl-5 pr-4">Year</th>
              <th className="px-4 py-3.5">Project</th>
              <th className="hidden px-4 py-3.5 md:table-cell">Built with</th>
              <th className="py-3.5 pl-4 pr-5 text-right">Links</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-sm">
            {archiveProjects.map((project) => (
              <tr
                key={`${project.year}-${project.title}`}
                className="transition-colors hover:bg-surface-subtle/60"
              >
                <td className="py-4 pl-5 pr-4 align-top font-mono text-xs text-accent whitespace-nowrap">
                  {project.year}
                </td>
                <td className="px-4 py-4 align-top">
                  <div className="font-semibold text-ink">
                    {project.caseStudySlug ? (
                      <Link
                        href={`/work/${project.caseStudySlug}`}
                        className="transition-colors hover:text-accent"
                      >
                        {project.title}
                      </Link>
                    ) : (
                      project.title
                    )}
                  </div>
                  <p className="mt-0.5 font-mono text-xs text-ink-muted">
                    {project.category}
                  </p>
                  {project.note && (
                    <p className="mt-1 text-xs text-ink-secondary">
                      {project.note}
                    </p>
                  )}
                </td>
                <td className="hidden px-4 py-4 align-top md:table-cell">
                  <div className="flex flex-wrap gap-1.5">
                    {project.builtWith.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-border bg-bg px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="py-4 pl-4 pr-5 align-top text-right whitespace-nowrap">
                  <div className="inline-flex items-center justify-end gap-3 font-mono text-xs">
                    {project.caseStudySlug && (
                      <Link
                        href={`/work/${project.caseStudySlug}`}
                        className="font-medium text-accent hover:underline underline-offset-4"
                      >
                        Case Study
                      </Link>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-secondary transition-colors hover:text-ink"
                      >
                        Live ↗
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-muted transition-colors hover:text-ink"
                      >
                        Code ↗
                      </a>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
