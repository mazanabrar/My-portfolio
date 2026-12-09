// Real projects and independent concepts. Status labels are deliberately honest:
// never add clients, users, revenue or results that have not been verified.

export const STATUS = {
  production: { label: 'In production', tone: 'success' },
  released: { label: 'Released', tone: 'success' },
  development: { label: 'In development', tone: 'info' },
  prototype: { label: 'Prototype', tone: 'warning' },
  concept: { label: 'Independent concept', tone: 'neutral' },
};

export const projects = [
  {
    id: 'maintenance',
    name: 'Preventive Maintenance System',
    category: 'web',
    kind: 'Enterprise web portal',
    status: 'production',
    summary:
      'A full-stack portal departmental staff use for inspections, compliance tracking, reports and corrective actions.',
    problem:
      'Staff needed one place to schedule inspections, track compliance and follow corrective actions through to resolution, with reports they could rely on.',
    solution:
      'A React, Laravel and PostgreSQL portal delivered for real departmental use. After deployment I fixed report-generation problems, redesigned confusing dashboard elements and recommended clearer workflow steps based on users’ operational feedback.',
    features: [
      'Scheduled surveys and inspections',
      'Compliance and non-compliance tracking',
      'Corrective action workflow',
      'Reports fixed from user feedback',
      'Role-based access',
      'Clearer operational dashboard',
    ],
    tech: ['Laravel', 'PHP', 'React', 'PostgreSQL', 'REST API'],
    role: 'Full-Stack Developer',
    img: { src: '/projects/preventive.webp', width: 1400, height: 1050 },
    note: 'The main portal is deployed and used by employees. An experimental AI assistant was not put into production. Confidential screens and data are excluded from this case study.',
    links: [],
  },
  {
    id: 'jarvis',
    name: 'JARVIS Restaurant Operations',
    category: 'ai',
    kind: 'AI · Restaurant SaaS',
    status: 'prototype',
    summary:
      'An AI-enabled restaurant operations prototype covering ordering, kitchen workflow, menu management and business insights.',
    problem:
      'Restaurants often run ordering, kitchen tickets, menus and sales reporting in separate tools, which makes it hard to see what is happening across the business.',
    solution:
      'A platform prototype exploring touch and voice ordering, a live kitchen display, menu management, sales analytics and an AI assistant that answers questions about the business using demonstration data.',
    features: [
      'Kiosk, QR and voice ordering flows',
      'Live kitchen display (KDS)',
      'Menu and modifier management',
      'Sales and item analytics',
      'AI assistant over business data',
      'Real-time updates via WebSockets',
    ],
    tech: ['React', 'FastAPI', 'Python', 'PostgreSQL', 'WebSockets', 'LLM APIs'],
    role: 'Full-Stack & AI Developer',
    img: { src: '/projects/jarvis.webp', width: 1400, height: 1050 },
    note: 'Development prototype. No verified commercial restaurant deployment and no real customer metrics; figures shown in visuals are demonstration data.',
    links: [],
  },
  {
    id: 'pta-mobile',
    name: 'PTA DRS & DVS Mobile Apps',
    category: 'mobile',
    kind: 'Flutter · API integrations',
    status: 'released',
    summary:
      'Flutter development for device-related services, integrated with existing backend systems through REST APIs.',
    problem:
      'Device-related services needed mobile apps that work with existing backend systems rather than replacing them.',
    solution:
      'Flutter application work in which DRS communicates with DIRBS-related functionality through backend APIs. DVS has been released on the Google Play Store. Details are limited to public-safe information.',
    features: [
      'DRS / DIRBS-related API integration',
      'Android application development',
      'Device service workflows',
      'DVS released on Google Play',
    ],
    tech: ['Flutter', 'Dart', 'Android', 'REST APIs'],
    role: 'Flutter App Developer',
    img: { src: '/projects/mobile-integrations.svg', width: 1448, height: 1086 },
    note: 'Public-safe description only: no private endpoints, user data or company assets are shown.',
    links: [],
  },
  {
    id: 'cefrise',
    name: 'CEFRise',
    category: 'mobile',
    kind: 'EdTech · Flutter app',
    status: 'development',
    summary:
      'An English vocabulary learning app with CEFR levels, pronunciation audio and an onboarding level assessment.',
    problem:
      'English learners need structured vocabulary practice that matches their actual CEFR level instead of generic word lists.',
    solution:
      'A Flutter app combining CEFR-structured learning, audio pronunciation, visual references and an onboarding assessment, backed by Firebase and Supabase services.',
    features: [
      'CEFR-levelled vocabulary',
      'Pronunciation audio and visual references',
      'Onboarding level assessment',
      'Cloud-synced content',
    ],
    tech: ['Flutter', 'Dart', 'Firebase', 'Supabase'],
    role: 'Flutter Developer',
    img: { src: '/projects/cefrise.webp', width: 1400, height: 1050 },
    note: 'In development: around 80% complete as of October 2026, with a Play Store launch planned.',
    links: [],
  },
  {
    id: 'obsidian',
    name: 'OBSIDIAN Auto Atelier',
    category: 'concept',
    kind: 'Website concept · Live demo',
    status: 'concept',
    summary:
      'A cinematic detailing website concept with animated service storytelling and a five-stage visual journey.',
    problem:
      'Premium service businesses need to explain a multi-step service clearly and guide visitors toward an enquiry.',
    solution:
      'A self-initiated website concept showing how responsive design, interactive service storytelling and a clear enquiry path can support a premium business.',
    features: [
      'Visual five-stage service journey',
      'Animated service storytelling',
      'Mobile-responsive presentation',
      'Clear enquiry call-to-action',
    ],
    tech: ['JavaScript', 'Responsive design', 'Motion', 'UI/UX'],
    role: 'UI Designer & Front-End Developer',
    img: { src: '/projects/obsidian.svg', width: 1448, height: 1086 },
    note: 'Portfolio concept, not a commissioned website. Before/after scenes and the enquiry form are illustrative simulations.',
    links: [{ label: 'Open live demo', href: 'https://obsidian-detailing-demo.vercel.app/' }],
  },
  {
    id: 'ember',
    name: 'EMBER Restaurant Experience',
    category: 'concept',
    kind: 'Website concept',
    status: 'concept',
    summary:
      'A restaurant website concept built around an interactive burger builder and animated digital menu.',
    problem:
      'Static PDF menus do little to engage guests or show off what makes a restaurant’s food different.',
    solution:
      'An independent front-end experiment with animated menu presentation and a custom burger-builder interaction. It is a concept, not a production ordering system.',
    features: [
      'Interactive burger-builder',
      'Animated menu experience',
      'Restaurant landing pages',
      'Mobile-friendly layouts',
    ],
    tech: ['JavaScript', 'Interactive UI', 'Motion', 'Responsive design'],
    role: 'UI Concept & Front-End Developer',
    img: { src: '/projects/ember-concept.svg', width: 1448, height: 1086 },
    note: 'Independent concept. No restaurant transactions, real orders or paid customer results are claimed.',
    links: [],
  },
];

export const projectFilters = [
  { id: 'all', label: 'All work' },
  { id: 'web', label: 'Web & enterprise' },
  { id: 'ai', label: 'AI products' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'concept', label: 'Concepts' },
];
