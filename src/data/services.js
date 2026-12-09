export const services = [
  {
    id: 'backend',
    title: 'Backend & API development',
    summary:
      'Laravel and PHP backends, or Python/FastAPI where it fits, with the data model, authentication and integrations your product depends on.',
    deliverables: ['REST APIs with clear contracts', 'Auth, roles & permissions', 'PostgreSQL / MySQL data models', 'Third-party integrations'],
    proof: 'Preventive Maintenance System',
  },
  {
    id: 'web',
    title: 'Business web applications',
    summary:
      'Portals, dashboards and internal tools in React that replace spreadsheets and manual steps with a workflow your team can actually follow.',
    deliverables: ['Admin panels & dashboards', 'Reporting that matches how you work', 'Responsive React front-ends', 'Fast marketing sites'],
    proof: 'Preventive Maintenance · OBSIDIAN',
  },
  {
    id: 'ai',
    title: 'AI features & automation',
    summary:
      'LLM-powered assistants and automations connected to your own data, starting with a working prototype so you see the value and the limits before committing.',
    deliverables: ['Assistants over business data', 'Repetitive-task automation', 'Ordering & operations flows', 'Prototype first, then harden'],
    proof: 'JARVIS restaurant prototype',
  },
  {
    id: 'mobile',
    title: 'Flutter mobile apps',
    summary:
      'One Flutter codebase for Android and iOS, wired to your existing backend through REST APIs, or to Firebase and Supabase for new products.',
    deliverables: ['Android & iOS from one codebase', 'REST API integration', 'Firebase / Supabase backends', 'Play Store release'],
    proof: 'PTA DVS · CEFRise',
  },
];

export const process = [
  { step: '01', title: 'Understand the workflow', text: 'Who uses it, what slows them down, and what “done” means for the business, before any technology is chosen.' },
  { step: '02', title: 'Model the data & API', text: 'A data model and API design that matches the real process, so features stay simple to build and change.' },
  { step: '03', title: 'Build in visible increments', text: 'Working software early and often, with regular demos instead of long silences.' },
  { step: '04', title: 'Ship, listen, refine', text: 'Deploy, watch how people actually use it, and fix what gets in their way, as I did with the maintenance portal’s reports.' },
];
