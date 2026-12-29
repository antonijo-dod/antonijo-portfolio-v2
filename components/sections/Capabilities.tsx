import Image from 'next/image';
import { capabilities } from '@/lib/data';

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="mx-auto max-w-6xl border-t border-border px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          Capabilities &amp; Approach
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Core stack &amp; how I work
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
          Focused on technologies I use in production every day—no buzzword padding,
          just reliable tools for shipping fast, maintainable software.
        </p>
      </div>

      {/* 4-column Capability Grid */}
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((group) => (
          <div
            key={group.title}
            className="surface-card flex flex-col rounded-2xl p-5"
          >
            <h3 className="text-base font-semibold tracking-tight text-ink">
              {group.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
              {group.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-border bg-bg px-2 py-1 font-mono text-[11px] text-ink-secondary"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Brief Human About Card */}
      <div className="surface-card mt-10 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border border-border bg-surface-subtle ring-4 ring-surface-subtle sm:h-24 sm:w-24">
            <Image
              src="/images/antonijo-avatar.jpg"
              alt="Antonijo Dod"
              width={100}
              height={100}
              unoptimized
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              About
            </p>
            <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
              I like owning the whole problem—from user click to database row.
            </h3>
            <p className="mt-1 font-mono text-xs text-ink-muted">
              Antonijo Dod · Ballyconnell, Co. Cavan, Ireland
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-6 md:grid-cols-2 md:gap-8">
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            I&apos;m originally from Croatia and now based in Ballyconnell, Co. Cavan,
            Ireland. What excites me most about software isn&apos;t just writing clean
            code—it&apos;s seeing real people book a service, buy a voucher, or save
            hours on a messy workflow because of something I built and tuned.
          </p>
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            Whether collaborating in a remote engineering team with designers and
            product managers or shipping an independent product from scratch, I care
            about clear communication, honest trade-offs, fast performance, and leaving
            every codebase cleaner than I found it.
          </p>
        </div>
      </div>
    </section>
  );
}
