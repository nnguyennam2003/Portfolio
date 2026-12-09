// Single source of truth for the portfolio content.
// Keep it in sync with the CV (public/resume.pdf).

export const siteConfig = {
  name: 'Nguyen Minh Nam',
  shortName: 'Minh Nam',
  role: 'Frontend Developer',
  location: 'Da Nang, Vietnam',
  email: 'nguyenminhnam1739@gmail.com',
  // TODO: set this to the real deployed URL (used by sitemap, robots and Open Graph).
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com',
  description:
    'Frontend Developer (React, TypeScript) building multi-tenant B2B SaaS, AI-powered features and real-time workflows. Based in Da Nang, Vietnam.',
  links: {
    github: 'https://github.com/nnguyennam2003',
    linkedin: 'https://www.linkedin.com/in/namnguyen2003/',
  },
};

export const heroContent = {
  eyebrow: "Hi, I'm Minh Nam",
  // Words flagged `accent` get the accent colour.
  title: [
    { text: 'Frontend' },
    { text: 'Developer' },
    { text: 'building' },
    { text: 'B2B', accent: true },
    { text: 'SaaS', accent: true },
    { text: 'and' },
    { text: 'AI-powered', accent: true },
    { text: 'features.' },
  ],
  summary:
    'React and TypeScript for multi-tenant platforms, real-time workflows and AI features, with a focus on technical SEO and web performance.',
  stats: [
    { value: '1.5+', label: 'Years of experience' },
    { value: 'B2B', label: 'Multi-tenant SaaS' },
    { value: 'AI', label: 'Generative features' },
  ],
};

export const experience = [
  {
    role: 'Frontend Developer',
    company: 'RFX JSC',
    period: 'Oct 2025 – Dec 2026',
    project: 'TRIPTECH — multi-tenant B2B SaaS platform for travel businesses',
    stack: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'React Hook Form',
      'Zod',
      'WebSocket',
      'Nanostores',
      'SvelteKit',
    ],
    highlights: [
      {
        label: 'Core modules across two apps',
        text: 'Primary frontend contributor across the customer-facing and admin applications, delivering core modules for website building, tour management, orders and eSIM services.',
      },
      {
        label: 'AI tour poster generator',
        text: 'Developed the frontend of an AI-powered tour poster generator: template customization, asynchronous generation, real-time progress tracking, cancellation and a poster gallery.',
        caseStudy: 'ai-poster-generator',
      },
      {
        label: 'Real-time job tracking',
        text: 'Built a WebSocket-based asynchronous job-tracking layer with subscribe-before-trigger, event buffering, REST fallback, cancellation and a shared reference-counted connection.',
        caseStudy: 'websocket-job-tracking',
      },
      {
        label: 'Order pricing engine',
        text: 'Implemented an order pricing engine supporting tax-inclusive/exclusive VAT, pre-tax/post-tax discounts and line-item allocation, consistent with backend calculations.',
        caseStudy: 'order-pricing-engine',
      },
      {
        label: 'Tour and contract forms',
        text: 'Built multi-step tour configuration and schema-driven contract forms with React Hook Form and Zod: cross-field validation, tiered pricing, recurring schedules, dynamic rendering and PDF export.',
      },
      {
        label: 'Web Builder',
        text: 'Developed Web Builder features: live preview, incremental draft saving and custom domain integration with automated DNS verification.',
      },
      {
        label: 'SEO-first websites',
        text: 'Developed multilingual SvelteKit websites with technical SEO and performance optimization: SSR/SSG, structured data, hreflang and Core Web Vitals.',
      },
    ],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'Global Design IT Co., Ltd.',
    period: 'Jul 2025 – Sep 2025',
    bullets: [
      'Developed responsive web interfaces and interactive features with HTML, CSS, Vanilla JavaScript and jQuery.',
      'Worked in a team using GitLab, Redmine and Mattermost, following ISMS information security practices.',
    ],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'Madison Technologies',
    period: '2024',
    bullets: [
      'Contributed to the MOVE project by building responsive, user-friendly UI components with Vue.js.',
      'Collaborated with Backend, Mobile, BA and QA teams on product features and system workflows, in an Agile Scrum environment with GitHub and ClickUp.',
    ],
  },
];

