import { ImageResponse } from 'next/og';

export const alt = 'Antonijo Dod — Full-Stack Engineer (React, Next.js, TypeScript, NestJS)';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0c0d0f',
          color: '#f3f2ee',
          padding: '64px 72px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: 22,
              color: '#2dd4bf',
              fontWeight: 600,
              letterSpacing: '0.02em',
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '9999px',
                backgroundColor: '#2dd4bf',
              }}
            />
            antonijo.com
          </div>
          <div
            style={{
              fontSize: 20,
              color: '#9c9a93',
            }}
          >
            Ireland · Remote / Hybrid (EU)
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
            }}
          >
            Antonijo Dod
          </div>
          <div
            style={{
              fontSize: 34,
              color: '#2dd4bf',
              fontWeight: 500,
              letterSpacing: '-0.01em',
            }}
          >
            Full-Stack Engineer — Product-Minded End-to-End Delivery
          </div>
          <div
            style={{
              fontSize: 24,
              color: '#bab8b1',
              maxWidth: '920px',
              lineHeight: 1.45,
            }}
          >
            8+ years shipping fast, conversion-focused web products with React, Next.js,
            TypeScript, Node.js, NestJS, and PostgreSQL.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          {[
            '4×100 Lighthouse',
            'Next.js & TypeScript',
            'NestJS & PostgreSQL',
            'Stripe & CI/CD',
          ].map((tag) => (
            <div
              key={tag}
              style={{
                fontSize: 20,
                color: '#f3f2ee',
                backgroundColor: '#171a20',
                border: '1px solid #2a303b',
                borderRadius: '9999px',
                padding: '10px 22px',
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
