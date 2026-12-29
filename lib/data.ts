export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface ArchitectureBlock {
  title: string;
  detail: string;
}

export interface CaseStudy {
  slug: 'bellissima-voucher-platform' | 'medserv-rcm-portal' | 'slatko-i-fino';
  eyebrow: string;
  title: string;
  subtitle: string;
  period: string;
  role: string;
  summary: string;
  businessOutcome: string;
  metrics: CaseStudyMetric[];
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  secondaryLiveUrl?: string;
  secondaryLiveLabel?: string;
  githubUrl?: string;
  problem: string;
  solution: string;
  architecture: ArchitectureBlock[];
  engineeringDecisions: string[];
  results: string[];
  honestNote?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'bellissima-voucher-platform',
    eyebrow: 'Flagship Case Study · Full-Stack Commerce & Storefront',
    title: 'Bellissima Voucher Platform & Salon Site',
    subtitle: 'End-to-end gift voucher commerce engine paired with a 4×100 Lighthouse salon storefront',
    period: '2026',
    role: 'Sole Full-Stack Engineer & Designer',
    summary:
      'Designed, engineered, and deployed both the local salon storefront driving daily WhatsApp bookings and a transaction-safe gift-voucher platform handling live Stripe card payments, bank-transfer approvals, PDF delivery, and QR point-of-sale redemptions.',
    businessOutcome:
      'Turned a local beauty & massage salon transitioning from mobile visits to a physical Main Street premises into a direct-booking, revenue-generating digital storefront with zero platform commissions.',
    metrics: [
      { value: '4 × 100', label: 'Lighthouse (Mobile & Desktop)' },
      { value: '1.1s', label: 'Mobile LCP · 0 ms TBT' },
      { value: 'Dual Flow', label: 'Stripe Card + Bank Transfer' },
      { value: '3 Layers', label: 'Jest · Vitest · Playwright' },
    ],
    highlights: [
      'pnpm monorepo with Next.js 16, NestJS 11, PostgreSQL/Prisma 7, and shared TypeScript contracts',
      'Dual checkout supporting instant card issuance (Stripe Checkout) and manual bank-transfer approval',
      'Automated branded PDF voucher generation, email delivery, and expiry tracking',
      'POS redemption by typed code or QR scan with partial balance deduction and safe reversal logic',
    ],
    stack: [
      'Next.js 16',
      'TypeScript',
      'NestJS 11',
      'PostgreSQL',
      'Prisma 7',
      'Tailwind CSS',
      'Stripe Checkout',
      'Playwright',
      'Jest & Vitest',
      'Sentry',
      'Coolify',
    ],
    liveUrl: 'https://vouchers.bellissimabeautyandmassage.ie/order',
    liveLabel: 'Live Voucher Checkout',
    secondaryLiveUrl: 'https://www.bellissimabeautyandmassage.ie/',
    secondaryLiveLabel: 'Live Salon Site',
    problem:
      'Off-the-shelf salon booking and voucher platforms charge recurring monthly fees plus commission per sale, lock customer relationships behind third-party portals, and add friction for local Irish clients who prefer instant WhatsApp inquiries or flexible card/bank-transfer gift vouchers.',
    solution:
      'I built two tightly integrated production applications: a bespoke Next.js storefront engineered for local SEO and pre-filled WhatsApp booking conversions, and a full-stack voucher commerce monorepo covering public ordering without an account, owner review workflows, automated PDF/email fulfillment, and in-salon QR redemption.',
    architecture: [
      {
        title: 'Shared Contract Monorepo',
        detail:
          'Structured as a pnpm monorepo containing apps/web (Next.js 16 App Router), apps/api (NestJS 11), packages/shared (shared status enums and API request/response contracts), and a dedicated e2e Playwright package.',
      },
      {
        title: 'Transactional Voucher State Machine',
        detail:
          'PostgreSQL via Prisma 7 serves as the single source of truth across ordering, approval, issuance, partial/exact-balance redemption, refunds, and mistaken redemption reversals—rejecting duplicate, expired, or concurrent invalid transitions.',
      },
      {
        title: 'Dual Payment & PDF Fulfillment',
        detail:
          'Public checkout supports preset amounts (€25–€150) and custom values (€10–€150) across instant Stripe Checkout (auto-generating and emailing the PDF voucher) and bank-transfer requests that enter an owner approval queue.',
      },
      {
        title: 'POS Redemption & Safe Reversal',
        detail:
          'At the reception desk, the owner looks up vouchers via typed code or QR scan to redeem partial or full balances. If a staff mistake happens, atomic reversal restores the exact balance (and ACTIVE status if needed) without ever reopening expired or refunded vouchers.',
      },
    ],
    engineeringDecisions: [
      'Enforced shared TypeScript contracts in packages/shared so frontend forms and NestJS endpoints cannot drift out of sync.',
      'Built three automated testing tiers—Jest unit and real-Postgres integration tests on the API, Vitest component tests on the web app, and Playwright end-to-end suites covering every voucher lifecycle path.',
      'Added Sentry error monitoring and GitHub CI pipelines running lint, type-checking, and tests before automated Docker deployments to a self-hosted Coolify server.',
      'Engineered the companion salon site for real-world mobile networks, achieving 100/100/100/100 Lighthouse scores across Mobile (1.1s LCP, 0ms TBT, 0 CLS) and Desktop (0.5s LCP).',
    ],
    results: [
      'Live in daily commercial operation for Bellissima Beauty & Massage at 28 Main Street, Ballyconnell, Co. Cavan.',
      'Generates direct client inquiries via pre-filled WhatsApp templates and live gift voucher orders without marketplace fees.',
      '100 / 100 / 100 / 100 PageSpeed Insights scores on both Mobile and Desktop.',
      'Full audit trail from customer order through redemption or refund, backed by automated CI/CD.',
    ],
  },
  {
    slug: 'medserv-rcm-portal',
    eyebrow: 'Enterprise Engineering · 3+ Years Full-Time Remote',
    title: 'Medserv RCM Portal & Full-Stack Systems',
    subtitle: 'Healthcare billing architecture, dynamic multi-insurer validation, and legacy-to-modern delivery',
    period: 'Mar 2023 – Jun 2026',
    role: 'Frontend Developer (Full-Stack Scope)',
    summary:
      'Spent over three years in a remote cross-functional product team building healthcare Revenue Cycle Management software for doctors, surgeons, and medical secretaries—spanning React/TypeScript SPA architecture, Vue + Laravel features, and PHP/MySQL production tooling.',
    businessOutcome:
      'Replaced slow, error-prone manual billing and pricing workflows with validated bulk tools, consistent cross-source financial reporting, and a modern, maintainable frontend architecture.',
    metrics: [
      { value: '3+ yrs', label: 'Full-Time Remote Team' },
      { value: '1 Form', label: 'Dynamic Per-Insurer Zod' },
      { value: 'Full-Stack', label: 'React · Vue · Laravel · PHP' },
      { value: 'Mentored', label: 'Junior Developer Onboarding' },
    ],
    highlights: [
      'Led frontend architecture for the React/TypeScript RCM portal rebuild alongside PM, UX designer, and backend team',
      'Designed dynamic per-insurer Zod schemas switching validation rules live inside a single reusable form component',
      'Built CSRF-protected dual-Axios auth architecture with automatic session timeout handling',
      'Shipped live production features across Vue, Laravel, and PHP/MySQL including CSV bulk uploads and payments reporting',
    ],
    stack: [
      'React',
      'TypeScript',
      'Zod',
      'React Hook Form',
      'React Query',
      'Zustand',
      'MUI',
      'Vue',
      'Laravel',
      'PHP',
      'MySQL',
      'Vitest & MSW',
    ],
    liveUrl: 'https://medserv.ie/',
    liveLabel: 'Medserv Ireland',
    problem:
      'Medical practices and billing teams deal with strict, differing validation rules for every Irish health insurer, inconsistent data coming from both internal sync jobs and third-party accounting integrations, and repetitive multi-step manual data entry for pre-appointment procedures and fee schedules.',
    solution:
      'I worked across both greenfield architecture and high-impact live systems: leading the frontend architecture for a modern React RCM portal rebuild while shipping high-leverage full-stack improvements (bulk pricing updates, CSV validation pipelines, and unified payment tables) into the live production platform.',
    architecture: [
      {
        title: 'Dynamic Per-Insurer Validation Engine',
        detail:
          'Rather than duplicating complex billing forms for each insurance provider, I designed composable Zod schemas that swap dynamically based on the selected insurer inside a single reusable React Hook Form component.',
      },
      {
        title: 'CSRF Dual-Axios Auth Layer',
        detail:
          'Implemented two dedicated Axios instances with CSRF token coordination, request/response interceptors, and automatic session-timeout detection to protect sensitive medical billing sessions.',
      },
      {
        title: 'Vue + Laravel Bulk Price Updates',
        detail:
          'Owned the bulk fee update feature end to end—running client demos, iterating on feedback, building the Vue management UI, and writing the corresponding Laravel backend routes.',
      },
      {
        title: 'PHP CSV Bulk-Upload & Unified Payments',
        detail:
          'Built a server-side PHP CSV uploader that validates hospital, insurer, and procedure codes against existing MySQL records with per-row error logging before write, plus a sortable, date-filterable payments table with CSV export normalizing internal and third-party accounting data.',
      },
    ],
    engineeringDecisions: [
      'Partnered weekly with the product owner, UX designer, and backend developer to turn Figma prototypes into agreed REST API contracts before writing UI code.',
      'Eliminated duplicated insurer form logic by modeling provider rules declaratively in Zod, reducing regression risk when insurer requirements changed.',
      'Mentored a junior developer through pull request reviews, pair programming, and practical React/TypeScript state management patterns.',
      'Stepped across the stack into PHP and MySQL to unblock production bottlenecks instead of waiting on backend handoffs.',
    ],
    results: [
      'Shipped live production bulk-pricing, CSV procedure upload, and unified payments reporting tools used by healthcare billing teams.',
      'Replaced a slow multi-step manual procedure entry form with a validated bulk CSV import with clear per-row error feedback.',
      'Delivered modern Sass/Tailwind redesigns for company beta websites and raised team frontend code quality through mentorship.',
    ],
    honestNote:
      'Note on the greenfield React RCM portal rebuild: the frontend architecture, login, protected dashboards, and billing views were built with the product team, and the rebuild project was later paused by management before public launch. All Vue/Laravel/PHP production features listed above shipped to live users.',
  },
  {
    slug: 'slatko-i-fino',
    eyebrow: 'Live Production + Applied AI · Self-Hosted',
    title: 'Slatko i Fino — AI Recipe Publishing Platform',
    subtitle: 'Daily-traffic food publishing platform with a photo-to-draft Gemini AI Admin PWA',
    period: '2025 – 2026',
    role: 'Sole Full-Stack Engineer',
    summary:
      'Built a fast, custom-designed recipe publishing platform receiving daily organic visits, paired with a mobile-first Admin PWA that uses server-side Google Gemini AI to scan photos of handwritten recipe notebooks and convert them directly into structured CMS drafts.',
    businessOutcome:
      'Eliminated the biggest bottleneck for a non-technical content creator—turning 20+ minutes of manual recipe transcription on a phone into a 15-second photo upload.',
    metrics: [
      { value: 'Daily', label: 'Live Organic Traffic' },
      { value: 'Up to 6', label: 'Notebook Photos per Scan' },
      { value: 'JWT Auth', label: 'Server-Side Gemini API' },
      { value: 'Self-Hosted', label: 'Hetzner VPS + Coolify' },
    ],
    highlights: [
      'Custom Next.js + Tailwind storefront connected to Strapi CMS and a dedicated NestJS API',
      'Mobile Admin PWA allowing photo capture of up to 6 handwritten or printed recipe pages at once',
      'Server-side Google Gemini API parsing behind JWT authentication—zero exposed API keys in the browser',
      'Fully self-hosted production stack running on Hetzner VPS orchestrated via Coolify',
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'NestJS',
      'Strapi CMS',
      'Tailwind CSS',
      'Google Gemini API',
      'JWT Auth',
      'PWA',
      'Hetzner VPS',
      'Coolify',
    ],
    liveUrl: 'https://slatkoifino.com',
    liveLabel: 'Visit slatkoifino.com',
    githubUrl: 'https://github.com/antonijo-dod/admin.slatkoifino.com',
    problem:
      'Maintaining a growing recipe blog meant manually typing ingredients, quantities, and preparation steps from handwritten notebooks into a CMS—tedious enough on desktop, and frustrating on mobile while baking in the kitchen.',
    solution:
      'Alongside the custom Next.js reader experience, I built a lightweight installable Admin PWA backed by NestJS and Strapi. The author snaps photos of handwritten recipe pages from her phone, NestJS sends them securely to the Google Gemini API with structured prompting, and the form auto-populates with ingredients, steps, and metadata ready for one-tap review and publishing.',
    architecture: [
      {
        title: 'Decoupled Reader & CMS',
        detail:
          'Public site built with Next.js and Tailwind CSS for fast search, instant recipe filtering, and strong SEO, pulling structured content from a self-hosted Strapi CMS.',
      },
      {
        title: 'Mobile-First Admin PWA',
        detail:
          'Dedicated installable web app supporting camera and gallery uploads of up to 6 recipe notebook photos per submission, with fallback to manual editing at any time.',
      },
      {
        title: 'Protected Server-Side AI Pipeline',
        detail:
          'A NestJS service authenticates requests with JWT, processes uploaded images server-side via the Google Gemini API, and returns validated structured recipe fields ready for Strapi.',
      },
      {
        title: 'Cost-Effective Self-Hosting',
        detail:
          'All services (Next.js, NestJS, Strapi, database) run in Docker containers on a Hetzner VPS managed via Coolify with automated SSL and clean deployment pipelines.',
      },
    ],
    engineeringDecisions: [
      'Kept all Gemini API calls strictly server-side behind JWT auth in NestJS to prevent key leakage, enforce payload constraints, and normalize AI output into deterministic form fields.',
      'Designed the Admin PWA around real kitchen ergonomics—large touch targets, multi-photo batching, and editable pre-filled fields so the human always remains in control before publishing.',
      'Self-hosted the entire stack on Hetzner via Coolify to maintain predictable low infrastructure costs and full ownership over data and deployments.',
    ],
    results: [
      'Runs reliably in production with steady daily organic traffic and zero ongoing SaaS lock-in.',
      'Cut recipe publishing time from tedious manual typing to a quick photo-to-draft review flow.',
      'Demonstrates practical, production-safe LLM integration inside a TypeScript/NestJS backend.',
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

export interface ExperienceItem {
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: 'Full-Stack Developer (Independent)',
    company: 'Bellissima & Slatko i Fino',
    companyUrl: 'https://vouchers.bellissimabeautyandmassage.ie/order',
    location: 'Ballyconnell, Co. Cavan, Ireland',
    period: 'Jul 2026 – Present',
    summary:
      'Shipping and operating production full-stack web products end to end—from UI/UX and conversion optimization to PostgreSQL schemas, payments, testing, and CI/CD.',
    highlights: [
      'Built and launched a live gift-voucher commerce platform (Next.js 16, NestJS 11, PostgreSQL/Prisma 7, Stripe Checkout) with PDF generation, QR POS redemption, atomic reversal logic, and Jest/Vitest/Playwright suites.',
      'Built the companion Bellissima salon storefront achieving 4×100 Lighthouse scores across Mobile & Desktop and driving daily WhatsApp bookings.',
      'Maintained and extended Slatko i Fino with a JWT-protected NestJS + Gemini AI Admin PWA self-hosted on Hetzner/Coolify.',
    ],
    stack: ['Next.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'Prisma', 'Stripe', 'Playwright', 'Coolify'],
  },
  {
    role: 'Frontend Developer (Full-Stack Scope)',
    company: 'Medserv',
    companyUrl: 'https://medserv.ie/',
    location: 'Dublin, Ireland · Full-Time Remote',
    period: 'Mar 2023 – Jun 2026',
    summary:
      'Core member of a remote healthcare product engineering team working across greenfield React/TypeScript architecture and live Vue, Laravel, and PHP/MySQL production systems.',
    highlights: [
      'Led frontend architecture for a React/TypeScript RCM portal rebuild (login, dashboards, billing views; paused by management before launch), driving API contracts and weekly planning with PM, UX, and backend.',
      'Designed dynamic per-insurer Zod schema validation switching inside one reusable form component, plus a CSRF-protected dual-Axios auth layer with automatic session timeout.',
      'Owned bulk price updates (Vue + Laravel) from client demos to release, built a PHP CSV bulk-upload validator with per-row error logging, and delivered a unified payments table with CSV export.',
      'Mentored a junior developer via code reviews, pair programming, and React architecture guidance.',
    ],
    stack: ['React', 'TypeScript', 'Zod', 'Vue', 'Laravel', 'PHP', 'MySQL', 'Vitest', 'Tailwind CSS'],
  },
  {
    role: 'Freelance Web Developer',
    company: 'Independent',
    location: 'Ireland',
    period: 'Apr 2021 – Mar 2023',
    summary:
      'Built custom web applications and business websites directly with small business owners—translating business goals into fast, responsive products.',
    highlights: [
      'Delivered custom WordPress themes, React + Tailwind web interfaces, and the initial architecture of Slatko i Fino.',
      'Handled client discovery, performance optimization, SEO fundamentals, and hosting end to end.',
    ],
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'WordPress', 'PHP'],
  },
  {
    role: 'Web Developer',
    company: 'Info Smart',
    companyUrl: 'https://www.info-smart.hr/',
    location: 'Croatia · Self-Employed',
    period: 'Mar 2018 – Apr 2021',
    summary:
      'Built full-stack client applications and Jamstack/CMS websites for European clients across agency and direct engagements.',
    highlights: [
      'Engineered a MERN-stack (React, Ant Design Pro, Express, MongoDB) field-operations admin tool for a German client over 6 months with multi-step dynamic forms, cloud object storage uploads, and custom-mapped PDF exports on DigitalOcean.',
      'Built fast Gatsby + GraphQL sites integrated with Contentful and WordPress.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Gatsby', 'GraphQL', 'DigitalOcean'],
  },
  {
    role: 'IT Support Technician',
    company: 'Image Enter',
    companyUrl: 'https://image-enter.hr/',
    location: 'Croatia',
    period: 'Jan 2016 – Mar 2018',
    summary:
      'Provided hardware diagnostics, systems support, and direct customer troubleshooting—building the practical debugging mindset I still rely on today.',
    highlights: [
      'Diagnosed hardware/software issues and supported business and residential clients directly.',
    ],
    stack: ['Hardware Diagnostics', 'Systems Support', 'Customer Service'],
  },
];

export interface CapabilityGroup {
  title: string;
  description: string;
  items: string[];
}

export const capabilities: CapabilityGroup[] = [
  {
    title: 'Frontend & Product UI',
    description: 'Accessible, fast, conversion-focused interfaces built from Figma to production.',
    items: [
      'React',
      'Next.js (App Router)',
      'TypeScript',
      'Tailwind CSS',
      'Vue',
      'MUI',
      'React Hook Form',
      'Zod',
      'React Query',
      'Zustand',
    ],
  },
  {
    title: 'Backend & Data',
    description: 'Type-safe APIs, relational data modeling, and pragmatic legacy integration.',
    items: [
      'Node.js',
      'NestJS',
      'REST APIs',
      'PostgreSQL',
      'Prisma',
      'MySQL',
      'MongoDB',
      'PHP / Laravel',
      'Strapi CMS',
      'Stripe Checkout',
    ],
  },
  {
    title: 'Testing & Reliability',
    description: 'Confidence to ship fast with unit, integration, component, and E2E coverage.',
    items: [
      'Playwright E2E',
      'Vitest',
      'Jest (Unit & Integration)',
      'Cypress',
      'MSW',
      'Sentry Monitoring',
      'Core Web Vitals / Lighthouse',
    ],
  },
  {
    title: 'Infrastructure & AI',
    description: 'Self-hosted deployments, clean CI/CD pipelines, and practical server-side AI.',
    items: [
      'Hetzner VPS',
      'Coolify',
      'Docker',
      'GitHub Actions CI/CD',
      'Netlify',
      'AWS S3',
      'Google Gemini API',
    ],
  },
];

export interface ArchiveProject {
  year: string;
  title: string;
  category: string;
  builtWith: string[];
  caseStudySlug?: string;
  liveUrl?: string;
  githubUrl?: string;
  note?: string;
}

export const archiveProjects: ArchiveProject[] = [
  {
    year: '2026',
    title: 'Bellissima Voucher Platform',
    category: 'Full-Stack Commerce',
    builtWith: ['Next.js 16', 'NestJS 11', 'PostgreSQL', 'Prisma 7', 'Stripe', 'Playwright'],
    caseStudySlug: 'bellissima-voucher-platform',
    liveUrl: 'https://vouchers.bellissimabeautyandmassage.ie/order',
  },
  {
    year: '2026',
    title: 'Bellissima Beauty & Massage',
    category: 'Storefront · 4×100 Lighthouse',
    builtWith: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4'],
    caseStudySlug: 'bellissima-voucher-platform',
    liveUrl: 'https://www.bellissimabeautyandmassage.ie/',
  },
  {
    year: '2023–26',
    title: 'Medserv RCM Portal & Billing Tools',
    category: 'Enterprise Healthcare',
    builtWith: ['React', 'TypeScript', 'Zod', 'Vue', 'Laravel', 'PHP', 'MySQL'],
    caseStudySlug: 'medserv-rcm-portal',
    liveUrl: 'https://medserv.ie/',
  },
  {
    year: '2025',
    title: 'Slatko i Fino & AI Admin PWA',
    category: 'Publishing + Gemini AI',
    builtWith: ['Next.js', 'NestJS', 'Strapi', 'Tailwind CSS', 'Google Gemini API', 'Coolify'],
    caseStudySlug: 'slatko-i-fino',
    liveUrl: 'https://slatkoifino.com',
    githubUrl: 'https://github.com/antonijo-dod/admin.slatkoifino.com',
  },
  {
    year: '2020',
    title: 'MS2 Field Operations App',
    category: 'Client Web App (Germany)',
    builtWith: ['React', 'Ant Design Pro', 'Node.js', 'Express', 'MongoDB', 'DigitalOcean'],
    githubUrl: 'https://github.com/antonijoDod/ms2-back',
    note: 'Multi-step dynamic work orders, image uploads, and custom PDF exports',
  },
  {
    year: '2020',
    title: 'Medical Theme Demo',
    category: 'Jamstack Experiment',
    builtWith: ['Gatsby', 'GraphQL', 'Contentful', 'Netlify'],
    liveUrl: 'https://doktor.netlify.app/',
    githubUrl: 'https://github.com/antonijoDod/medical',
  },
  {
    year: '2020',
    title: 'Janosh E-Commerce',
    category: 'Client Storefront',
    builtWith: ['WordPress', 'WooCommerce', 'HTML/CSS/JS'],
    liveUrl: 'https://janosh.hr/',
  },
  {
    year: '2020',
    title: 'Fortuna Design',
    category: 'Client Website',
    builtWith: ['WordPress', 'PHP'],
    liveUrl: 'https://www.fortuna-design.hr/',
  },
  {
    year: '2020',
    title: 'Poliklinika Holistera',
    category: 'Client Website',
    builtWith: ['WordPress', 'PHP'],
    liveUrl: 'https://www.poliklinikaholistera.hr/',
  },
];