export const skillGroups = [
  { title: 'Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'] },
  { title: 'Frameworks & Libraries', items: ['React', 'Svelte', 'Vue.js', 'jQuery', 'Tailwind CSS'] },
  {
    title: 'State Management & Forms',
    items: ['Redux', 'Zustand', 'Nanostores', 'React Hook Form', 'Zod'],
  },
  { title: 'Web Technologies', items: ['REST API', 'WebSocket', 'SSR', 'SSG', 'i18n'] },
  {
    title: 'Technical SEO',
    items: ['Semantic HTML', 'Metadata', 'JSON-LD', 'Canonical URLs', 'Hreflang', 'XML Sitemap'],
  },
  {
    title: 'Performance',
    items: [
      'Core Web Vitals',
      'Code Splitting',
      'Lazy Loading',
      'Bundle Optimization',
      'Image Optimization',
    ],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'GitLab', 'Vite', 'Lighthouse', 'PageSpeed Insights', 'Search Console'],
  },
];

export const education = [
  { title: 'FPT Polytechnic Da Nang', detail: 'Software Development', period: '2022 – 2025' },
  { title: 'VTI Academy', detail: 'ReactJS Developer Program', period: 'Sep 2023 – Dec 2023' },
];

export const community = [
  {
    title: 'OpenAI Codex DevDay',
    detail:
      'Participant. Presented a product idea and an application under development by an independent team, and explored AI-assisted software development practices with the developer community.',
  },
  {
    title: 'Trade Union Chairperson',
    detail:
      'Six months. Organized sports activities and knowledge-sharing competitions, and worked with company management to support employee well-being.',
  },
];

// Landing-page templates; each card shows a full-page screenshot of the live site.
export const uiTemplates = [
  {
    title: 'Tourm',
    category: 'Travel agency',
    description: 'Tour booking landing page with destination carousels, gallery and stats.',
    url: 'https://ui-templates-tourm-travel-agency.vercel.app/',
    imageKey: 'tourm',
  },
  {
    title: 'Skywings',
    category: 'Flight booking',
    description: 'Airline landing page: hero search, popular destinations and testimonials.',
    url: 'https://ui-templates-bice.vercel.app/',
    imageKey: 'skywings',
  },
  {
    title: 'PinVPN',
    category: 'SaaS product',
    description: 'VPN product site with feature bento, server map, pricing and FAQ.',
    url: 'https://ui-templates-1e75.vercel.app/',
    imageKey: 'pinvpn',
  },
];

export const personalProjects = [
  {
    title: 'Apple Store',
    description: 'E-commerce website',
    demo: 'https://shop-dunk-zeta.vercel.app/',
    imageKey: 'work1',
  },
  {
    title: 'Vật Vờ Shop',
    description: 'E-commerce website',
    demo: 'https://vat-vo-shop.vercel.app/',
    imageKey: 'work4',
  },
];

