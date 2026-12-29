'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { CaseStudy } from '@/lib/data';

interface CaseStudyVisualProps {
  slug: CaseStudy['slug'];
}

function BellissimaVisual() {
  const [selectedAmount, setSelectedAmount] = useState(75);
  const [method, setMethod] = useState<'card' | 'bank'>('card');
  const presets = [25, 50, 75, 100, 150];

  return (
    <div className="flex h-full flex-col justify-between gap-4 rounded-xl border border-border bg-surface-subtle p-4 sm:p-5">
      {/* Top bar: browser chrome + 4x100 badge */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="font-mono text-[11px] text-ink-muted">
            vouchers.bellissimabeautyandmassage.ie/order
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Live · 4×100 Lighthouse
        </span>
      </div>

      {/* Interactive mini checkout preview */}
      <div className="rounded-lg border border-border bg-surface p-4 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Gift Voucher Order
            </p>
            <p className="text-sm font-semibold text-ink">
              Bellissima Beauty &amp; Massage
            </p>
          </div>
          <span className="font-mono text-lg font-semibold text-accent">
            €{selectedAmount}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {presets.map((amount) => (
            <button
              key={amount}
              type="button"
              onClick={() => setSelectedAmount(amount)}
              className={[
                'rounded-md border px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer',
                selectedAmount === amount
                  ? 'border-accent bg-accent-soft font-semibold text-accent'
                  : 'border-border bg-bg text-ink-secondary hover:border-border-strong',
              ].join(' ')}
            >
              €{amount}
            </button>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setMethod('card')}
            className={[
              'rounded-md border px-2.5 py-2 text-left transition-colors cursor-pointer',
              method === 'card'
                ? 'border-accent bg-accent-soft'
                : 'border-border bg-bg hover:border-border-strong',
            ].join(' ')}
          >
            <p className="text-xs font-semibold text-ink">Pay by card</p>
            <p className="font-mono text-[10px] text-ink-muted">Stripe · Instant PDF</p>
          </button>
          <button
            type="button"
            onClick={() => setMethod('bank')}
            className={[
              'rounded-md border px-2.5 py-2 text-left transition-colors cursor-pointer',
              method === 'bank'
                ? 'border-accent bg-accent-soft'
                : 'border-border bg-bg hover:border-border-strong',
            ].join(' ')}
          >
            <p className="text-xs font-semibold text-ink">Bank transfer</p>
            <p className="font-mono text-[10px] text-ink-muted">Owner queue · ~1 day</p>
          </button>
        </div>

        <p className="mt-2.5 font-mono text-[11px] text-ink-muted">
          {method === 'card'
            ? `→ Instant €${selectedAmount} PDF + QR code emailed after Stripe webhook`
            : `→ Order queued in NestJS API for owner approval & issuance`}
        </p>
      </div>

      {/* State machine & Lighthouse strip */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface px-3 py-2.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            PostgreSQL Lifecycle
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-1 font-mono text-[10px] text-ink-secondary">
            <span className="rounded bg-surface-subtle px-1.5 py-0.5">ACTIVE</span>
            <span>→</span>
            <span className="rounded bg-accent-soft px-1.5 py-0.5 text-accent">QR POS</span>
            <span>→</span>
            <span className="rounded bg-surface-subtle px-1.5 py-0.5">REDEEMED</span>
            <span>↺</span>
            <span className="rounded bg-surface-subtle px-1.5 py-0.5">REVERSAL</span>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-surface px-3 py-2.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            Salon Site PageSpeed
          </p>
          <div className="mt-1.5 flex items-center justify-between font-mono text-[11px] font-semibold text-accent">
            <span>100 Perf</span>
            <span>100 A11y</span>
            <span>100 BP</span>
            <span>100 SEO</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const insurerSchemas = {
  VHI: {
    fields: ['policyNo: /^VHI-[0-9]{7}$/', 'hospitalCode: required', 'procedureCode: Irish-Schedule-A'],
    auth: 'Dual-Axios CSRF + Session Timeout',
  },
  Laya: {
    fields: ['memberId: /^[A-Z0-9]{9}$/', 'preAuthRef: optional(inpatient)', 'consultantIMC: 6 digits'],
    auth: 'Dual-Axios CSRF + Session Timeout',
  },
  IrishLife: {
    fields: ['policyRef: /^ILH-[0-9]{6}$/', 'planTier: enum(1..4)', 'billingDate: ISO <= today'],
    auth: 'Dual-Axios CSRF + Session Timeout',
  },
} as const;

function MedservVisual() {
  const [provider, setProvider] = useState<keyof typeof insurerSchemas>('VHI');
  const active = insurerSchemas[provider];

  return (
    <div className="flex h-full flex-col justify-between gap-4 rounded-xl border border-border bg-surface-subtle p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-ink-muted">
          RCM Architecture · Dynamic Zod Validator
        </span>
        <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary">
          1 Reusable Form · N Providers
        </span>
      </div>

      {/* Interactive Provider Switcher */}
      <div className="rounded-lg border border-border bg-surface p-4 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            Select Insurer Schema
          </p>
          <span className="font-mono text-[10px] text-accent">zod.discriminatedUnion</span>
        </div>

        <div className="mt-2.5 flex gap-1.5">
          {(Object.keys(insurerSchemas) as Array<keyof typeof insurerSchemas>).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setProvider(key)}
              className={[
                'rounded-md border px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer',
                provider === key
                  ? 'border-accent bg-accent-soft font-semibold text-accent'
                  : 'border-border bg-bg text-ink-secondary hover:border-border-strong',
              ].join(' ')}
            >
              {key}
            </button>
          ))}
        </div>

        <div className="mt-3 space-y-1.5 rounded-md border border-border bg-bg p-3 font-mono text-[11px] text-ink-secondary">
          {active.fields.map((line) => (
            <div key={line} className="flex items-center gap-2">
              <span className="text-accent">✓</span>
              <span className="truncate">{line}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Production tooling strip */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface px-3 py-2.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            Shipped Production Tools
          </p>
          <p className="mt-1 text-xs font-medium text-ink">
            Vue + Laravel Bulk Pricing · PHP CSV Validator
          </p>
        </div>
        <div className="rounded-lg border border-border bg-surface px-3 py-2.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            Auth &amp; Reliability
          </p>
          <p className="mt-1 text-xs font-medium text-ink">
            {active.auth}
          </p>
        </div>
      </div>
    </div>
  );
}

function SlatkoVisual() {
  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-xl border border-border bg-surface-subtle p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-ink-muted">
          slatkoifino.com + Admin PWA
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Live · Daily Traffic
        </span>
      </div>

      <div className="relative overflow-hidden rounded-lg border border-border bg-surface">
        <Image
          src="/images/projects/SlatkoIFino/slatkoifino-cover.webp"
          alt="Slatko i Fino desktop recipe website and mobile Admin PWA notebook scanner"
          width={960}
          height={640}
          className="h-auto w-full object-cover"
          sizes="(max-width: 1024px) 100vw, 48vw"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-surface px-3 py-2 font-mono text-[11px] text-ink-secondary">
        <span>Photo Upload (≤6 pages)</span>
        <span className="text-accent">→</span>
        <span>NestJS + JWT</span>
        <span className="text-accent">→</span>
        <span>Gemini API</span>
        <span className="text-accent">→</span>
        <span>Strapi Draft</span>
      </div>
    </div>
  );
}

export default function CaseStudyVisual({ slug }: CaseStudyVisualProps) {
  if (slug === 'bellissima-voucher-platform') return <BellissimaVisual />;
  if (slug === 'medserv-rcm-portal') return <MedservVisual />;
  return <SlatkoVisual />;
}
