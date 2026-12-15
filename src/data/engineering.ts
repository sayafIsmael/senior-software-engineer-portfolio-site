// Engineering data definitions
export const capabilities = [
  { icon: 'layers', title: 'System design & architecture', summary: 'Clear boundaries, sound trade‑offs, and scalable foundations.' },
  { icon: 'shield-check', title: 'Cybersecurity by design', summary: 'Threat modeling, least privilege, secure reviews, and resilient delivery.' },
  { icon: 'sparkles', title: 'AI-assisted, engineer‑verified', summary: 'Move faster with AI, while keeping reviews, tests, and judgment human.' },
  { icon: 'database', title: 'Production ownership', summary: 'Reliability, observability, incidents, recovery, and iteration.' },
  { icon: 'layout-grid', title: 'Product‑minded engineering', summary: 'Build the right system for the real problem — not just more code.' },
] as const;

export const architecture = [
  { icon: 'file-text', name: 'Requirements', detail: 'Find the business goals, operational constraints, failure cases, and success criteria.' },
  { icon: 'layers', name: 'Boundaries', detail: 'Define ownership, APIs, isolation, coupling, and the cost of complexity.' },
  { icon: 'workflow', name: 'Services', detail: 'Choose cohesive components and communication patterns that fit expected growth.' },
  { icon: 'database', name: 'Data', detail: 'Design consistency, indexes, caching, privacy boundaries, and recovery.' },
  { icon: 'eye', name: 'Observability', detail: 'Instrument the system for metrics, logs, traces, and useful alerts.' },
  { icon: 'shield-check', name: 'Reliability', detail: 'Plan for security, retries, isolation, rollback, and graceful degradation.' },
] as const;

export const principles = [
  { icon: 'layers', title: 'Architecture before frameworks', summary: 'Start with constraints, scale, and long‑term maintainability.', detail: 'I begin with the problem and its boundaries, then document the trade‑offs. A modular monolith, distributed service, or managed platform is a decision — not a default.' },
  { icon: 'shield-check', title: 'Security from the first decision', summary: 'Threat models, least privilege, data protection, and secure delivery.', detail: 'I consider authentication, authorization, tenant isolation, secret management, dependency risk, and abuse cases in design and review — not as a last‑minute checklist.' },
  { icon: 'sparkles', title: 'AI accelerates; engineers decide', summary: 'Use AI deliberately, validate behavior, and own the result.', detail: 'AI can help explore options, build bounded changes, write tests, and debug. I remain accountable for correctness, maintainability, data privacy, and the final technical judgment.' },
  { icon: 'activity', title: 'Design for the day after launch', summary: 'Observe, recover, and improve the system in production.', detail: 'Instrumentation, SLO‑aware monitoring, safe deploys, incident learning, and cost control matter just as much as implementation.' },
  { icon: 'code', title: 'Tools follow the problem', summary: 'Strong foundations; flexible implementation choices.', detail: 'TypeScript, Next.js, NestJS, PostgreSQL, Redis, Docker, and CI/CD are familiar tools. I choose others when they solve the problem better.' },
] as const;

export const process = [
  { icon: 'search', name: 'Clarify', detail: 'Align on constraints and outcomes.' },
  { icon: 'layers', name: 'Architect', detail: 'Choose boundaries, data flows, and trade‑offs.' },
  { icon: 'code', name: 'Implement', detail: 'Build in small, reviewable increments.' },
  { icon: 'check-circle', name: 'Validate', detail: 'Test behavior, failure cases, and security.' },
  { icon: 'activity', name: 'Operate', detail: 'Deploy safely and monitor real‑world behavior.' },
  { icon: 'trending-up', name: 'Evolve', detail: 'Improve using evidence and user feedback.' },
] as const;

export const projects = [
  {
    title: 'BajuTech Commerce', blurb: 'Storefronts, orders, payments & couriers.', category: 'E-commerce and merchant operations',
    description: 'A platform for launching branded storefronts and managing products, inventory, orders, payments, and courier delivery from one workspace.',
    
    image: '/images/bajutech/commerce.webp', alt: 'BajuTech Commerce dashboard showing orders, sales and top selling products',
    href: '/work/commerce-platform/', cta: 'View details', external: false, diagram: 'commerce',
  },
  {
    title: 'BajuTech Inbox', blurb: 'AI-powered shared customer inbox.', category: 'AI customer service and automation',
    description: 'A shared inbox for Messenger, Instagram, and WhatsApp. It helps merchants answer product questions, check stock, capture orders, and hand conversations to staff.',
    
    image: '/images/bajutech/inbox.webp', alt: 'BajuTech Inbox conversation with an AI reply and product card',
    href: '/work/automation-system/', cta: 'View details', external: false, diagram: 'automation',
  },
  {
    title: 'BajuTech Corporate Website', blurb: 'Bilingual company site with AI demo.', category: 'Corporate landing page',
    description: 'The bilingual (English and Bangla) company site for BajuTech: product storytelling, an interactive AI demo, services, pricing, and a clear path to contact.',
    
    image: '/images/bajutech/corporate.webp', alt: 'BajuTech corporate landing page hero: Sell everywhere. Run smarter with AI',
    href: 'https://bajutech.com/', cta: 'View live', external: true, diagram: 'corporate',
  },
] as const;