export const caseStudies = [
  {
    slug: 'websocket-job-tracking',
    kicker: 'Real-time',
    blurb: 'Reliable save, preview and publish when events outrun the HTTP response.',
    visual: 'stream',
    title: 'Tracking async server jobs over WebSocket',
    summary:
      'How the Web Builder keeps save, preview and publish reliable when a job can finish before the client knows its id, or the connection drops mid-job.',
    tags: ['React', 'TypeScript', 'WebSocket', 'Nanostores'],
    diagram: 'websocket-sequence',
    role:
      'I designed and built this layer on the frontend: the job-tracking module, the shared socket connection, the preview sync flow and the dirty-state store.',
    context:
      'TRIPTECH’s Web Builder lets travel businesses build and publish their own websites. Every save, preview build and publish is a job that runs on the server. The server reports job status over a shared WebSocket channel, and each event carries the job’s action_id.',
    problem: [
      'The action_id comes back from an HTTP call, while the final event arrives over the WebSocket. A fast job can finish before the client has its id, so the event is missed and the UI hangs on "saving".',
      'The socket can drop mid-job, and users can leave the editor while a job is still running.',
      'Several parts of the editor need these events, but each of them opening its own connection is not an option.',
    ],
    constraints:
      'The backend exposes a single real-time channel for the whole app. Building a preview can take up to two minutes. Logging out must close the connection; merely leaving the editor must not.',
    solution: [
      {
        title: 'Subscribe first, trigger second',
        body: 'waitForSiteActionAfterTrigger registers its handler before calling trigger(). Terminal events that arrive before the action_id is known are buffered in a Map keyed by action_id, then matched as soon as trigger() returns.',
      },
      {
        title: 'REST fallback',
        body: 'If no event arrives within the timeout (90 s after a save, 120 s for a preview build), the client falls back to polling the job status over HTTP: first after 3 s, then every 5 s.',
      },
      {
        title: 'One shared connection',
        body: 'Handlers register in a reference-counted set. The connection is torn down when nobody is listening, and reconnected when the signed-in profile changes, after verifying the user identity.',
      },
      {
        title: 'Cancellation and cleanup',
        body: 'Every wait accepts an AbortSignal. A single finish() function guarantees a job resolves once and always removes its listeners.',
      },
      {
        title: 'Saved, but preview failed',
        body: 'A saveCommitted flag marks the point where the save succeeded. A failure after that point is never reported as a failed save; the UI reuses the last ready preview instead.',
      },
      {
        title: 'Save only what changed',
        body: 'Pages, navigation, theme, site settings and analytics each have their own dirty-key set, so a save sends only the parts the user actually edited.',
      },
    ],
    outcome:
      'Save, preview and publish no longer hang when a job finishes before the HTTP response, or when the connection drops. Users can keep working while a job runs, and a failed preview never makes a successful save look like a failure.',
    takeaway:
      'In a real-time system, event ordering and disconnects have to be designed in from the start. The subscribe-before-trigger rule, a buffer and a plain HTTP fallback turned a whole class of race conditions into a solved problem.',
  },
  {
    slug: 'order-pricing-engine',
    kicker: 'Business logic',
    blurb: 'VAT, discounts and per-line allocation in one pure function.',
    visual: 'pricing',
    title: 'A pricing engine for VAT and discounts',
    summary:
      'Turning a business pricing spreadsheet into a pure TypeScript function that handles inclusive and exclusive VAT, pre-tax and post-tax discounts, and per-line allocation.',
    tags: ['TypeScript', 'React Hook Form', 'Zod'],
    role:
      'I wrote the pricing module and its integration into the order form, and reused it for quotes, invoices and contract data.',
    context:
      'When staff create a tour order, they enter guests per type, add surcharges and apply discounts. The screen has to show every line total, the tax and the grand total instantly. The business rules lived in a spreadsheet, and the code keeps the original cell names (J3, I15, F10…) in its comments so accountants can cross-check.',
    problem: [
      'Input prices can be VAT-inclusive or VAT-exclusive depending on the tour setup, and each line has its own tax type, including no tax at all.',
      'There are two kinds of discount: a pre-tax discount allocated across lines, and a post-tax discount subtracted from the total.',
      'A discount may or may not apply to surcharges.',
      'Users can edit the net unit price, so the input price has to be derived backwards.',
    ],
    constraints:
      'This is money: a one-unit mismatch with the contract or invoice is a bug. Results must match the backend, and the function re-runs on every keystroke, so it has to be fast and free of side effects.',
    solution: [
      {
        title: 'Split into small, ordered steps',
        body: 'Derive the net unit price from the input price, compute the discount base, allocate the pre-tax discount per line, compute tax on what remains, then subtract the post-tax discount.',
      },
      {
        title: 'Proportional allocation with a cap',
        body: 'Each participating line receives a share of the pre-tax discount in proportion to its value, and never more than its own base: alloc = min(base, base / Σ base × discount).',
      },
      {
        title: 'Reverse derivation',
        body: 'deriveInputFromNetUnitPrice multiplies back by (1 + VAT rate) in inclusive mode, so the two price cells always stay in sync.',
      },
      {
        title: 'A pure function',
        body: 'computeTourOrderPricing takes plain objects and returns plain objects, with no UI dependency. The same code powers the form, the quote, the invoice and the contract. Invoice data is pre-computed, so templates do no arithmetic.',
      },
      {
        title: 'Form detail',
        body: 'In the price-tier form, switching a price group uses setValue instead of useFieldArray.update, so rows do not remount and users do not lose focus while typing.',
      },
    ],
    outcome:
      'Quotes, contracts and invoices share a single source of pricing logic, so the numbers stay consistent across the app and line up with the backend.',
    takeaway:
      'Money logic belongs in a pure function, named in the language of the business and linked to its source document. When accounting asks how a cell is calculated, the answer is one function away.',
  },
  {
    slug: 'ai-poster-generator',
    kicker: 'AI',
    blurb: 'One-click posters with live progress, cancellation and cost control.',
    visual: 'poster',
    title: 'Building the frontend of an AI poster generator',
    summary:
      'A one-click flow that turns tour data into marketing posters: long-running AI jobs, live progress, cancellation and cost control.',
    tags: ['React', 'TypeScript', 'Nanostores', 'Generative AI'],
    role:
      'I built the whole user-facing flow: template, theme and ratio selection, the background job store, progress and cancellation, the gallery and downloads.',
    context:
      'Travel agencies need a poster for every tour to post on social media, and most do not have a designer. The backend produces the image from the tour’s data; some templates run through an AI pipeline and others through a static one, selected by an ai_enable flag on the template.',
    problem: [
      'Generating an image can take from tens of seconds to minutes, and it can fail. Users should not stare at a spinner.',
      'Every AI generation has a cost, so repeated clicks must be prevented.',
      'There are several choices to make (layout template, color theme, aspect ratio) and the options depend on one another.',
    ],
    constraints:
      'The backend processes posters as queued jobs that move QUEUED → PROCESSING → SUCCESS or FAILED. Users may navigate away while they wait.',
    solution: [
      {
        title: 'Server-driven choices',
        body: 'Templates and aspect ratios load in parallel, and defaults come from the server configuration. Color themes are filtered by the selected template.',
      },
      {
        title: 'Background jobs in a global store',
        body: 'A Nanostores store keeps running jobs alive when the user leaves the poster tab, and a toast reports the result when it completes.',
      },
      {
        title: 'Polling, progress and cancel',
        body: 'The client polls every 5 s, up to 120 times. Progress is estimated from the job status and the number of polls, and held below 90% until the job really succeeds. Each job has its own AbortController for cancellation.',
      },
      {
        title: 'Cost control',
        body: 'MAX_CONCURRENT_POSTER_JOBS limits generation to one job at a time; the generate button is disabled while a job is running.',
      },
      {
        title: 'Gallery and download',
        body: 'Posters attach to the tour and show their template, ratio and prompt. Downloads fetch the image as a blob and pick the file extension from its MIME type.',
      },
    ],
    outcome:
      'Users can create a poster in a few steps, keep working while it generates, and cannot accidentally start several costly jobs.',
    takeaway:
      'A good AI feature is more than the model. The frontend decides whether users stay patient, trust the result and stay in control of the cost.',
  },
];

export const getCaseStudy = (slug) => caseStudies.find((study) => study.slug === slug);
