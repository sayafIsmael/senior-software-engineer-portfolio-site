export const glassCompany = 'https://www.linkedin.com/company/glassgovtech/';

export const glassProjects = [
  {
    slug: 'sahuayo', name: 'Municipality of Sahuayo', category: 'Municipal procurement',
    role: 'Built the portal end to end',
    summary: 'A municipal procurement portal with role-based access, administrator review, approval and rejection, and digital signatures.',
    image: '/images/glass/sahuayo.webp', alt: 'Public homepage of the Municipality of Sahuayo procurement portal',
    credit: 'Launch screenshot courtesy of Glass', live: 'https://sahuayo.gcommerce.glass/', liveLabel: 'Visit the public portal',
    proof: '45+ municipal departments · 700+ requests digitized in two months',
    context: 'Municipal departments in Sahuayo, Michoacán needed a single place to request purchases and follow them through approval. The portal also gives local businesses visibility through a verified supplier directory.',
    contribution: 'I built the municipal portal end to end, including role-based access control, permission-based features, digital signatures, and the workflow that routes requests to administrators for approval or rejection.',
    workflow: [
      { title: 'Create a purchase request', detail: 'Municipal staff enter the items or services they need, as individual or grouped requests.' },
      { title: 'Send to admin for review', detail: 'Submit the request to the procurement team. Role permissions govern who can review and act on it.' },
      { title: 'Record the decision', detail: 'An authorized reviewer approves or rejects the request. Staff can follow the decision in the portal.' },
    ],
    modules: [
      { title: 'Roles and permissions', detail: 'Control which users can submit requests, review purchases, or act on a decision.' },
      { title: 'Digital signatures', detail: 'Support signing within the authorized municipal procurement workflow.' },
      { title: 'Request tracking', detail: 'Let municipal staff follow individual or grouped requests through review and see the outcome.' },
      { title: 'Supplier directory', detail: 'Let teams browse and filter verified municipal suppliers and connect approved requests to the purchase-order process.' },
    ],
    capabilities: [
      { title: 'Municipal dashboard', detail: 'Signed-in government staff can submit individual or grouped requests and track approval status.' },
      { title: 'Purchase order issuance', detail: 'Once the supplier is selected and the purchase is approved, the portal issues the purchase order for pickup or delivery.' },
    ],
    evidence: 'At launch, Glass reported that more than 700 purchase requests had been digitized in the first two months and more than 45 municipal departments were active. Glass reported these figures in September 2025.',
    source: 'https://secfinanzas.michoacan.gob.mx/digitalizacion-de-tramites-y-pagos-apoya-a-la-ciudadania-y-fortalece-transparencia-luis-navarro/',
    sourceLabel: 'Michoacán government announcement',
    productSource: 'https://www.globenewswire.com/news-release/2025/09/23/3154753/0/en/Sahuayo-Mexico-Launches-Digital-Public-Procurement-One-Stop-Shop-with-Glass-Michoac%C3%A1n-s-First-Fully-Paperless-Procurement-System.html',
  },
  {
    slug: 'glass-pay', name: 'Glass Pay', category: 'Payment orchestration',
    role: 'Full-stack engineering · approximately 60% of features',
    summary: 'Bulk payouts, from batch creation and status tracking to disbursement and payment acceptance.',
    image: '/images/glass/pay.webp', alt: 'Glass Pay dashboard published by Glass',
    credit: 'Product image courtesy of Glass', live: 'https://pay.glass/login', liveLabel: 'Open Glass Pay sign-in',
    proof: 'Used by Iowa State University',
    context: 'Glass Pay brings institutional payment workflows into one platform. Finance teams can create payments in bulk and track them as they move toward disbursement.',
    contribution: 'I contributed to approximately 60% of the features by my estimate, including the architecture and full-stack implementation of queue-based disbursement, bulk payouts, status tracking, and recipient payment acceptance.',
    workflow: [
      { title: 'Create a payment batch', detail: 'Finance teams create multiple payments in one operation instead of entering them one at a time.' },
      { title: 'Queue disbursements', detail: 'The queue separates batch submission from downstream payment processing.' },
      { title: 'Track payment status', detail: 'Operators follow each payment from pending through disbursement.' },
    ],
    modules: [
      { title: 'Batch creation', detail: 'I helped implement the workflow for creating multiple payouts together and handing them off for processing.' },
      { title: 'Queue-based disbursement', detail: 'I contributed to the architecture and full-stack implementation, separating the request to pay from its later execution.' },
      { title: 'Status visibility', detail: 'I worked on surfacing the state of each payment so teams can see what is pending and what has been disbursed.' },
      { title: 'Payee portal', detail: 'Recipients can register and accept eligible payments. Iowa State publishes the steps recipients follow for payment acceptance.' },
    ],
    capabilities: [
      { title: 'Payment methods', detail: 'Glass documents purchase cards, ACH, bulk transfers, and international wires.' },
      { title: 'Payee onboarding', detail: 'Payee registration collects banking and applicable tax details, including W-9 or W-8BEN forms.' },
      { title: 'Institutional workflows', detail: 'Glass Pay supports requester, administrator, and payee workflows and connects to ERP and e-procurement systems.' },
    ],
    evidence: 'Iowa State University documents Glass Pay as an outbound payment option for eligible payments to individuals and provides separate instructions for payee registration and payment acceptance.',
    source: 'https://www.procurement.iastate.edu/contract/glass-pay', sourceLabel: 'Iowa State Procurement Services',
    productSource: 'https://www.globenewswire.com/news-release/2025/10/01/3159595/0/en/Glass-Launches-Glass-Pay-Pioneering-a-New-Era-of-Public-Sector-Payments.html',
  },
  {
    slug: 'g-commerce', name: 'G-Commerce', category: 'Government marketplace',
    role: 'Full-stack engineering · approximately 40% of features',
    summary: 'A government marketplace for product discovery, requests for quotation (RFQs), supplier evaluation, and purchasing.',
    image: '/images/glass/commerce-home-live.webp', alt: 'Current G-Commerce homepage showing marketplace navigation and product search',
    credit: 'Screenshot of the current public G-Commerce marketplace', live: 'https://gcommerce.glass/', liveLabel: 'Visit G-Commerce',
    proof: 'Awarded platform in the U.S. GSA program',
    context: 'G-Commerce brings product discovery and routine government purchasing into a public-sector marketplace.',
    contribution: 'I contributed to approximately 40% of the features by my estimate, working across architecture decisions, backend development, frontend design, and integration. My work spanned requests for quotation (RFQs), vendor and supplier modules, product reviews, and marketplace purchasing features.',
    workflow: [
      { title: 'Discover products', detail: 'Government buyers browse marketplace categories or search for products, services, and software.' },
      { title: 'Evaluate suppliers', detail: 'Vendor and supplier information helps buyers assess where to purchase. Reviews provide additional context.' },
      { title: 'Request a quote or purchase', detail: 'Buyers can request tailored pricing from suppliers when they need a quote, or continue through the marketplace purchasing flow.' },
    ],
    modules: [
      { title: 'Requests for quotation (RFQs)', detail: 'Contributed backend development and frontend integration for quote requests. Buyers use this workflow to ask suppliers for pricing tailored to a purchase.' },
      { title: 'Vendors and suppliers', detail: 'Helped build vendor and supplier modules and integrate them with the marketplace interfaces where buyers discover suppliers.' },
      { title: 'Product reviews', detail: 'Contributed frontend design and integration for reviews, which help buyers evaluate products using feedback from past purchases.' },
      { title: 'Marketplace purchasing', detail: 'Worked across architecture, backend services, and frontend integration for e-commerce features that support the path from product discovery to purchase.' },
    ],
    capabilities: [
      { title: 'Product discovery', detail: 'Buyers can browse categories and use text, AI-assisted, and image search to find products, services, or software.' },
      { title: 'Purchase visibility', detail: 'The marketplace supports order tracking, shipment visibility, and access to purchasing history.' },
      { title: 'Supplier operations', detail: 'Glass documents supplier catalog uploads, product synchronization through an API, order management, and quote responses.' },
    ],
    gallery: [
      { image: '/images/glass/commerce-partners-live.webp', caption: 'Marketplace search and agency partners' },
      { image: '/images/glass/commerce-suppliers-live.webp', caption: 'Supplier discovery' },
    ],
    evidence: 'The U.S. General Services Administration lists G-Commerce among the awarded platforms in its Commercial Platforms Program.',
    source: 'https://www.gsa.gov/buy-through-us/purchasing-programs/commercial-platforms-program/awarded-platforms',
    sourceLabel: 'GSA awarded platforms',
    capabilitiesSource: 'https://www.globenewswire.com/news-release/2026/09/21/3365646/0/en/glass-launches-ai-powered-g-commerce-supplier-experience-giving-businesses-a-new-way-to-sell-to-governments.html',
    productSource: 'https://www.globenewswire.com/news-release/2026/08/17/3346246/0/en/glass-reintroduces-g-commerce-the-ai-powered-commerce-platform-for-the-public-sector.html',
  },
];

export const glassProjectPath = (slug: string) => '/work/glass/' + slug + '/';
