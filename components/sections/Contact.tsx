'use client';

import { useState } from 'react';
import { cvPath, email, socialMedia } from '@/lib/config';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl border-t border-border px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="surface-card rounded-2xl p-7 sm:p-12">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            Get in Touch
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Hiring a product-minded Full-Stack Engineer?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
            I&apos;m actively looking for a full-time remote or light-hybrid role in
            Ireland or across the EU where I can take end-to-end ownership of React,
            Next.js, TypeScript, and Node.js / NestJS systems. If your team values
            craft, speed, and real business impact, I&apos;d love to talk.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              <span>Email {email}</span>
              <span aria-hidden="true">→</span>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-4 py-3 font-mono text-xs font-medium text-ink transition-colors hover:border-ink cursor-pointer"
            >
              {copied ? 'Copied!' : 'Copy email'}
            </button>

            <a
              href={cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-4 py-3 text-sm font-medium text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
            >
              <span>Download CV (PDF)</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-border pt-6 text-sm text-ink-secondary">
            {socialMedia.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs transition-colors hover:text-accent"
              >
                {item.name} ↗
              </a>
            ))}
          </div>

          <p className="mt-6 text-xs leading-relaxed text-ink-muted">
            Also open to select local business websites and custom web tools via warm
            referral.
          </p>
        </div>
      </div>
    </section>
  );
}
